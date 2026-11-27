// Parses the official USCIS "128 Civics Questions and Answers (2025 version)"
// text (extracted with `pdftotext -layout` from sources/uscis-2025-civics-128.pdf)
// into src/content/questions/en.json.
//
// Never hand-edit en.json: re-run this script instead, so the question bank
// always traces back to the official document.
//
//   node scripts/parse-questions.mjs
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const src = readFileSync(join(root, "sources/uscis-2025-civics-128.txt"), "utf8");

const PART_HEADERS = {
  "AMERICAN GOVERNMENT": "government",
  "AMERICAN HISTORY": "history",
  "SYMBOLS AND HOLIDAYS": "symbols",
};

let part = null;
let section = null;
let current = null;
const questions = [];

const lines = src.split(/\r?\n/);
for (let i = 0; i < lines.length; i++) {
  const raw = lines[i];
  // Strip page furniture that pdftotext leaves inline.
  const line = raw
    .replace(/uscis\.gov\/citizenship\s*$/, "")
    .replace(/\s+\d+ of 19\s*$/, "")
    .replace(/^\s*\d+ of 19\s*/, "")
    .trimEnd();
  const t = line.trim();
  if (!t) continue;

  if (PART_HEADERS[t]) {
    part = PART_HEADERS[t];
    continue;
  }
  const sec = t.match(/^([A-C]): (.+)$/);
  if (sec && part) {
    section = sec[2].trim();
    continue;
  }
  const q = t.match(/^(\*\s*)?(\d{1,3})\.\s+(.+)$/);
  if (q && part) {
    current = {
      id: Number(q[2]),
      part,
      section,
      star6520: Boolean(q[1]),
      question: q[3].trim(),
      answers: [],
    };
    questions.push(current);
    continue;
  }
  if (!current) continue;
  if (t.startsWith("�") || t.startsWith("•")) {
    current.answers.push(t.replace(/^[�•]\s*/, "").trim());
    continue;
  }
  if (t.startsWith("For a complete list of tribes")) {
    current.note = t;
    continue;
  }
  // Continuation line: belongs to the last answer if there is one, else the question.
  if (current.answers.length) {
    current.answers[current.answers.length - 1] += " " + t;
  } else {
    current.question += " " + t;
  }
}

// Answers that USCIS publishes on the test-updates page instead of in the PDF.
for (const q of questions) {
  const a = q.answers.join(" ");
  if (/Visit uscis\.gov\/citizenship\/testupdates/.test(a)) q.answerKind = "official";
  else if (/^Answers will vary/.test(a)) q.answerKind = "varies";
  else q.answerKind = "fixed";
}

// Sanity checks against the facts stated in the PDF itself.
const fail = (m) => {
  console.error("parse-questions: " + m);
  process.exit(1);
};
if (questions.length !== 128) fail(`expected 128 questions, got ${questions.length}`);
questions.forEach((q, i) => {
  if (q.id !== i + 1) fail(`question numbering broke at index ${i} (got ${q.id})`);
  if (!q.answers.length) fail(`question ${q.id} has no answers`);
});
const starred = questions.filter((q) => q.star6520).length;
if (starred !== 20) fail(`expected 20 asterisked 65/20 questions, got ${starred}`);

const out = join(root, "src/content/questions/en.json");
mkdirSync(dirname(out), { recursive: true });
writeFileSync(
  out,
  JSON.stringify(
    {
      source: "USCIS M-1778 (09/25), 128 Civics Questions and Answers (2025 version)",
      sourceUrl:
        "https://www.uscis.gov/sites/default/files/document/questions-and-answers/2025-Civics-Test-128-Questions-and-Answers.pdf",
      questions,
    },
    null,
    2,
  ) + "\n",
);
console.log(`Wrote ${questions.length} questions (${starred} marked 65/20) to ${out}`);
