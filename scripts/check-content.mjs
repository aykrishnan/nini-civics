// Content integrity checks. Runs before every build (see package.json).
// Catches the mistakes that silently produce wrong or broken study material:
//   - question bank drifted from the official count / 65/20 set
//   - a topic claims to explain a question that doesn't exist
//   - [[links]], related: entries, or {{diagram:...}} embeds that point nowhere
//   - a topic with no sources
//   - a translated topic with no English original, or that drops/adds diagrams
//   - stale officials data
//
//   node scripts/check-content.mjs
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const errors = [];
const warnings = [];
const err = (m) => errors.push(m);

const bank = JSON.parse(readFileSync(join(root, "src/content/questions/en.json"), "utf8"));
const ids = new Set(bank.questions.map((q) => q.id));
if (bank.questions.length !== 128) err(`question bank has ${bank.questions.length} questions, expected 128`);
const starred = bank.questions.filter((q) => q.star6520).map((q) => q.id).join(",");
if (starred !== "2,7,12,20,30,36,38,39,44,52,61,66,74,78,86,94,113,115,121,126")
  err(`65/20 set changed: ${starred}. Re-check against the official PDF.`);

const diagramSrc = readFileSync(join(root, "src/components/diagrams/index.tsx"), "utf8");
const registryBlock = diagramSrc.slice(diagramSrc.indexOf("const registry"));
const diagrams = new Set([...registryBlock.matchAll(/^\s+"?([a-z0-9-]+)"?:/gm)].map((m) => m[1]));

function parse(file) {
  const raw = readFileSync(file, "utf8");
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!m) return null;
  const meta = {};
  let listKey = null;
  for (const line of m[1].split(/\r?\n/)) {
    const item = line.match(/^\s+-\s+(.*)$/);
    if (item && listKey) { meta[listKey].push(item[1]); continue; }
    const kv = line.match(/^(\w+):\s*(.*)$/);
    if (!kv) continue;
    if (kv[2] === "") { listKey = kv[1]; meta[listKey] = []; } else { listKey = null; meta[kv[1]] = kv[2]; }
  }
  return { meta, body: m[2] };
}
const csv = (s) => (s ?? "").split(",").map((x) => x.trim()).filter(Boolean);
const diagramsIn = (body) => [...body.matchAll(/\{\{diagram:([a-z0-9-]+)\}\}/g)].map((m) => m[1]).sort().join(",");

const topicsDir = join(root, "src/content/topics");
const en = new Map();
for (const f of readdirSync(join(topicsDir, "en"))) {
  const t = parse(join(topicsDir, "en", f));
  const where = `topics/en/${f}`;
  if (!t) { err(`${where}: missing frontmatter`); continue; }
  if (`${t.meta.slug}.md` !== f) err(`${where}: slug "${t.meta.slug}" must match filename`);
  for (const k of ["title", "summary", "part"]) if (!t.meta[k]) err(`${where}: missing ${k}`);
  if (!["government", "history", "symbols", "people"].includes(t.meta.part)) err(`${where}: bad part "${t.meta.part}"`);
  if (!t.meta.sources?.length) err(`${where}: every topic needs at least one source`);
  for (const s of t.meta.sources ?? []) if (!/ \| https:\/\//.test(s)) err(`${where}: source must be "Title | https://..." (got "${s}")`);
  for (const id of csv(t.meta.questions).map(Number)) if (!ids.has(id)) err(`${where}: question ${id} does not exist`);
  en.set(t.meta.slug, t);
}
const slugs = new Set(en.keys());

// Thumbnails are optional (a topic with none just shows no picture), but every
// listed image file must exist. People need a "lived" line with what is known:
// exact years (1732–1799), "about 1797–1883", or a decade/century when the
// exact year is unknown (1760s–1820s, 1800s). Use the decade rather than guess.
const YEAR = String.raw`(?:about )?\d{3}0s|(?:about )?\d{4}`;
const LIVED = new RegExp(`^(?:${YEAR})(?:–(?:${YEAR}))?$`);
const imagesSrc = readFileSync(join(root, "src/content/images.ts"), "utf8");
const portraitSlugs = new Set([...imagesSrc.matchAll(/^\s+"([a-z0-9-]+)":\s*\{/gm)].map((m) => m[1]));
for (const m of imagesSrc.matchAll(/src:\s*"(\/thumbs\/[^"]+)"/g))
  if (!existsSync(join(root, "public", m[1]))) err(`images.ts: missing file public${m[1]}`);
for (const [slug, t] of en) {
  const hasThumb = portraitSlugs.has(slug) || existsSync(join(root, "public/thumbs/icons", `${slug}.svg`));
  if (!hasThumb) warnings.push(`topics/en/${slug}.md: no thumbnail (shown without a picture)`);
  if (t.meta.part === "people" && !LIVED.test(t.meta.lived ?? ""))
    err(`topics/en/${slug}.md: people pages need a "lived" line, e.g. 1732–1799, about 1797–1883, or 1760s–1820s`);
}
for (const s of portraitSlugs) if (!slugs.has(s)) err(`images.ts: portrait for unknown topic "${s}"`);

const qrefs = (b) => [...b.matchAll(/\((Q\d{1,3}(?:,\s*Q\d{1,3})*)\)/g)].flatMap((m) => m[1].split(/,\s*/).map((r) => r.slice(1)));

function checkBody(where, body) {
  for (const m of body.matchAll(/\[\[([a-z0-9-]+)(?:\|[^\]]+)?\]\]/g)) if (!slugs.has(m[1])) err(`${where}: link to unknown topic [[${m[1]}]]`);
  for (const m of body.matchAll(/\{\{diagram:([a-z0-9-]+)\}\}/g)) if (!diagrams.has(m[1])) err(`${where}: unknown diagram "${m[1]}"`);
  for (const n of qrefs(body)) if (!ids.has(Number(n))) err(`${where}: (Q${n}) does not exist`);
}
for (const [slug, t] of en) {
  checkBody(`topics/en/${slug}.md`, t.body);
  for (const r of csv(t.meta.related)) if (!slugs.has(r)) err(`topics/en/${slug}.md: related topic "${r}" does not exist`);
}

for (const loc of readdirSync(topicsDir).filter((d) => d !== "en")) {
  for (const f of readdirSync(join(topicsDir, loc))) {
    const where = `topics/${loc}/${f}`;
    const t = parse(join(topicsDir, loc, f));
    if (!t) { err(`${where}: missing frontmatter`); continue; }
    const orig = en.get(t.meta.slug);
    if (!orig) { err(`${where}: no English original "${t.meta.slug}"`); continue; }
    for (const k of ["title", "summary"]) if (!t.meta[k]) err(`${where}: missing ${k}`);
    if (diagramsIn(t.body) !== diagramsIn(orig.body)) err(`${where}: diagrams differ from English version`);
    if (qrefs(t.body).sort().join(",") !== qrefs(orig.body).sort().join(",")) warnings.push(`${where}: (Q#) references differ from English; check the translation is complete`);
    checkBody(where, t.body);
  }
}

// Officials freshness: warn (not fail) if nobody has re-checked in 120 days.
const off = readFileSync(join(root, "src/content/officials.ts"), "utf8");
const checked = off.match(/checkedOn:\s*"(\d{4}-\d{2}-\d{2})"/)?.[1];
if (!checked) err("officials.ts: missing checkedOn");
else if ((Date.now() - Date.parse(checked)) / 864e5 > 120)
  warnings.push(`officials.ts: last checked ${checked}. Re-verify https://www.uscis.gov/citizenship/testupdates`);
for (const id of bank.questions.filter((q) => q.answerKind === "official").map((q) => q.id))
  if (!new RegExp(`\\b${id}:\\s*\\[`).test(off)) err(`officials.ts: no answer for official question ${id}`);

// Per-language glossary files must cover exactly the glossary's terms, and
// every language in i18n/config.ts needs a messages file.
const terms = readFileSync(join(root, "src/content/glossary/terms.ts"), "utf8");
const termIds = new Set([...terms.matchAll(/^\s+id: "([a-z0-9-]+)",/gm)].map((m) => m[1]));
const gDir = join(root, "src/content/glossary/i18n");
for (const f of existsSync(gDir) ? readdirSync(gDir) : []) {
  const src = readFileSync(join(gDir, f), "utf8");
  const body = src.slice(src.indexOf("terms: {"));
  const keys = new Set([...body.matchAll(/^ {4}"?([a-z0-9-]+)"?: \{$/gm)].map((m) => m[1]));
  for (const id of termIds) if (!keys.has(id)) err(`glossary/i18n/${f}: missing term "${id}"`);
  for (const k of keys) if (!termIds.has(k)) err(`glossary/i18n/${f}: unknown term "${k}"`);
}
const cfg = readFileSync(join(root, "src/i18n/config.ts"), "utf8");
for (const [, code] of cfg.matchAll(/\{ code: "([A-Za-z-]+)"/g))
  if (!existsSync(join(root, "src/i18n/messages", `${code}.json`))) err(`i18n: no messages file for "${code}"`);

// English reading and writing test. vocab.json is the official USCIS lists;
// every practice sentence may use only words from its list, every list entry
// needs an English meaning, and translations must match the English entries.
const eDir = join(root, "src/content/english");
const vocab = JSON.parse(readFileSync(join(eDir, "vocab.json"), "utf8"));
const sentences = JSON.parse(readFileSync(join(eDir, "sentences.json"), "utf8"));
const wordInfo = JSON.parse(readFileSync(join(eDir, "words/en.json"), "utf8"));
const entryKey = (s) => s.toLowerCase();
const tokens = (s) => s.toLowerCase().split(/[\s/]+/).map((w) => w.replace(/[^a-z0-9']/g, "").replace(/'$/, "")).filter(Boolean);
const allEntries = new Set();
for (const list of ["reading", "writing"]) {
  const words = new Set();
  for (const entries of Object.values(vocab[list])) {
    for (const e of entries) {
      allEntries.add(entryKey(e));
      tokens(e).forEach((w) => words.add(w));
      if (!wordInfo[entryKey(e)]?.meaning) err(`english/words/en.json: no meaning for "${e}"`);
    }
  }
  for (const s of sentences[list]) {
    const bad = tokens(s.text).filter((w) => !words.has(w));
    if (bad.length) err(`english/sentences.json (${list}): "${s.text}" uses words not on the official ${list} list: ${bad.join(", ")}`);
    if (s.topic && !slugs.has(s.topic)) err(`english/sentences.json: unknown topic "${s.topic}"`);
  }
}
for (const [k, v] of Object.entries(wordInfo)) {
  if (!allEntries.has(k)) err(`english/words/en.json: "${k}" is not on either official list`);
  if (v.topic && !slugs.has(v.topic)) err(`english/words/en.json: "${k}" links to unknown topic "${v.topic}"`);
}
for (const f of readdirSync(join(eDir, "words")).filter((f) => f !== "en.json")) {
  const tr = JSON.parse(readFileSync(join(eDir, "words", f), "utf8"));
  for (const [k, v] of Object.entries(wordInfo)) {
    if (!tr[k]?.meaning) err(`english/words/${f}: no meaning for "${k}"`);
    else if (!!v.tip !== !!tr[k].tip) err(`english/words/${f}: "${k}" ${v.tip ? "is missing" : "has an extra"} tip`);
  }
  for (const k of Object.keys(tr)) if (!wordInfo[k]) err(`english/words/${f}: unknown word "${k}"`);
}

const covered = new Set([...en.values()].flatMap((t) => csv(t.meta.questions).map(Number)));
console.log(`Topics: ${en.size}. Questions explained by a topic: ${covered.size}/128.`);
for (const w of warnings) console.warn("warn: " + w);
if (errors.length) {
  for (const e of errors) console.error("error: " + e);
  process.exit(1);
}
console.log("Content OK");
