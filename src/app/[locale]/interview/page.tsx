import type { Locale } from "@/i18n/config";
import { getT } from "@/i18n/messages";
import { glossary, glossaryGroups, glossaryTranslationStatus } from "@/content/glossary/terms";
import { GlossaryFilter } from "@/components/GlossaryFilter";
import { OpenHash } from "@/components/OpenHash";

export default async function Interview({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const t = getT(locale);
  const groups = Object.keys(glossaryGroups) as (keyof typeof glossaryGroups)[];
  return (
    <div>
      <h1>{t("interview.title")}</h1>
      <p>{t("interview.intro")}</p>
      <p className="notice legal">⚖️ {t("interview.legal")}</p>
      {glossaryTranslationStatus[locale] === "machine-draft" && <p className="notice">{t("topic.machineDraft")}</p>}
      <GlossaryFilter placeholder={t("interview.search")} />
      <OpenHash />
      {groups.map((g) => (
        <section key={g} className="part" data-glossary-group>
          <h2>{glossaryGroups[g][locale] ?? glossaryGroups[g].en}</h2>
          {glossary
            .filter((e) => e.group === g)
            .map((e) => {
              const tx = e.text[locale] ?? e.text.en;
              return (
                <details
                  key={e.id}
                  id={e.id}
                  className="term"
                  data-search={[e.term, ...(e.aliases ?? []), tx.meaning, e.text.en.meaning].join(" ").toLowerCase()}
                >
                  <summary lang="en">{e.term}</summary>
                  <p>{tx.meaning}</p>
                  <p className="example">
                    <strong>{t("interview.example")}:</strong> {tx.example}
                  </p>
                </details>
              );
            })}
        </section>
      ))}
    </div>
  );
}
