// Saved topics and notes, stored only in this browser (localStorage).
//
// Nothing here is sent to a server. Learners may write about their own N-400
// answers, so keeping notes on the device is deliberate. All reads and writes
// go through this file, so adding accounts or sync later means changing only
// this module.
//
// Notes are keyed by topic slug and official question number, never by page
// text, so they survive content edits and follow the reader across languages.

import { useSyncExternalStore } from "react";

const KEY = "nini-study-v1";
export const MAX_NOTE = 5000;

export type Note = { text: string; updated: number };
export type StudyData = {
  version: 1;
  saved: Record<string, number>; // topic slug -> time saved
  topicNotes: Record<string, Note>; // topic slug -> note
  questionNotes: Record<string, Note>; // question number -> note
};

const empty = (): StudyData => ({ version: 1, saved: {}, topicNotes: {}, questionNotes: {} });
const EMPTY = empty();

let cache: StudyData | null = null;
const listeners = new Set<() => void>();
let persistAsked = false;

function read(): StudyData {
  if (cache) return cache;
  try {
    const raw = localStorage.getItem(KEY);
    cache = raw ? (clean(JSON.parse(raw)) ?? empty()) : empty();
  } catch {
    cache = empty();
  }
  return cache;
}

function emit() {
  listeners.forEach((l) => l());
}

/** Write a new copy of the data. Returns false if the browser refused (private mode, full storage). */
function write(next: StudyData): boolean {
  cache = next;
  emit();
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    return false;
  }
  // Ask the browser not to clear this site's storage when space runs low.
  if (!persistAsked && navigator.storage?.persist) {
    persistAsked = true;
    navigator.storage.persist().catch(() => {});
  }
  return true;
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY || e.key === null) {
      cache = null; // changed in another tab
      cb();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", onStorage);
  };
}

/** Current data; empty on the server and during hydration. */
export function useStudy(): StudyData {
  return useSyncExternalStore(subscribe, read, () => EMPTY);
}

export function toggleSaved(slug: string): boolean {
  const d = read();
  const saved = { ...d.saved };
  if (saved[slug]) delete saved[slug];
  else saved[slug] = Date.now();
  return write({ ...d, saved });
}

function setNote(map: Record<string, Note>, key: string, text: string) {
  const next = { ...map };
  const t = text.slice(0, MAX_NOTE);
  if (t.trim()) next[key] = { text: t, updated: Date.now() };
  else delete next[key];
  return next;
}

export function setTopicNote(slug: string, text: string): boolean {
  const d = read();
  return write({ ...d, topicNotes: setNote(d.topicNotes, slug, text) });
}

export function setQuestionNote(id: number, text: string): boolean {
  const d = read();
  return write({ ...d, questionNotes: setNote(d.questionNotes, String(id), text) });
}

export function clearAll(): boolean {
  cache = empty();
  emit();
  try {
    localStorage.removeItem(KEY);
    return true;
  } catch {
    return false;
  }
}

export function countItems(d: StudyData) {
  return Object.keys(d.saved).length + Object.keys(d.topicNotes).length + Object.keys(d.questionNotes).length;
}

/** Backup file contents. */
export function exportData(): string {
  return JSON.stringify({ app: "nini-civics", exported: new Date().toISOString(), ...read() }, null, 2);
}

/**
 * Merge a backup file into what is already here. For a note that exists in
 * both, the more recently edited one wins. Returns the number of items in the
 * file, or null if it is not a valid backup.
 */
export function importData(json: string): number | null {
  let incoming: StudyData | null = null;
  try {
    const parsed = JSON.parse(json);
    if (parsed?.app === "nini-civics") incoming = clean(parsed);
  } catch {}
  if (!incoming) return null;
  const d = read();
  const newer = (a: Record<string, Note>, b: Record<string, Note>) => {
    const out = { ...a };
    for (const [k, n] of Object.entries(b)) if (!out[k] || n.updated > out[k].updated) out[k] = n;
    return out;
  };
  write({
    version: 1,
    saved: { ...incoming.saved, ...d.saved },
    topicNotes: newer(d.topicNotes, incoming.topicNotes),
    questionNotes: newer(d.questionNotes, incoming.questionNotes),
  });
  return countItems(incoming);
}

// Stored and imported data is untrusted: keep only well-formed entries.
const SLUG = /^[a-z0-9-]{1,80}$/;
const QID = /^(?:[1-9]|[1-9]\d|1[01]\d|12[0-8])$/; // 1..128

function clean(x: unknown): StudyData | null {
  if (!x || typeof x !== "object") return null;
  const o = x as Record<string, unknown>;
  const obj = (v: unknown) => (v && typeof v === "object" && !Array.isArray(v) ? (v as Record<string, unknown>) : {});
  const time = (v: unknown) => (typeof v === "number" && Number.isFinite(v) && v > 0 ? v : 0);
  const notes = (v: unknown, keyOk: RegExp) => {
    const out: Record<string, Note> = {};
    for (const [k, n] of Object.entries(obj(v))) {
      const note = obj(n);
      if (keyOk.test(k) && typeof note.text === "string" && note.text.trim()) {
        out[k] = { text: note.text.slice(0, MAX_NOTE), updated: time(note.updated) };
      }
    }
    return out;
  };
  const saved: Record<string, number> = {};
  for (const [k, v] of Object.entries(obj(o.saved))) if (SLUG.test(k) && time(v)) saved[k] = time(v);
  return { version: 1, saved, topicNotes: notes(o.topicNotes, SLUG), questionNotes: notes(o.questionNotes, QID) };
}
