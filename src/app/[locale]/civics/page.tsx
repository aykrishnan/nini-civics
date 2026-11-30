import Link from "next/link";
import type { Locale } from "@/i18n/config";
import { getT } from "@/i18n/messages";
import { getTopics, questions, type TopicPart } from "@/lib/content";
import { plainText } from "@/lib/markup";
import { glossary } from "@/content/glossary/terms";
import { Search, type SearchItem } from "@/components/Search";
import { Thumb } from "@/components/Thumb";
import { ICON_CREDIT } from "@/content/images";
import { formatLived } from "@/lib/lived";
import { SavedTopics } from "@/components/Study";

const PARTS: TopicPart[] = ["government", "history", "people", "symbols"];
// People read best in the order they lived; other sections stay alphabetical.
const bornYear = (lived?: string) => Number(lived?.match(/\d{4}/)?.[0] ?? 0);

export default async function CivicsHome({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const t = getT(locale);
  const topics = getTopics(locale);
  const enTopics = getTopics("en");

  // Index both the reader's language and English, so "Federalist Papers"
  // finds the right page no matter which language the user types in.
  const items: SearchItem[] = [
    ...topics.map((tp, i) => ({
      kind: "topic" as const,
      title: tp.title,
      sub: tp.summary,
      href: `/${locale}/civics/topics/${tp.slug}`,
      strong: [tp.title, enTopics[i].title, ...tp.aliases].join(" | "),
      weak: plainText(tp.body) + " " + (tp.locale !== "en" ? plainText(enTopics[i].body) : ""),
    })),
    ...questions.map((q) => ({
      kind: "question" as const,
      title: `Q${q.id}. ${q.question}`,
      sub: q.answers.slice(0, 3).join(" · "),
      href: `/${locale}/civics/questions#q${q.id}`,
      strong: q.question,
      weak: q.answers.join(" "),
    })),
    ...glossary.map((g) => {
      const tx = g.text[locale] ?? g.text.en;
      return {
        kind: "term" as const,
        title: g.term,
        sub: tx.meaning,
        href: `/${locale}/interview#${g.id}`,
        strong: [g.term, ...(g.aliases ?? [])].join(" | "),
        weak: tx.meaning + " " + g.text.en.meaning,
      };
    }),
  ];

  return (
    <div>
      <h1>{t("civics.title")}</h1>
      <Search
        items={items}
        placeholder={t("civics.searchPlaceholder")}
        noResults={t("civics.noResults")}
        labels={{ topic: t("civics.topicsLabel"), question: t("civics.questionsLabel"), term: t("civics.termsLabel") }}
      />

      <SavedTopics locale={locale} titles={Object.fromEntries(topics.map((tp) => [tp.slug, tp.title]))} />

      <div className="action-row">
        <Link href={`/${locale}/civics/quiz`} className="action primary">
          <strong>✅ {t("civics.practice")}</strong>
          <span>{t("civics.practiceDesc")}</span>
        </Link>
        <Link href={`/${locale}/civics/questions`} className="action">
          <strong>📋 {t("civics.allQuestions")}</strong>
          <span>USCIS M-1778 (09/25)</span>
        </Link>
      </div>

      <h2>{t("civics.explore")}</h2>
      {PARTS.map((part) => {
        const list = topics.filter((tp) => tp.part === part);
        if (part === "people") list.sort((a, b) => bornYear(a.lived) - bornYear(b.lived));
        if (!list.length) return null;
        return (
          <section key={part} className="part">
            <h3>{t(`part.${part}`)}</h3>
            <div className="topic-grid">
              {list.map((tp) => (
                <Link key={tp.slug} href={`/${locale}/civics/topics/${tp.slug}`} className="topic-card">
                  <Thumb slug={tp.slug} />
                  <span className="topic-card-text">
                    <strong>{tp.title}</strong>
                    {tp.lived && <em className="lived">{formatLived(tp.lived, t)}</em>}
                    <span>{tp.summary}</span>
                  </span>
                </Link>
              ))}
            </div>
          </section>
        );
      })}

      <p className="muted small credits">
        <a href={ICON_CREDIT.url} target="_blank" rel="noopener noreferrer">
          {ICON_CREDIT.text}
        </a>
        . {t("civics.portraitCredit")}
      </p>
    </div>
  );
}
