// The English reading and writing test: official word lists, practice
// sentences, and word meanings. Safe to import from server and client.
import vocab from "@/content/english/vocab.json";
import sentenceData from "@/content/english/sentences.json";
import en from "@/content/english/words/en.json";
import es from "@/content/english/words/es.json";
import hi from "@/content/english/words/hi.json";
import zhHans from "@/content/english/words/zh-Hans.json";
import pl from "@/content/english/words/pl.json";
import type { Locale } from "@/i18n/config";

export type ListName = "reading" | "writing";
type Info = { meaning: string; tip?: string; topic?: string };
const translations: Record<Locale, Record<string, Partial<Info>>> = { en, es, hi, "zh-Hans": zhHans, pl };

export const vocabSource = {
  edition: vocab.edition,
  checked: vocab.checked,
  readingUrl: vocab.readingUrl,
  writingUrl: vocab.writingUrl,
};

/** Category names in the order the USCIS PDFs show them. */
export const CATEGORIES = ["people", "civics", "places", "months", "holidays", "questionWords", "verbs", "function", "content"] as const;
export type Category = (typeof CATEGORIES)[number];

export type Entry = { text: string; key: string; id: string; category: Category; list: ListName };

/** Key used for meanings, notes, and progress: the entry as printed, lower case. */
export const entryKey = (text: string) => text.toLowerCase();
/** URL-safe id: "Washington, D.C." -> "washington-d-c". */
export const entryId = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export function entries(list: ListName): Entry[] {
  const lists = vocab[list] as Partial<Record<Category, string[]>>;
  return CATEGORIES.flatMap((category) =>
    (lists[category] ?? []).map((text) => ({ text, key: entryKey(text), id: entryId(text), category, list })),
  );
}

/** Words to spell: each form of a "have/has" entry separately, without digits ("fifty/50" -> "fifty"). */
export type Form = { text: string; key: string; entryKey: string };
export function practiceForms(list: ListName): Form[] {
  const seen = new Set<string>();
  const out: Form[] = [];
  for (const e of entries(list)) {
    for (const f of e.text.split("/")) {
      if (/^\d+$/.test(f) || seen.has(f.toLowerCase())) continue;
      seen.add(f.toLowerCase());
      out.push({ text: f, key: f.toLowerCase(), entryKey: e.key });
    }
  }
  return out;
}

export type Sentence = { text: string; topic?: string };
export const sentences = sentenceData as unknown as Record<ListName, Sentence[]> & { _note: string };

export function wordInfo(key: string, locale: Locale): Info & { translated: boolean } {
  const base = (en as Record<string, Info>)[key] ?? { meaning: "" };
  const tr = translations[locale]?.[key];
  return {
    meaning: tr?.meaning ?? base.meaning,
    tip: base.tip ? (tr?.tip ?? base.tip) : undefined,
    topic: base.topic,
    translated: locale === "en" || !!tr?.meaning,
  };
}
