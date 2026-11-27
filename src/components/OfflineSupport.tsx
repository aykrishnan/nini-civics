"use client";
import { useEffect, useState } from "react";

const flag = (locale: string) => `nini-offline-${locale}`;

/**
 * Registers the service worker (public/sw.js) and asks it to save this
 * language for offline use. Shows a short note once that is done.
 * Production only, so development builds are never served stale pages.
 */
export function OfflineSupport({ locale, readyText }: { locale: string; readyText: string }) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (process.env.NODE_ENV !== "production" || !("serviceWorker" in navigator)) return;
    try {
      if (localStorage.getItem(flag(locale))) setReady(true);
    } catch {}
    const onMessage = (e: MessageEvent) => {
      if (e.data?.type !== "offline-ready" || e.data.locale !== locale) return;
      setReady(true);
      try {
        localStorage.setItem(flag(locale), String(e.data.version));
      } catch {}
    };
    navigator.serviceWorker.addEventListener("message", onMessage);
    navigator.serviceWorker
      .register("/sw.js")
      .then(() => navigator.serviceWorker.ready)
      .then((reg) => reg.active?.postMessage({ type: "precache", locale }))
      .catch(() => {});
    return () => navigator.serviceWorker.removeEventListener("message", onMessage);
  }, [locale]);

  return ready ? <p className="offline-ready">✓ {readyText}</p> : null;
}
