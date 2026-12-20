"use client";
import Link from "next/link";
import { useMemo, useRef, useState } from "react";
import { makeT, type MessageKey, type Messages } from "@/i18n/messages";
import { checkSentence, checkWord, formsInSentence, letterDiff, type Check, type WordCheck } from "@/lib/dictation";
import type { Form, Sentence } from "@/lib/english";
import { useSpeech } from "@/lib/speech";
import { needsPractice, recordSpelling, useStudy } from "@/lib/study";
import { useStudyLabels } from "./Study";

function shuffle<T>(arr: T[]) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** 🔊 button that reads English text aloud. Hidden when the device has no English voice. */
export function SpeakButton({ text, label, slow }: { text: string; label?: string; slow?: boolean }) {
  const l = useStudyLabels();
  const { status, speak } = useSpeech();
  if (status === "none") return null;
  const name = label ?? l["english.listen"];
  return (
    <button className="speak-btn" onClick={() => speak(text, slow)} aria-label={`${name}: ${text}`} title={name}>
      {slow ? "🐢" : "🔊"}
    </button>
  );
}

function VoiceNotice({ text }: { text: string }) {
  const { status } = useSpeech();
  return status === "none" ? <p className="notice">🔇 {text}</p> : null;
}

/** Letters of the correct spelling, with the ones the learner got wrong marked. */
function Diff({ word, typed }: { word: string; typed: string }) {
  return (
    <span className="diff" lang="en">
      {letterDiff(word, typed).map(([c, wrong], i) => (wrong ? <mark key={i}>{c}</mark> : <span key={i}>{c}</span>))}
    </span>
  );
}

type Mode = "sentences" | "words";
type Answer = "type" | "paper";
type Item = { text: string; topic?: string };

export function WritingPractice({
  locale,
  messages,
  forms,
  sentences,
  titles,
}: {
  locale: string;
  messages: Messages;
  forms: Form[];
  sentences: Sentence[];
  titles: Record<string, string>;
}) {
  const t = makeT(messages);
  const { status, speak } = useSpeech();
  const spelling = useStudy().spelling;
  const [mode, setMode] = useState<Mode>("sentences");
  const [answer, setAnswer] = useState<Answer>("type");
  const [deck, setDeck] = useState<Item[] | null>(null);
  const [mock, setMock] = useState(false);
  const [i, setI] = useState(0);
  const [typed, setTyped] = useState("");
  const [sentenceCheck, setSentenceCheck] = useState<Check | null>(null);
  const [wordCheck, setWordCheck] = useState<WordCheck | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [wrongWords, setWrongWords] = useState<Set<number>>(new Set());
  const [results, setResults] = useState<boolean[]>([]);
  const [missedHere, setMissedHere] = useState<string[]>([]);
  const input = useRef<HTMLInputElement>(null);

  const missed = useMemo(() => forms.filter((f) => needsPractice(spelling[f.key])), [forms, spelling]);
  const formText = useMemo(() => Object.fromEntries(forms.map((f) => [f.key, f.text])), [forms]);

  const play = (item: Item, slow = false) => speak(item.text, slow);

  const start = (opts: { mock?: boolean; missedOnly?: boolean; m?: Mode }) => {
    const m = opts.mock ? "sentences" : (opts.m ?? mode);
    const weak = new Set(missed.map((f) => f.key));
    let items: Item[];
    if (m === "words") {
      const pool = opts.missedOnly ? missed : forms;
      // Words that need practice come first, then the rest.
      items = [...shuffle(pool.filter((f) => weak.has(f.key))), ...shuffle(pool.filter((f) => !weak.has(f.key)))].map((f) => ({
        text: f.text,
      }));
    } else {
      const hasWeak = (s: Sentence) => formsInSentence(s.text, forms).some((f) => weak.has(f.key));
      const pool = opts.missedOnly ? sentences.filter(hasWeak) : sentences;
      items = [...shuffle(pool.filter(hasWeak)), ...shuffle(pool.filter((s) => !hasWeak(s)))];
    }
    const next = items.slice(0, opts.mock ? 3 : 10);
    setMode(m);
    setMock(!!opts.mock);
    setDeck(next);
    setI(0);
    setResults([]);
    setMissedHere([]);
    reset();
    if (next[0]) play(next[0]);
  };

  const reset = () => {
    setTyped("");
    setSentenceCheck(null);
    setWordCheck(null);
    setRevealed(false);
    setWrongWords(new Set());
  };

  // ---------- start screen ----------
  if (!deck) {
    return (
      <div className="quiz-start">
        <VoiceNotice text={t("english.noVoice")} />
        <h2>{t("english.whatToPractice")}</h2>
        <div className="choice-row" role="radiogroup">
          {(["sentences", "words"] as Mode[]).map((m) => (
            <button key={m} role="radio" aria-checked={mode === m} className={`choice${mode === m ? " on" : ""}`} onClick={() => setMode(m)}>
              <strong>{t(m === "sentences" ? "english.modeSentences" : "english.modeWords")}</strong>
              <span>{t(m === "sentences" ? "english.modeSentencesDesc" : "english.modeWordsDesc")}</span>
            </button>
          ))}
        </div>
        <h2>{t("english.howToAnswer")}</h2>
        <div className="choice-row" role="radiogroup">
          {(["type", "paper"] as Answer[]).map((a) => (
            <button key={a} role="radio" aria-checked={answer === a} className={`choice${answer === a ? " on" : ""}`} onClick={() => setAnswer(a)}>
              <strong>{t(a === "type" ? "english.answerType" : "english.answerPaper")}</strong>
              <span>{t(a === "type" ? "english.answerTypeDesc" : "english.answerPaperDesc")}</span>
            </button>
          ))}
        </div>
        <div className="action-row">
          <button className="action primary" onClick={() => start({})} disabled={status === "none"}>
            <strong>▶ {t("english.startPractice")}</strong>
            <span>{t(mode === "sentences" ? "english.modeSentences" : "english.modeWords")}</span>
          </button>
          <button className="action" onClick={() => start({ mock: true })} disabled={status === "none"}>
            <strong>📝 {t("english.mockTest")}</strong>
            <span>{t("english.mockTestDesc")}</span>
          </button>
          {missed.length > 0 && (
            <button className="action" onClick={() => start({ missedOnly: true })} disabled={status === "none"}>
              <strong>🔁 {t("english.practiceMissed", { n: missed.length })}</strong>
              <span>{missed.map((f) => f.text).slice(0, 6).join(", ")}</span>
            </button>
          )}
        </div>
        {answer === "type" && <p className="muted small">{t("english.autocorrectNote")}</p>}
      </div>
    );
  }

  const correct = results.filter(Boolean).length;
  const mockDone = mock && (correct >= 1 || results.length >= deck.length);
  // ---------- summary ----------
  if (results.length >= deck.length || mockDone) {
    const uniqueMissed = [...new Set(missedHere)];
    return (
      <div className="quiz-done">
        {mock ? (
          <p className={correct >= 1 ? "pass" : "fail"}>{correct >= 1 ? "🎉 " + t("english.mockPassed") : t("english.mockFailed")}</p>
        ) : (
          <p className="score">{t("english.done", { correct, total: results.length })}</p>
        )}
        {uniqueMissed.length > 0 && (
          <>
            <h2>{t("english.toPractice")}</h2>
            <div className="chips" lang="en">
              {uniqueMissed.map((k) => (
                <span key={k} className="chip">
                  {formText[k] ?? k}
                </span>
              ))}
            </div>
          </>
        )}
        <p>
          <Link href={`/${locale}/english/words`}>{t("english.words")} →</Link>
        </p>
        <button className="btn" onClick={() => setDeck(null)}>
          {t("english.again")}
        </button>
      </div>
    );
  }

  // ---------- one item ----------
  const item = deck[i];
  const done = !!sentenceCheck || !!wordCheck || (answer === "paper" && revealed && results.length > i);

  const finish = (ok: boolean, progress: { key: string; ok: boolean }[]) => {
    recordSpelling(progress);
    setMissedHere((m) => [...m, ...progress.filter((p) => !p.ok).map((p) => p.key)]);
    setResults((r) => [...r, ok]);
  };

  const checkTyped = () => {
    if (!typed.trim()) return;
    if (mode === "words") {
      const c = checkWord(item.text, typed);
      setWordCheck(c);
      finish(c.status === "ok" || c.status === "digits", [{ key: item.text.toLowerCase(), ok: c.status === "ok" || c.status === "digits" }]);
    } else {
      const c = checkSentence(item.text, typed);
      setSentenceCheck(c);
      const progress = formsInSentence(item.text, forms).map((f) => ({
        key: f.key,
        // A missing period after "May." is not a misspelling of "May"; but for
        // "Washington, D.C." the comma and periods are part of what is practiced.
        ok: c.words.slice(f.from, f.to).every((w) => w.status === "ok" || (w.status === "punctuation" && !/[^a-z0-9 ]/.test(f.key))),
      }));
      finish(c.verdict !== "fail", progress);
    }
  };

  const paperDone = (allRight: boolean) => {
    if (mode === "words") {
      finish(allRight, [{ key: item.text.toLowerCase(), ok: allRight }]);
    } else {
      const progress = formsInSentence(item.text, forms).map((f) => {
        let ok = true;
        for (let k = f.from; k < f.to; k++) if (wrongWords.has(k)) ok = false;
        return { key: f.key, ok };
      });
      finish(allRight || wrongWords.size === 0, progress);
    }
  };

  const next = () => {
    reset();
    const n = i + 1;
    setI(n);
    if (deck[n] && !(mock && results[results.length - 1])) play(deck[n]);
    setTimeout(() => input.current?.focus(), 50);
  };

  const words = item.text.split(/\s+/);

  return (
    <div className="quiz-card">
      <div className="progress" aria-hidden>
        <div style={{ width: `${(i / deck.length) * 100}%` }} />
      </div>
      <p className="muted small">
        {mock ? t("english.mockTest") + " · " : ""}
        {t("english.itemOf", { n: i + 1, total: deck.length })}
      </p>
      <div className="play-row">
        <button className="btn primary" onClick={() => play(item)}>
          🔊 {t("english.playAgain")}
        </button>
        <button className="btn" onClick={() => play(item, true)}>
          🐢 {t("english.playSlow")}
        </button>
      </div>

      {answer === "type" ? (
        <form
          className="answer-form"
          onSubmit={(e) => {
            e.preventDefault();
            if (!done) checkTyped();
          }}
        >
          <input
            ref={input}
            className="answer-input"
            lang="en"
            value={typed}
            onChange={(e) => setTyped(e.target.value)}
            placeholder={t("english.typeHere")}
            aria-label={t("english.typeHere")}
            autoComplete="off"
            autoCorrect="off"
            autoCapitalize="none"
            spellCheck={false}
            readOnly={done}
            autoFocus
          />
          {!done && (
            <button className="btn primary" type="submit" disabled={!typed.trim()}>
              {t("english.check")}
            </button>
          )}
        </form>
      ) : !revealed ? (
        <>
          <p>{t("english.writeOnPaper")}</p>
          <button className="btn primary" onClick={() => setRevealed(true)}>
            {t("english.showAnswer")}
          </button>
        </>
      ) : null}

      {/* typed: sentence result */}
      {sentenceCheck && (
        <div className="result">
          <p className={sentenceCheck.verdict === "fail" ? "fail" : "pass"}>
            {sentenceCheck.verdict === "perfect"
              ? "✅ " + t("english.perfect")
              : sentenceCheck.verdict === "pass"
                ? "🟡 " + t("english.pass")
                : "❌ " + t(sentenceCheck.tooShort ? "english.tooShort" : "english.fail")}
          </p>
          <p className="muted small">{t("english.correct")}</p>
          <p className="word-results" lang="en">
            {sentenceCheck.words.map((w, k) => (
              <span key={k} className={`wr wr-${w.status}`}>
                {w.status === "spelling" && w.typed ? <Diff word={w.word} typed={w.typed} /> : w.word}
                {w.status !== "ok" && <small>{t(`english.status.${w.status}` as MessageKey)}</small>}
              </span>
            ))}
          </p>
          {sentenceCheck.extra.length > 0 && (
            <p className="muted small">
              {t("english.extra")}: <span lang="en">{sentenceCheck.extra.join(" ")}</span>
            </p>
          )}
          <p className="muted small">
            {t("english.yourAnswer")}: <span lang="en">{typed}</span>
          </p>
          <p className="muted small">{t("english.officerDecides")}</p>
        </div>
      )}

      {/* typed: word result */}
      {wordCheck && (
        <div className="result">
          <p className={wordCheck.status === "wrong" ? "fail" : "pass"}>
            {wordCheck.status === "ok" ? "✅ " : wordCheck.status === "wrong" ? "❌ " : "🟡 "}
            {t(`english.word.${wordCheck.status}` as MessageKey)}
          </p>
          {wordCheck.status !== "ok" && (
            <p className="big-word">
              <Diff word={item.text} typed={typed} />
            </p>
          )}
        </div>
      )}

      {/* paper: reveal and self-check */}
      {answer === "paper" && revealed && results.length <= i && (
        <div className="result">
          <p className="muted small">{t(mode === "sentences" ? "english.tapMistakes" : "english.correct")}</p>
          <p className="word-results" lang="en">
            {mode === "sentences" ? (
              words.map((w, k) => (
                <button
                  key={k}
                  className={`wr tap${wrongWords.has(k) ? " wr-missing" : ""}`}
                  aria-pressed={wrongWords.has(k)}
                  onClick={() =>
                    setWrongWords((s) => {
                      const n = new Set(s);
                      if (n.has(k)) n.delete(k);
                      else n.add(k);
                      return n;
                    })
                  }
                >
                  {w}
                </button>
              ))
            ) : (
              <span className="big-word">{item.text}</span>
            )}
          </p>
          <div className="grade">
            {mode === "sentences" ? (
              <button className="btn good" onClick={() => paperDone(wrongWords.size === 0)}>
                {wrongWords.size === 0 ? "✓ " + t("english.allCorrect") : t("english.continue")}
              </button>
            ) : (
              <>
                <button className="btn good" onClick={() => paperDone(true)}>
                  ✓ {t("quiz.gotIt")}
                </button>
                <button className="btn bad" onClick={() => paperDone(false)}>
                  ✗ {t("quiz.missed")}
                </button>
              </>
            )}
          </div>
        </div>
      )}
      {answer === "paper" && revealed && results.length > i && (
        <p className="big-word" lang="en">
          {item.text}
        </p>
      )}

      {results.length > i && (
        <div className="grade">
          {item.topic && titles[item.topic] && (
            <Link href={`/${locale}/civics/topics/${item.topic}`} className="why-link" target="_blank">
              💡 {t("question.learnWhy")}: {titles[item.topic]}
            </Link>
          )}
          <button className="btn primary" onClick={next} autoFocus>
            {t("english.next")} →
          </button>
        </div>
      )}
    </div>
  );
}

export function ReadingPractice({
  locale,
  messages,
  sentences,
  titles,
}: {
  locale: string;
  messages: Messages;
  sentences: Sentence[];
  titles: Record<string, string>;
}) {
  const t = makeT(messages);
  const { status, speak } = useSpeech();
  const [deck, setDeck] = useState<Sentence[] | null>(null);
  const [mock, setMock] = useState(false);
  const [i, setI] = useState(0);
  const [results, setResults] = useState<boolean[]>([]);

  const start = (isMock: boolean) => {
    setDeck(shuffle(sentences).slice(0, isMock ? 3 : 10));
    setMock(isMock);
    setI(0);
    setResults([]);
  };

  if (!deck) {
    return (
      <div className="quiz-start">
        <VoiceNotice text={t("english.noVoice")} />
        <p>{t("english.readingNote")}</p>
        <div className="action-row">
          <button className="action primary" onClick={() => start(false)}>
            <strong>▶ {t("english.startPractice")}</strong>
            <span>{t("english.readingDesc")}</span>
          </button>
          <button className="action" onClick={() => start(true)}>
            <strong>📖 {t("english.mockTest")}</strong>
            <span>{t("english.mockTestDesc")}</span>
          </button>
        </div>
      </div>
    );
  }

  const correct = results.filter(Boolean).length;
  if (results.length >= deck.length || (mock && correct >= 1)) {
    return (
      <div className="quiz-done">
        {mock ? (
          <p className={correct >= 1 ? "pass" : "fail"}>
            {correct >= 1 ? "🎉 " + t("english.readMockPassed") : t("english.readMockFailed")}
          </p>
        ) : (
          <p className="score">{t("english.done", { correct, total: results.length })}</p>
        )}
        <button className="btn" onClick={() => setDeck(null)}>
          {t("english.again")}
        </button>
      </div>
    );
  }

  const s = deck[i];
  const grade = (ok: boolean) => {
    setResults((r) => [...r, ok]);
    setI(i + 1);
  };
  return (
    <div className="quiz-card">
      <div className="progress" aria-hidden>
        <div style={{ width: `${(i / deck.length) * 100}%` }} />
      </div>
      <p className="muted small">
        {mock ? t("english.mockTest") + " · " : ""}
        {t("english.itemOf", { n: i + 1, total: deck.length })} · {t("english.readAloud")}
      </p>
      <p className="read-sentence" lang="en">
        {s.text.split(/\s+/).map((w, k) =>
          status === "none" ? (
            <span key={k}>{w} </span>
          ) : (
            <button key={k} className="read-word" onClick={() => speak(w.replace(/[?.,!]+$/, ""), true)}>
              {w}
            </button>
          ),
        )}
      </p>
      {status !== "none" && (
        <div className="play-row">
          <span className="muted small">{t("english.tapWord")}</span>
          <button className="btn" onClick={() => speak(s.text)}>
            🔊 {t("english.hearSentence")}
          </button>
        </div>
      )}
      {s.topic && titles[s.topic] && (
        <Link href={`/${locale}/civics/topics/${s.topic}`} className="why-link" target="_blank">
          💡 {t("question.learnWhy")}: {titles[s.topic]}
        </Link>
      )}
      <div className="grade">
        <button className="btn good" onClick={() => grade(true)}>
          ✓ {t("english.readOk")}
        </button>
        <button className="btn bad" onClick={() => grade(false)}>
          ✗ {t("english.readNotYet")}
        </button>
      </div>
    </div>
  );
}
