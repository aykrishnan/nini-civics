import Link from "next/link";
import type { Locale } from "@/i18n/config";
import { getMessages, getT } from "@/i18n/messages";
import { getTopics, questions, topicsForQuestion } from "@/lib/content";
import { Quiz } from "@/components/Quiz";

export default async function QuizPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const t = getT(locale);
  const titles = Object.fromEntries(getTopics(locale).map((x) => [x.slug, x.title]));
  const explains = Object.fromEntries(topicsForQuestion());
  return (
    <div>
      <Link href={`/${locale}/civics`} className="back">
        ← {t("nav.civics")}
      </Link>
      <h1>{t("quiz.title")}</h1>
      <Quiz locale={locale} questions={questions} messages={getMessages(locale)} explains={explains} titles={titles} />
    </div>
  );
}
