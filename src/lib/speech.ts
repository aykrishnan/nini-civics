"use client";
// Reads English words and sentences aloud with the device's built-in voice
// (Web Speech API). Nothing is sent to Nini Civics. Voices differ by device;
// some phones have no English voice, in which case `status` is "none".
import { useEffect, useState } from "react";

const PREFERRED = /natural|neural|google|samantha|aria|jenny|ava|allison|zira|david/i;

function pickVoice(voices: SpeechSynthesisVoice[]) {
  const lang = (v: SpeechSynthesisVoice) => v.lang.replace("_", "-").toLowerCase();
  const us = voices.filter((v) => lang(v) === "en-us");
  const english = us.length ? us : voices.filter((v) => lang(v).startsWith("en"));
  return english.find((v) => PREFERRED.test(v.name)) ?? english.find((v) => v.localService) ?? english[0];
}

export type SpeechStatus = "loading" | "ready" | "none";

export function useSpeech() {
  const [status, setStatus] = useState<SpeechStatus>("loading");
  const [voice, setVoice] = useState<SpeechSynthesisVoice | undefined>();

  useEffect(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      setStatus("none");
      return;
    }
    const synth = window.speechSynthesis;
    const load = () => {
      const voices = synth.getVoices();
      if (!voices.length) return false;
      const v = pickVoice(voices);
      setVoice(v);
      setStatus(v ? "ready" : "none");
      return true;
    };
    if (load()) return;
    synth.addEventListener("voiceschanged", load);
    // Some browsers never fire voiceschanged but can still speak with a default voice.
    const timer = setTimeout(() => {
      if (!load()) setStatus("ready");
    }, 2000);
    return () => {
      synth.removeEventListener("voiceschanged", load);
      clearTimeout(timer);
    };
  }, []);

  const speak = (text: string, slow = false) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    const synth = window.speechSynthesis;
    synth.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "en-US";
    if (voice) u.voice = voice;
    u.rate = slow ? 0.6 : 0.9;
    synth.speak(u);
  };

  return { status, speak };
}
