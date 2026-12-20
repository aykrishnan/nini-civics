import Link from "next/link";
import type { Locale } from "@/i18n/config";
import { getMessages, getT } from "@/i18n/messages";
import { practiceForms, sentences } from "@/lib/english";
import { getTopics } from "@/lib/content";
import { WritingPractice } from "@/components/English";

export default async function WritingPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const t = getT(locale);
  const titles = Object.fromEntries(getTopics(locale).map((x) => [x.slug, x.title]));
  return (
    <div>
      <Link href={`/${locale}/english`} className="back">
        ← {t("nav.english")}
      </Link>
      <h1>✍️ {t("english.writing")}</h1>
      <WritingPractice
        locale={locale}
        messages={getMessages(locale)}
        forms={practiceForms("writing")}
        sentences={sentences.writing}
        titles={titles}
      />
    </div>
  );
}
