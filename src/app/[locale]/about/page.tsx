import type { Locale } from "@/i18n/config";
import { getT } from "@/i18n/messages";

const SITE = "https://www.aykrishnan.com";

// The author's own words, kept in English. Translate only with the author's review.
export default async function About({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const t = getT(locale);
  return (
    <div className="prose-civics about">
      <h1>{t("about.title")}</h1>
      {locale !== "en" && <p className="notice">{t("topic.notTranslated")}</p>}
      <div lang="en">
        <p>
          Nini Civics is the brainchild of{" "}
          <a href={SITE} target="_blank" rel="noopener noreferrer">
            Anísh Krishnan
          </a>
          , a volunteer tutor at Instituto del Progreso Latino in Chicago. Known as &ldquo;Nini&rdquo; to his students, he adopts an
          approach that emphasizes the &ldquo;why&rdquo; and the &ldquo;how&rdquo; of American history, politics, and culture. Rather than rote
          memorization, he encourages his students to understand the underlying importance of various concepts, and he designed this
          app to help them do so.
        </p>
        <p>
          Outside of volunteering, Krishnan is a software engineer and solutions architect, and spends his free time practicing combat
          sports, running, and organizing social events in the city.
        </p>
      </div>
      <p>
        <a href={SITE} target="_blank" rel="noopener noreferrer" className="about-link">
          {t("about.website")} ↗
        </a>
      </p>
    </div>
  );
}
