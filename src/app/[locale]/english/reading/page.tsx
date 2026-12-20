import Link from "next/link";
import type { Locale } from "@/i18n/config";
import { getMessages, getT } from "@/i18n/messages";
import { sentences } from "@/lib/english";
import { getTopics } from "@/lib/content";
import { ReadingPractice } from "@/components/English";

export default async function ReadingPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const t = getT(locale);
  const titles = Object.fromEntries(getTopics(locale).map((x) => [x.slug, x.title]));
  return (
    <div>
      <Link href={`/${locale}/english`} className="back">
        ← {t("nav.english")}
      </Link>
      <h1>📖 {t("english.reading")}</h1>
      <ReadingPractice locale={locale} messages={getMessages(locale)} sentences={sentences.reading} titles={titles} />
    </div>
  );
}
