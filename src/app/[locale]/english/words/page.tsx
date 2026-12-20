import Link from "next/link";
import type { Locale } from "@/i18n/config";
import { getMessages, getT, type MessageKey } from "@/i18n/messages";
import { CATEGORIES, entries, vocabSource, wordInfo, type ListName } from "@/lib/english";
import { getTopics } from "@/lib/content";
import { NeedsPracticeBadge, StudyLabelsProvider, WordNote } from "@/components/Study";
import { SpeakButton } from "@/components/English";

const LISTS: ListName[] = ["writing", "reading"];

export default async function WordList({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const t = getT(locale);
  const titles = Object.fromEntries(getTopics(locale).map((x) => [x.slug, x.title]));
  // Client parts of each card need the study and english labels.
  const labels = Object.fromEntries(
    Object.entries(getMessages(locale)).filter(([k]) => k.startsWith("study.") || k.startsWith("english.")),
  );

  return (
    <StudyLabelsProvider labels={labels}>
      <div className="words-page">
        <Link href={`/${locale}/english`} className="back">
          ← {t("nav.english")}
        </Link>
        <h1>🔤 {t("english.words")}</h1>
        <p className="muted">{t("english.listNote", { edition: vocabSource.edition })}</p>
        <nav className="chips jump">
          {LISTS.map((l) => (
            <a key={l} href={`#${l}`} className="chip">
              {t(l === "writing" ? "english.writingWords" : "english.readingWords")}
            </a>
          ))}
          <Link href={`/${locale}/english/writing`} className="chip chip-plain">
            ✍️ {t("english.writing")} →
          </Link>
        </nav>

        {LISTS.map((list) => {
          const all = entries(list);
          return (
            <section key={list} id={list} className="part">
              <h2>
                {t(list === "writing" ? "english.writingWords" : "english.readingWords")}{" "}
                <a href={list === "writing" ? vocabSource.writingUrl : vocabSource.readingUrl} target="_blank" rel="noopener noreferrer" className="ext-link small">
                  USCIS PDF
                </a>
              </h2>
              {CATEGORIES.map((cat) => {
                const items = all.filter((e) => e.category === cat);
                if (!items.length) return null;
                return (
                  <div key={cat}>
                    <h3>{t(`english.cat.${cat}` as MessageKey)}</h3>
                    {items.map((e) => {
                      const info = wordInfo(e.key, locale);
                      const forms = e.text.split("/").filter((f) => !/^\d+$/.test(f));
                      return (
                        <div key={e.id} id={`${list[0]}-${e.id}`} className="word-card">
                          <div className="word-head">
                            <span className="word-text" lang="en">
                              {e.text}
                            </span>
                            {forms.map((f) => (
                              <SpeakButton key={f} text={f} />
                            ))}
                            <NeedsPracticeBadge formKeys={forms.map((f) => f.toLowerCase())} />
                          </div>
                          <p className="word-meaning">{info.meaning}</p>
                          {info.tip && <p className="word-tip">💡 {info.tip}</p>}
                          {info.topic && titles[info.topic] && (
                            <Link href={`/${locale}/civics/topics/${info.topic}`} className="small">
                              {titles[info.topic]} →
                            </Link>
                          )}
                          <WordNote wordKey={e.key} word={e.text} />
                        </div>
                      );
                    })}
                  </div>
                );
              })}
            </section>
          );
        })}
      </div>
    </StudyLabelsProvider>
  );
}
