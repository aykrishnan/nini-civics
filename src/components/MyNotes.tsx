"use client";
import Link from "next/link";
import { useRef, useState } from "react";
import { clearAll, countItems, exportData, importData, needsPractice, toggleSaved, useStudy } from "@/lib/study";
import { useStudyLabels } from "./Study";

/** Everything saved on this device, with backup, restore and delete. */
export function MyNotes({
  locale,
  titles,
  questions,
  words,
  forms,
}: {
  locale: string;
  titles: Record<string, string>;
  questions: Record<number, string>;
  words: Record<string, { text: string; anchor: string }>;
  forms: Record<string, string>;
}) {
  const l = useStudyLabels();
  const d = useStudy();
  const file = useRef<HTMLInputElement>(null);
  const [message, setMessage] = useState("");

  const saved = Object.keys(d.saved)
    .filter((s) => titles[s])
    .sort((a, b) => d.saved[b] - d.saved[a]);
  const topicNotes = Object.entries(d.topicNotes)
    .filter(([s]) => titles[s])
    .sort((a, b) => b[1].updated - a[1].updated);
  const questionNotes = Object.entries(d.questionNotes)
    .filter(([id]) => questions[Number(id)])
    .sort((a, b) => Number(a[0]) - Number(b[0]));
  const wordNotes = Object.entries(d.wordNotes)
    .filter(([k]) => words[k])
    .sort((a, b) => b[1].updated - a[1].updated);
  const toPractice = Object.entries(d.spelling)
    .filter(([, p]) => needsPractice(p))
    .sort((a, b) => b[1].t - a[1].t)
    .map(([k]) => k);
  const any = countItems(d) > 0;

  const download = () => {
    const url = URL.createObjectURL(new Blob([exportData()], { type: "application/json" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = `nini-civics-notes-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const restore = async (f: File | undefined) => {
    if (!f) return;
    const n = f.size < 2_000_000 ? importData(await f.text()) : null;
    setMessage(n === null ? l["study.importFailed"] : l["study.importDone"].replace("{n}", String(n)));
    if (file.current) file.current.value = "";
  };

  const remove = () => {
    if (!window.confirm(l["study.deleteConfirm"])) return;
    setMessage(clearAll() ? l["study.deleted"] : l["study.saveFailed"]);
  };

  return (
    <>
      <p className="notice legal">🔒 {l["study.privacy"]}</p>

      {!any && <p className="muted">{l["study.empty"]}</p>}

      {saved.length > 0 && (
        <section>
          <h2>★ {l["study.savedTopics"]}</h2>
          <ul className="saved-list">
            {saved.map((s) => (
              <li key={s}>
                <Link href={`/${locale}/civics/topics/${s}`}>{titles[s]}</Link>
                <button className="link-btn" onClick={() => toggleSaved(s)}>
                  {l["study.remove"]}
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}

      {topicNotes.length > 0 && (
        <section>
          <h2>{l["study.topicNotes"]}</h2>
          {topicNotes.map(([s, n]) => (
            <div key={s} className="note-card">
              <Link href={`/${locale}/civics/topics/${s}`} className="note-card-title">
                {titles[s]}
              </Link>
              <p className="note-text">{n.text}</p>
            </div>
          ))}
        </section>
      )}

      {questionNotes.length > 0 && (
        <section>
          <h2>{l["study.questionNotes"]}</h2>
          {questionNotes.map(([id, n]) => (
            <div key={id} className="note-card">
              <Link href={`/${locale}/civics/questions#q${id}`} className="note-card-title" lang="en">
                <span className="qnum">Q{id}</span> {questions[Number(id)]}
              </Link>
              <p className="note-text">{n.text}</p>
            </div>
          ))}
        </section>
      )}

      {wordNotes.length > 0 && (
        <section>
          <h2>{l["study.wordNotes"]}</h2>
          {wordNotes.map(([k, n]) => (
            <div key={k} className="note-card">
              <Link href={`/${locale}/english/words#${words[k].anchor}`} className="note-card-title" lang="en">
                {words[k].text}
              </Link>
              <p className="note-text">{n.text}</p>
            </div>
          ))}
        </section>
      )}

      {toPractice.length > 0 && (
        <section>
          <h2>🔁 {l["study.wordsToPractice"]}</h2>
          <div className="chips" lang="en">
            {toPractice.map((k) => (
              <span key={k} className="chip">
                {forms[k] ?? k}
              </span>
            ))}
            <Link href={`/${locale}/english/writing`} className="chip chip-plain">
              ✍️ →
            </Link>
          </div>
        </section>
      )}

      <section className="backup">
        <h2>{l["study.backup"]}</h2>
        <p>{l["study.backupHelp"]}</p>
        <div className="grade">
          <button className="btn" onClick={download} disabled={!any}>
            ⬇ {l["study.export"]}
          </button>
          <button className="btn" onClick={() => file.current?.click()}>
            ⬆ {l["study.import"]}
          </button>
          <input ref={file} type="file" accept="application/json,.json" hidden onChange={(e) => restore(e.target.files?.[0])} />
        </div>
        <p className="muted small">{l["study.iosTip"]}</p>
        <p className="muted small">{l["study.sharedWarning"]}</p>
        <button className="btn bad" onClick={remove} disabled={!any}>
          {l["study.deleteAll"]}
        </button>
        {message && (
          <p className="note-status" role="status">
            {message}
          </p>
        )}
      </section>
    </>
  );
}
