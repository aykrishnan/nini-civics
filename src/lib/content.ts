import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join } from "node:path";
import questionBank from "@/content/questions/en.json";
import type { Locale } from "@/i18n/config";

export type Part = "government" | "history" | "symbols";

export type Question = {
  id: number;
  part: Part;
  section: string;
  star6520: boolean;
  question: string;
  answers: string[];
  answerKind: "fixed" | "official" | "varies";
  note?: string;
};

/** Topic pages also have a "people" section; questions never do. */
export type TopicPart = Part | "people";

export type Source = { title: string; url: string };

export type Topic = {
  slug: string;
  title: string;
  summary: string;
  part: TopicPart;
  /** People pages only, e.g. "1732–1799". The first year also sets the sort order. */
  lived?: string;
  aliases: string[];
  questions: number[];
  related: string[];
  sources: Source[];
  body: string;
  /** Which locale this copy is actually in (may be "en" if we fell back). */
  locale: Locale;
  translationStatus?: "machine-draft" | "reviewed";
};

export const questions = questionBank.questions as Question[];
export const questionById = new Map(questions.map((q) => [q.id, q]));

const TOPICS_DIR = join(process.cwd(), "src/content/topics");

// Tiny frontmatter parser: `key: value` lines, and `key:` followed by `  - item` lines.
function parseTopicFile(raw: string, locale: Locale): Topic {
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!m) throw new Error("Topic file missing frontmatter");
  const meta: Record<string, string | string[]> = {};
  let listKey: string | null = null;
  for (const line of m[1].split(/\r?\n/)) {
    const item = line.match(/^\s+-\s+(.*)$/);
    if (item && listKey) {
      (meta[listKey] as string[]).push(item[1].trim());
      continue;
    }
    const kv = line.match(/^(\w+):\s*(.*)$/);
    if (!kv) continue;
    if (kv[2] === "") {
      listKey = kv[1];
      meta[listKey] = [];
    } else {
      listKey = null;
      meta[kv[1]] = kv[2].trim();
    }
  }
  const str = (k: string) => (meta[k] as string | undefined) ?? "";
  const csv = (k: string) =>
    str(k)
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
  return {
    slug: str("slug"),
    title: str("title"),
    summary: str("summary"),
    part: str("part") as TopicPart,
    lived: str("lived") || undefined,
    aliases: csv("aliases"),
    questions: csv("questions").map(Number),
    related: csv("related"),
    sources: ((meta.sources as string[]) ?? []).map((s) => {
      const [title, url] = s.split(" | ");
      return { title: title.trim(), url: url?.trim() ?? "" };
    }),
    body: m[2].trim(),
    locale,
    translationStatus: (str("translationStatus") || undefined) as Topic["translationStatus"],
  };
}

function loadDir(locale: Locale): Topic[] {
  const dir = join(TOPICS_DIR, locale);
  if (!existsSync(dir)) return [];
  return readdirSync(dir)
    .filter((f) => f.endsWith(".md"))
    .map((f) => parseTopicFile(readFileSync(join(dir, f), "utf8"), locale));
}

let enCache: Topic[] | null = null;
function englishTopics() {
  return (enCache ??= loadDir("en").sort((a, b) => a.title.localeCompare(b.title)));
}

/**
 * All topics in the requested locale. English is the source of truth: a
 * translated file only supplies the prose (title/summary/body). Question
 * mapping, related links, and sources always come from English so a
 * translation can never silently change which facts a page claims.
 */
export function getTopics(locale: Locale): Topic[] {
  const translated = new Map(loadDir(locale).map((t) => [t.slug, t]));
  return englishTopics().map((en) => {
    const tr = locale === "en" ? undefined : translated.get(en.slug);
    if (!tr) return en;
    return { ...en, title: tr.title, summary: tr.summary, body: tr.body, locale, translationStatus: tr.translationStatus ?? "machine-draft" };
  });
}

export function getTopic(locale: Locale, slug: string) {
  return getTopics(locale).find((t) => t.slug === slug);
}

/** question id -> slugs of topics that explain it */
export function topicsForQuestion(): Map<number, string[]> {
  const map = new Map<number, string[]>();
  for (const t of englishTopics()) for (const id of t.questions) map.set(id, [...(map.get(id) ?? []), t.slug]);
  return map;
}
