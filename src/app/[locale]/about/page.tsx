import type { Locale } from "@/i18n/config";
import { getT } from "@/i18n/messages";

const SITE = "https://www.aykrishnan.com";

const Name = () => (
  <a href={SITE} target="_blank" rel="noopener noreferrer">
    Anísh Krishnan
  </a>
);

// The author's own words. A translation is added here only as a reviewed or
// clearly marked draft; other languages show the English original.
const bios: Partial<Record<Locale, { draft: boolean; body: React.ReactNode }>> = {
  en: {
    draft: false,
    body: (
      <>
        <p>
          Nini Civics is the brainchild of <Name />, a volunteer tutor at Instituto del Progreso Latino in Chicago. Known as
          &ldquo;Nini&rdquo; to his students, he adopts an approach that emphasizes the &ldquo;why&rdquo; and the &ldquo;how&rdquo; of
          American history, politics, and culture. Rather than rote memorization, he encourages his students to understand the
          underlying importance of various concepts, and he designed this app to help them do so.
        </p>
        <p>
          Outside of volunteering, Krishnan is a software engineer and solutions architect, and spends his free time practicing combat
          sports, running, and organizing social events in the city.
        </p>
      </>
    ),
  },
  es: {
    draft: true,
    body: (
      <>
        <p>
          Nini Civics es una idea de <Name />, tutor voluntario en el Instituto del Progreso Latino de Chicago. Conocido como
          &ldquo;Nini&rdquo; por sus estudiantes, sigue un enfoque que pone el énfasis en el &ldquo;porqué&rdquo; y el &ldquo;cómo&rdquo;
          de la historia, la política y la cultura de Estados Unidos. En lugar de la memorización mecánica, anima a sus estudiantes a
          entender la importancia de fondo de cada concepto, y diseñó esta aplicación para ayudarlos a lograrlo.
        </p>
        <p>
          Además de su labor como voluntario, Krishnan es ingeniero de software y arquitecto de soluciones, y en su tiempo libre practica
          deportes de combate, sale a correr y organiza eventos sociales en la ciudad.
        </p>
      </>
    ),
  },
};

export default async function About({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const t = getT(locale);
  const bio = bios[locale];
  return (
    <div className="prose-civics about">
      <h1>{t("about.title")}</h1>
      {!bio && <p className="notice">{t("topic.notTranslated")}</p>}
      {bio?.draft && <p className="notice">{t("topic.machineDraft")}</p>}
      <div lang={bio ? locale : "en"}>{(bio ?? bios.en!).body}</div>
      <p>
        <a href={SITE} target="_blank" rel="noopener noreferrer" className="about-link">
          {t("about.website")} ↗
        </a>
      </p>
    </div>
  );
}
