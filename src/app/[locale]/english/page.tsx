import Link from "next/link";
import type { Locale } from "@/i18n/config";
import { getT } from "@/i18n/messages";
import { vocabSource } from "@/lib/english";

// Rules summarized from the USCIS Policy Manual, Vol. 12, Part E, Ch. 2
// (current as of December 18, 2026), the "Naturalization Interview and Test"
// page, and the "Exceptions and Accommodations" page. Checked 2026-12-20.
const SOURCES = [
  { key: "english.policyLink", url: "https://www.uscis.gov/policy-manual/volume-12-part-e-chapter-2" },
  { key: "english.testLink", url: "https://www.uscis.gov/citizenship/learn-about-citizenship/the-naturalization-interview-and-test" },
  { key: "english.exemptLink", url: "https://www.uscis.gov/citizenship/exceptions-and-accommodations" },
  { key: "english.readingList", url: vocabSource.readingUrl },
  { key: "english.writingList", url: vocabSource.writingUrl },
] as const;
const RULES_CHECKED = "2026-12-20";

export default async function EnglishHome({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const t = getT(locale);
  return (
    <div className="prose-civics english">
      <h1>✏️ {t("english.title")}</h1>
      <p className="lede">{t("english.intro")}</p>

      <div className="action-row">
        <Link href={`/${locale}/english/writing`} className="action primary">
          <strong>✍️ {t("english.writing")}</strong>
          <span>{t("english.writingDesc")}</span>
        </Link>
        <Link href={`/${locale}/english/reading`} className="action">
          <strong>📖 {t("english.reading")}</strong>
          <span>{t("english.readingDesc")}</span>
        </Link>
        <Link href={`/${locale}/english/words`} className="action">
          <strong>🔤 {t("english.words")}</strong>
          <span>{t("english.wordsDesc")}</span>
        </Link>
      </div>

      <h2>{t("english.howItWorks")}</h2>
      <ul>
        <li>{t("english.readingRule")}</li>
        <li>{t("english.writingRule")}</li>
      </ul>
      <div className="rules">
        <div>
          <h3>✅ {t("english.acceptedTitle")}</h3>
          <ul>
            <li>{t("english.accepted1")}</li>
            <li>{t("english.accepted2")}</li>
            <li>{t("english.accepted3")}</li>
          </ul>
        </div>
        <div>
          <h3>❌ {t("english.failTitle")}</h3>
          <ul>
            <li>{t("english.fail1")}</li>
            <li>{t("english.fail2")}</li>
            <li>{t("english.fail3")}</li>
            <li>{t("english.fail4")}</li>
          </ul>
        </div>
      </div>
      <p>{t("english.vocabNote")}</p>
      <p>{t("english.retest")}</p>
      <p className="notice legal">{t("english.exempt")}</p>

      <section className="sources">
        <h2>{t("topic.sources")}</h2>
        <ul>
          {SOURCES.map((s) => (
            <li key={s.url}>
              <a href={s.url} target="_blank" rel="noopener noreferrer" className="ext-link">
                {t(s.key)}
              </a>
            </li>
          ))}
        </ul>
        <p className="muted small">{t("english.checked", { date: RULES_CHECKED, edition: vocabSource.edition })}</p>
      </section>
    </div>
  );
}
