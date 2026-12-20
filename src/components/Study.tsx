"use client";
import Link from "next/link";
import { createContext, useContext, useEffect, useRef, useState } from "react";
import { MAX_NOTE, needsPractice, setQuestionNote, setTopicNote, setWordNote, toggleSaved, useStudy } from "@/lib/study";

/** The study.* messages, passed once from the layout instead of to every card. */
export type StudyLabels = Record<string, string>;
const Labels = createContext<StudyLabels>({});
export const useStudyLabels = () => useContext(Labels);

export function StudyLabelsProvider({ labels, children }: { labels: StudyLabels; children: React.ReactNode }) {
  return <Labels.Provider value={labels}>{children}</Labels.Provider>;
}

export function SaveTopicButton({ slug }: { slug: string }) {
  const l = useStudyLabels();
  const saved = !!useStudy().saved[slug];
  const [failed, setFailed] = useState(false);
  return (
    <div className="save-row">
      <button className={`btn small-btn${saved ? " on" : ""}`} aria-pressed={saved} onClick={() => setFailed(!toggleSaved(slug))}>
        {saved ? `★ ${l["study.saved"]}` : `☆ ${l["study.save"]}`}
      </button>
      {failed && <span className="note-status error">{l["study.saveFailed"]}</span>}
    </div>
  );
}

/** A textarea that saves to this device as you type. */
function NoteEditor({
  value: stored,
  onSave,
  placeholder,
  label,
  autoFocus,
}: {
  value: string;
  onSave: (text: string) => boolean;
  placeholder: string;
  label: string;
  autoFocus?: boolean;
}) {
  const l = useStudyLabels();
  // While typing, show the draft; otherwise show what is stored (which may change in another tab).
  const [draft, setDraft] = useState<string | null>(null);
  const [status, setStatus] = useState<"" | "saved" | "error">("");
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const latest = useRef("");

  const save = useRef(onSave);
  save.current = onSave;
  const flush = () => {
    clearTimeout(timer.current);
    timer.current = undefined;
    setStatus(save.current(latest.current) ? "saved" : "error");
  };
  // Save anything still pending when the editor goes away (e.g. the quiz moves on).
  useEffect(
    () => () => {
      if (timer.current) {
        clearTimeout(timer.current);
        save.current(latest.current);
      }
    },
    [],
  );

  const text = draft ?? stored;
  return (
    <div className="note-editor">
      <textarea
        aria-label={label}
        placeholder={placeholder}
        value={text}
        maxLength={MAX_NOTE}
        autoFocus={autoFocus}
        rows={Math.min(12, Math.max(3, text.split("\n").length + 1))}
        onChange={(e) => {
          latest.current = e.target.value;
          setDraft(e.target.value);
          setStatus("");
          clearTimeout(timer.current);
          timer.current = setTimeout(flush, 500);
        }}
        onBlur={() => {
          if (timer.current) flush();
          setDraft(null);
        }}
      />
      <p className={`note-status${status === "error" ? " error" : ""}`} aria-live="polite">
        {status === "saved" ? `✓ ${l["study.savedOnDevice"]}` : status === "error" ? l["study.saveFailed"] : l["study.onlyHere"]}
      </p>
    </div>
  );
}

export function TopicNotes({ slug }: { slug: string }) {
  const l = useStudyLabels();
  const note = useStudy().topicNotes[slug];
  return (
    <section className="my-notes">
      <h2>📝 {l["study.myNotes"]}</h2>
      <NoteEditor
        value={note?.text ?? ""}
        onSave={(t) => setTopicNote(slug, t)}
        placeholder={l["study.topicNotePlaceholder"]}
        label={l["study.myNotes"]}
      />
    </section>
  );
}

export function QuestionNote({ id }: { id: number }) {
  const l = useStudyLabels();
  const note = useStudy().questionNotes[String(id)];
  const [open, setOpen] = useState(false);
  if (!note && !open) {
    return (
      <button className="link-btn" onClick={() => setOpen(true)}>
        📝 {l["study.addNote"]}
      </button>
    );
  }
  return (
    <div className="q-note">
      <p className="q-note-label">📝 {l["study.yourNote"]}</p>
      <NoteEditor
        value={note?.text ?? ""}
        onSave={(t) => setQuestionNote(id, t)}
        placeholder={l["study.questionNotePlaceholder"]}
        label={`${l["study.yourNote"]}: Q${id}`}
        autoFocus={!note}
      />
    </div>
  );
}

/** Note on an official list word; the same note shows wherever that word appears. */
export function WordNote({ wordKey, word }: { wordKey: string; word: string }) {
  const l = useStudyLabels();
  const note = useStudy().wordNotes[wordKey];
  const [open, setOpen] = useState(false);
  if (!note && !open) {
    return (
      <button className="link-btn" onClick={() => setOpen(true)}>
        📝 {l["study.addNote"]}
      </button>
    );
  }
  return (
    <div className="q-note">
      <p className="q-note-label">📝 {l["study.yourNote"]}</p>
      <NoteEditor
        value={note?.text ?? ""}
        onSave={(t) => setWordNote(wordKey, t)}
        placeholder={l["study.wordNotePlaceholder"]}
        label={`${l["study.yourNote"]}: ${word}`}
        autoFocus={!note}
      />
    </div>
  );
}

/** Shown on a word that was misspelled in practice and not yet spelled right twice in a row. */
export function NeedsPracticeBadge({ formKeys }: { formKeys: string[] }) {
  const l = useStudyLabels();
  const spelling = useStudy().spelling;
  if (!formKeys.some((k) => needsPractice(spelling[k]))) return null;
  return <span className="badge practice-badge">🔁 {l["english.needsPractice"]}</span>;
}

/** Saved topics as chips, shown on the civics page once anything is saved. */
export function SavedTopics({ locale, titles }: { locale: string; titles: Record<string, string> }) {
  const l = useStudyLabels();
  const d = useStudy();
  const slugs = Object.keys(d.saved)
    .filter((s) => titles[s])
    .sort((a, b) => d.saved[b] - d.saved[a]);
  if (!slugs.length) return null;
  return (
    <section className="saved-topics">
      <h2>★ {l["study.savedTopics"]}</h2>
      <div className="chips">
        {slugs.map((s) => (
          <Link key={s} href={`/${locale}/civics/topics/${s}`} className="chip">
            {titles[s]}
          </Link>
        ))}
        <Link href={`/${locale}/notes`} className="chip chip-plain">
          📝 {l["study.myNotes"]} →
        </Link>
      </div>
    </section>
  );
}
