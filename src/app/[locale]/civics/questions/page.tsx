import Link from "next/link";
import type { Locale } from "@/i18n/config";
import { getMessages, getT, type MessageKey } from "@/i18n/messages";
import { getTopics, questions, topicsForQuestion, type Part } from "@/lib/content";
import { QuestionAnswers } from "@/components/QuestionAnswers";
import questionBank from "@/content/questions/en.json";
import { OpenHash } from "@/components/OpenHash";
import { QuestionNote } from "@/components/Study";

const PARTS: Part[] = ["government", "history", "symbols"];

export default async function AllQuestions({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const t = getT(locale);
  const messages = getMessages(locale);
  const titles = Object.fromEntries(getTopics(locale).map((x) => [x.slug, x.title]));
  const explains = topicsForQuestion();

  return (
    <div>
      <Link href={`/${locale}/civics`} className="back">
        ← {t("nav.civics")}
      </Link>
      <OpenHash />
      <h1>{t("civics.allQuestions")}</h1>
      <p className="muted small">
        {t("quiz.englishNote")}{" "}
        <a href={questionBank.sourceUrl} target="_blank" rel="noopener noreferrer" className="ext-link">
          {questionBank.source}
        </a>
      </p>
      {PARTS.map((part) => {
        const qs = questions.filter((q) => q.part === part);
        const sections = [...new Set(qs.map((q) => q.section))];
        return (
          <section key={part} className="part">
            <h2>{t(`part.${part}`)}</h2>
            {sections.map((s) => (
              <div key={s}>
                <h3>{t(`section.${s}` as MessageKey) ?? s}</h3>
                {qs
                  .filter((q) => q.section === s)
                  .map((q) => (
                    <details key={q.id} id={`q${q.id}`} className="qcard">
                      <summary>
                        <span className="qnum">Q{q.id}</span> {q.question}
                        {q.star6520 && <span className="badge" title={t("question.star6520Help")}>★ 65/20</span>}
                      </summary>
                      <QuestionAnswers q={q} messages={messages} />
                      <QuestionNote id={q.id} />
                      {explains.get(q.id)?.map((slug) => (
                        <Link key={slug} href={`/${locale}/civics/topics/${slug}`} className="why-link">
                          💡 {t("question.learnWhy")}: {titles[slug]}
                        </Link>
                      ))}
                    </details>
                  ))}
              </div>
            ))}
          </section>
        );
      })}
    </div>
  );
}
