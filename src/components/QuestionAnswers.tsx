import { officials, lookups } from "@/content/officials";
import type { Messages } from "@/i18n/messages";
import { makeT } from "@/i18n/messages";

type Q = { id: number; answers: string[]; answerKind: "fixed" | "official" | "varies"; note?: string };

/** Official answers for one question, including the "changes with elections" cases. No hooks: usable from server and client. */
export function QuestionAnswers({ q, messages }: { q: Q; messages: Messages }) {
  const t = makeT(messages);
  if (q.answerKind === "official") {
    return (
      <div className="answers">
        <p className="warn">⚠️ {t("question.changes")}</p>
        <p className="muted small">{t("question.asOf", { date: officials.pageLastUpdated })}</p>
        <ul>
          {(officials.answers[q.id] ?? []).map((a) => (
            <li key={a}>{a}</li>
          ))}
        </ul>
        <p className="muted small">
          {t("question.checkBefore")}{" "}
          <a href={officials.url} target="_blank" rel="noopener noreferrer" className="ext-link">
            uscis.gov/citizenship/testupdates
          </a>
        </p>
      </div>
    );
  }
  if (q.answerKind === "varies") {
    const lk = lookups[q.id];
    return (
      <div className="answers">
        <p className="warn">📍 {t("question.varies")}</p>
        <p className="muted small">{q.answers[0]}</p>
        {lk && (
          <a href={lk.url} target="_blank" rel="noopener noreferrer" className="ext-link">
            {t("question.lookUp")}: {lk.label}
          </a>
        )}
      </div>
    );
  }
  return (
    <div className="answers">
      <ul>
        {q.answers.map((a) => (
          <li key={a}>{a}</li>
        ))}
      </ul>
      {q.note && <p className="muted small">{q.note}</p>}
    </div>
  );
}
