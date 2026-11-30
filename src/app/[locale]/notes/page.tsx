import type { Locale } from "@/i18n/config";
import { getT } from "@/i18n/messages";
import { getTopics, questions } from "@/lib/content";
import { MyNotes } from "@/components/MyNotes";

export default async function NotesPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const t = getT(locale);
  const titles = Object.fromEntries(getTopics(locale).map((x) => [x.slug, x.title]));
  const qs = Object.fromEntries(questions.map((q) => [q.id, q.question]));
  return (
    <div className="notes-page">
      <h1>📝 {t("study.myNotes")}</h1>
      <MyNotes locale={locale} titles={titles} questions={qs} />
    </div>
  );
}
