// Checks a typed answer against a dictated sentence, following the USCIS
// Policy Manual (Vol. 12, Part E, Ch. 2) rules for the writing test:
//   accepted: some spelling, capitalization and grammar errors; omitted short
//             words that do not change the meaning; numbers as words or digits
//   fails:    different words; an abbreviation for a dictated word; nothing or
//             only one or two words; illegible writing
// Punctuation errors are accepted unless they change the meaning, so a
// punctuation mistake (a missing period, "DC" for "D.C.") never fails here,
// but it is pointed out so learners still learn to write the sentence
// correctly. This is a practice guide, not the officer.

export type Status = "ok" | "punctuation" | "case" | "spelling" | "short-missing" | "missing" | "abbreviation";
export type WordResult = { word: string; typed?: string; status: Status };
export type Verdict = "perfect" | "pass" | "fail";
export type Check = { words: WordResult[]; extra: string[]; verdict: Verdict; tooShort: boolean };

/** Short words the officer may accept being left out, if the meaning is still clear. */
const SHORT = new Set(["a", "an", "the", "of", "to", "in", "on", "and", "for", "at"]);
/** Numbers may be written as words or digits. */
const NUMBERS: [RegExp, string][] = [
  [/\b100\b/g, "one hundred"],
  [/\b50\b/g, "fifty"],
];

const key = (w: string) => w.toLowerCase().replace(/[^a-z0-9]/g, "");
const letters = (w: string) => w.replace(/[^A-Za-z0-9]/g, "");
/** Words with their punctuation; a stray "." or "," typed after a space joins the word before it. */
const split = (s: string) =>
  s
    .trim()
    .split(/\s+/)
    .reduce<string[]>((out, w) => {
      if (key(w)) out.push(w);
      else if (out.length && w) out[out.length - 1] += w;
      return out;
    }, []);
/** Same letters, case and punctuation, ignoring quote-style differences (' vs ’). */
const sameText = (a: string, b: string) => a.replace(/[’‘]/g, "'") === b.replace(/[’‘]/g, "'");

/** Edit distance where swapping two neighboring letters ("frist") counts as one mistake. */
export function levenshtein(a: string, b: string): number {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++) {
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
    }
  return d[a.length][b.length];
}

/** Words that sound the same as a list word: a spelling mistake, not a different word. */
const SOUNDS_LIKE: Record<string, string[]> = {
  right: ["write", "rite", "wright"],
  to: ["two", "too"],
  for: ["four", "fore"],
  here: ["hear"],
  one: ["won"],
  blue: ["blew"],
  meets: ["meats"],
  red: ["read"],
  be: ["bee"],
};

/** Close enough to be a misspelling of the same word, not a different word. */
function close(a: string, b: string) {
  if (!a || !b) return false;
  if (SOUNDS_LIKE[a]?.includes(b)) return true;
  return levenshtein(a, b) <= Math.max(1, Math.floor(Math.max(a.length, b.length) / 3));
}

export function checkSentence(expected: string, typedRaw: string): Check {
  let typedText = typedRaw;
  for (const [re, words] of NUMBERS) typedText = typedText.replace(re, words);
  const E = split(expected);
  const T = split(typedText);
  const n = E.length;
  const m = T.length;

  // Word-level alignment. A misspelling may line up with its word; a
  // different word may not (it counts as one missing and one extra).
  const INF = 1e9;
  const cost = Array.from({ length: n + 1 }, () => Array(m + 1).fill(INF));
  cost[0][0] = 0;
  for (let i = 0; i <= n; i++)
    for (let j = 0; j <= m; j++) {
      const c = cost[i][j];
      if (c === INF) continue;
      if (i < n) cost[i + 1][j] = Math.min(cost[i + 1][j], c + 1);
      if (j < m) cost[i][j + 1] = Math.min(cost[i][j + 1], c + 1);
      if (i < n && j < m) {
        const a = key(E[i]);
        const b = key(T[j]);
        const sub = a === b ? 0 : close(a, b) ? 0.6 : INF;
        if (sub < INF) cost[i + 1][j + 1] = Math.min(cost[i + 1][j + 1], c + sub);
      }
    }

  const words: WordResult[] = [];
  const extra: string[] = [];
  let i = n;
  let j = m;
  while (i > 0 || j > 0) {
    if (i > 0 && j > 0) {
      const a = key(E[i - 1]);
      const b = key(T[j - 1]);
      const sub = a === b ? 0 : close(a, b) ? 0.6 : INF;
      if (sub < INF && Math.abs(cost[i][j] - (cost[i - 1][j - 1] + sub)) < 1e-9) {
        const status: Status =
          a !== b ? "spelling" : letters(E[i - 1]) !== letters(T[j - 1]) ? "case" : sameText(E[i - 1], T[j - 1]) ? "ok" : "punctuation";
        words.unshift({ word: E[i - 1], typed: T[j - 1], status });
        i--;
        j--;
        continue;
      }
    }
    if (i > 0 && cost[i][j] === cost[i - 1][j] + 1) {
      words.unshift({ word: E[i - 1], status: SHORT.has(key(E[i - 1])) ? "short-missing" : "missing" });
      i--;
    } else {
      extra.unshift(T[j - 1]);
      j--;
    }
  }

  // An extra token that abbreviates missing words ("US", "U.S.", "Pres.").
  const remaining: string[] = [];
  for (const x of extra) {
    const k = key(x);
    let found = false;
    for (let s = 0; s < words.length && !found; s++) {
      if (words[s].status !== "missing") continue;
      let e = s;
      while (e < words.length && words[e].status === "missing") e++;
      const run = words.slice(s, e);
      const initials = run.map((w) => key(w.word)[0]).join("");
      const asInitials = run.length >= 2 && k.startsWith(initials) && k.length <= initials.length + 1;
      const asPrefix = run.length >= 1 && k.length >= 2 && k.length < key(run[0].word).length && key(run[0].word).startsWith(k);
      if (asInitials || asPrefix) {
        const span = asInitials ? run : [run[0]];
        span.forEach((w) => {
          w.status = "abbreviation";
          w.typed = x;
        });
        found = true;
      }
    }
    if (!found) remaining.push(x);
  }

  const tooShort = T.length <= 2 && E.length > 3;
  const failing = words.some((w) => w.status === "missing" || w.status === "abbreviation");
  const content = words.filter((w) => !SHORT.has(key(w.word)));
  const misspelled = content.filter((w) => w.status === "spelling").length;
  // If most of the important words are misspelled, the meaning may be lost.
  const unreadable = content.length > 0 && misspelled / content.length > 0.5;
  const perfect = words.every((w) => w.status === "ok") && remaining.length === 0;
  return {
    words,
    extra: remaining,
    tooShort,
    verdict: perfect ? "perfect" : failing || tooShort || unreadable ? "fail" : "pass",
  };
}

export type WordCheck = { status: "ok" | "punctuation" | "case" | "digits" | "wrong" };
/** Spelling drill for a single word or phrase: stricter than the test, to teach the exact spelling. */
export function checkWord(expected: string, typed: string): WordCheck {
  const t = typed.trim().replace(/\s+/g, " ");
  if (t === expected) return { status: "ok" };
  for (const [re, words] of NUMBERS) if (t.replace(re, words) === expected && t !== expected) return { status: "digits" };
  if (letters(t).toLowerCase() === letters(expected).toLowerCase()) {
    return { status: letters(t) !== letters(expected) ? "case" : sameText(t, expected) ? "ok" : "punctuation" };
  }
  return { status: "wrong" };
}

/**
 * Which letters of the correct word the learner missed or got wrong, for
 * highlighting: [char, wrong][] over the expected word.
 */
export function letterDiff(expected: string, typed: string): [string, boolean][] {
  const a = expected;
  const b = typed.toLowerCase();
  const al = a.toLowerCase();
  const L = Array.from({ length: a.length + 1 }, () => Array(b.length + 1).fill(0));
  for (let i = a.length - 1; i >= 0; i--)
    for (let j = b.length - 1; j >= 0; j--) L[i][j] = al[i] === b[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  const out: [string, boolean][] = [];
  let i = 0;
  let j = 0;
  while (i < a.length) {
    if (j < b.length && al[i] === b[j]) {
      out.push([a[i], false]);
      i++;
      j++;
    } else if (j < b.length && L[i][j + 1] >= L[i + 1][j]) j++;
    else {
      out.push([a[i], true]);
      i++;
    }
  }
  return out;
}

/** Which practice forms (e.g. "freedom of speech") appear in a sentence, by word position. */
export function formsInSentence(sentence: string, forms: { key: string }[]) {
  const words = split(sentence).map(key);
  const found: { key: string; from: number; to: number }[] = [];
  for (const f of forms) {
    const fw = f.key.split(/\s+/).map(key).filter(Boolean);
    for (let s = 0; s + fw.length <= words.length; s++)
      if (fw.every((w, k) => words[s + k] === w)) found.push({ key: f.key, from: s, to: s + fw.length });
  }
  // Prefer the longest match: "washington, d.c." over "washington".
  return found.filter((f) => !found.some((g) => g !== f && g.from <= f.from && g.to >= f.to && g.to - g.from > f.to - f.from));
}
