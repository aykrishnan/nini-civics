"use client";
import Link from "next/link";
import { useState } from "react";
import type { Locale } from "@/i18n/config";
import { makeT, type Messages } from "@/i18n/messages";
import type { Question } from "@/lib/content";
import { QuestionAnswers } from "./QuestionAnswers";
import { QuestionNote } from "./Study";

// Rules from the official USCIS M-1778 (09/25) introduction:
//   standard: officer asks up to 20 of the 128 questions; 12 correct to pass.
//   65/20:    officer asks 10 of the 20 asterisked questions; 6 correct to pass.
const MODES = {
  standard: { ask: 20, pass: 12 },
  senior: { ask: 10, pass: 6 },
} as const;
type Mode = keyof typeof MODES;

function shuffle<T>(arr: T[]) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function Quiz({
  locale,
  questions,
  messages,
  explains,
  titles,
}: {
  locale: Locale;
  questions: Question[];
  messages: Messages;
  explains: Record<number, string[]>;
  titles: Record<string, string>;
}) {
  const t = makeT(messages);
  const [mode, setMode] = useState<Mode>("standard");
  const [deck, setDeck] = useState<Question[] | null>(null);
  const [i, setI] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [results, setResults] = useState<boolean[]>([]);

  const start = (m: Mode) => {
    const pool = m === "senior" ? questions.filter((q) => q.star6520) : questions;
    setMode(m);
    setDeck(shuffle(pool).slice(0, MODES[m].ask));
    setI(0);
    setRevealed(false);
    setResults([]);
  };

  if (!deck) {
    return (
      <div className="quiz-start">
        <p>{t("quiz.howItWorks")}</p>
        <p className="muted small">{t("quiz.englishNote")}</p>
        <div className="action-row">
          <button className="action primary" onClick={() => start("standard")}>
            <strong>{t("quiz.modeStandard")}</strong>
            <span>{t("quiz.modeStandardDesc")}</span>
          </button>
          <button className="action" onClick={() => start("senior")}>
            <strong>★ {t("quiz.mode6520")}</strong>
            <span>{t("quiz.mode6520Desc")}</span>
          </button>
        </div>
      </div>
    );
  }

  const { pass } = MODES[mode];
  const correct = results.filter(Boolean).length;
  const missedCount = results.length - correct;
  // Like the real test, stop as soon as the outcome is decided.
  const done = results.length === deck.length || correct >= pass || missedCount > deck.length - pass;

  if (done) {
    const missed = deck.slice(0, results.length).filter((_, k) => !results[k]);
    return (
      <div className="quiz-done">
        <p className="score">{t("quiz.score", { correct, asked: results.length })}</p>
        <p className={correct >= pass ? "pass" : "fail"}>
          {correct >= pass ? "🎉 " + t("quiz.passed", { needed: pass }) : t("quiz.notYet", { needed: pass })}
        </p>
        {missed.length > 0 && (
          <>
            <h2>{t("quiz.review")}</h2>
            {missed.map((q) => (
              <div key={q.id} className="qcard open">
                <p>
                  <span className="qnum">Q{q.id}</span> {q.question}
                </p>
                <QuestionAnswers q={q} messages={messages} />
                <QuestionNote id={q.id} />
                {explains[q.id]?.map((slug) => (
                  <Link key={slug} href={`/${locale}/civics/topics/${slug}`} className="why-link">
                    💡 {t("question.learnWhy")}: {titles[slug]}
                  </Link>
                ))}
              </div>
            ))}
          </>
        )}
        <button className="btn" onClick={() => setDeck(null)}>
          {t("quiz.again")}
        </button>
      </div>
    );
  }

  const q = deck[i];
  const answer = (ok: boolean) => {
    setResults([...results, ok]);
    setI(i + 1);
    setRevealed(false);
  };

  return (
    <div className="quiz-card">
      <div className="progress" aria-hidden>
        <div style={{ width: `${(i / deck.length) * 100}%` }} />
      </div>
      <p className="muted small">
        {t("quiz.questionOf", { n: i + 1, total: deck.length })} · ✓ {correct} · ✗ {missedCount}
      </p>
      <p className="quiz-q" lang="en">
        {q.question}
      </p>
      {!revealed ? (
        <button className="btn primary" onClick={() => setRevealed(true)}>
          {t("quiz.reveal")}
        </button>
      ) : (
        <>
          <QuestionAnswers q={q} messages={messages} />
          <QuestionNote key={q.id} id={q.id} />
          {explains[q.id]?.map((slug) => (
            <Link key={slug} href={`/${locale}/civics/topics/${slug}`} className="why-link" target="_blank">
              💡 {t("question.learnWhy")}: {titles[slug]}
            </Link>
          ))}
          <div className="grade">
            <button className="btn good" onClick={() => answer(true)}>
              ✓ {t("quiz.gotIt")}
            </button>
            <button className="btn bad" onClick={() => answer(false)}>
              ✗ {t("quiz.missed")}
            </button>
          </div>
        </>
      )}
    </div>
  );
}
