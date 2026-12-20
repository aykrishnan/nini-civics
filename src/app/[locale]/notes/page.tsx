import type { Locale } from "@/i18n/config";
import { getT } from "@/i18n/messages";
import { getTopics, questions } from "@/lib/content";
import { MyNotes } from "@/components/MyNotes";
import { entries, practiceForms } from "@/lib/english";

export default async function NotesPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const t = getT(locale);
  const titles = Object.fromEntries(getTopics(locale).map((x) => [x.slug, x.title]));
  const qs = Object.fromEntries(questions.map((q) => [q.id, q.question]));
  // Official list words, linked to their card (writing list first, as on the word list page).
  const words: Record<string, { text: string; anchor: string }> = {};
  for (const e of [...entries("reading"), ...entries("writing")]) words[e.key] = { text: e.text, anchor: `${e.list[0]}-${e.id}` };
  return (
    <div className="notes-page">
      <h1>📝 {t("study.myNotes")}</h1>
      <MyNotes
        locale={locale}
        titles={titles}
        questions={qs}
        words={words}
        forms={Object.fromEntries(practiceForms("writing").map((f) => [f.key, f.text]))}
      />
    </div>
  );
}
