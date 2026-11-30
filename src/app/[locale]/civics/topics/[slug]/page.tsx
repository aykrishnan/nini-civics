import Link from "next/link";
import { notFound } from "next/navigation";
import { locales, type Locale } from "@/i18n/config";
import { getMessages, getT } from "@/i18n/messages";
import { getTopic, getTopics, questionById } from "@/lib/content";
import { Markup } from "@/lib/markup";
import { QuestionAnswers } from "@/components/QuestionAnswers";
import { Thumb } from "@/components/Thumb";
import { portraitFor } from "@/content/images-i18n";
import { formatLived } from "@/lib/lived";
import { QuestionNote, SaveTopicButton, TopicNotes } from "@/components/Study";

export function generateStaticParams() {
  return locales.flatMap((l) => getTopics(l.code).map((t) => ({ locale: l.code, slug: t.slug })));
}

export default async function TopicPage({ params }: { params: Promise<{ locale: Locale; slug: string }> }) {
  const { locale, slug } = await params;
  const topic = getTopic(locale, slug);
  if (!topic) notFound();
  const t = getT(locale);
  const messages = getMessages(locale);
  const all = getTopics(locale);
  const titles = Object.fromEntries(all.map((x) => [x.slug, x.title]));
  const portrait = portraitFor(slug, locale);

  return (
    <article className="topic">
      <Link href={`/${locale}/civics`} className="back">
        ← {t("nav.civics")}
      </Link>
      {locale !== "en" && topic.locale === "en" && <p className="notice">{t("topic.notTranslated")}</p>}
      {topic.translationStatus === "machine-draft" && (
        <p className="notice">
          {t("topic.machineDraft")} <Link href={`/en/civics/topics/${slug}`}>{t("topic.readEnglish")}</Link>
        </p>
      )}
      {portrait ? (
        <figure className="portrait-figure">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={portrait.src} alt={portrait.alt} />
          <figcaption>
            {portrait.credit}{" "}
            <a href={portrait.commons} target="_blank" rel="noopener noreferrer">
              {portrait.license === "Public domain" ? t("portrait.publicDomain") : portrait.license}
            </a>
          </figcaption>
        </figure>
      ) : null}
      <h1 className="topic-title">
        {!portrait && <Thumb slug={slug} size={44} />}
        <span>{topic.title}</span>
      </h1>
      {topic.lived && <p className="lived">{formatLived(topic.lived, t)}</p>}
      <p className="lede">{topic.summary}</p>
      <SaveTopicButton slug={slug} />

      <Markup source={topic.body} locale={locale} titles={titles} />

      <TopicNotes slug={slug} />

      <section className="covers">
        <h2>{t("topic.covers")}</h2>
        <p className="muted small">{t("quiz.englishNote")}</p>
        {topic.questions.map((id) => {
          const q = questionById.get(id)!;
          return (
            <details key={id} className="qcard" id={`q${id}`}>
              <summary>
                <span className="qnum">Q{id}</span> {q.question}
                {q.star6520 && <span className="badge" title={t("question.star6520Help")}>★ 65/20</span>}
              </summary>
              <QuestionAnswers q={q} messages={messages} />
              <QuestionNote id={id} />
            </details>
          );
        })}
      </section>

      {topic.related.length > 0 && (
        <section>
          <h2>{t("topic.related")}</h2>
          <div className="chips">
            {topic.related.map((r) => (
              <Link key={r} href={`/${locale}/civics/topics/${r}`} className="chip">
                {titles[r] ?? r}
              </Link>
            ))}
          </div>
        </section>
      )}

      <section className="sources">
        <h2>{t("topic.sources")}</h2>
        <ul>
          {topic.sources.map((s) => (
            <li key={s.url}>
              <a href={s.url} target="_blank" rel="noopener noreferrer" className="ext-link">
                {s.title}
              </a>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
