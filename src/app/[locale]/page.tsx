import Link from "next/link";
import type { Locale } from "@/i18n/config";
import { getT } from "@/i18n/messages";

export default async function Home({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const t = getT(locale);
  return (
    <div className="home">
      {/* Each logo's background matches the page background in that color mode. */}
      <picture className="home-logo">
        <source srcSet="/brand/logo-dark.png" media="(prefers-color-scheme: dark)" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/logo-light.png" alt={t("appName")} width={948} height={586} />
      </picture>
      <h1 className="hero">{t("tagline")}</h1>
      <div className="home-grid">
        <Link href={`/${locale}/civics`} className="big-card civics">
          <span className="big-icon" aria-hidden>🏛️</span>
          <span className="big-title">{t("home.civics")}</span>
          <span className="big-desc">{t("home.civicsDesc")}</span>
        </Link>
        <Link href={`/${locale}/interview`} className="big-card interview">
          <span className="big-icon" aria-hidden>📝</span>
          <span className="big-title">{t("home.interview")}</span>
          <span className="big-desc">{t("home.interviewDesc")}</span>
        </Link>
        <Link href={`/${locale}/english`} className="big-card english">
          <span className="big-icon" aria-hidden>✏️</span>
          <span className="big-title">{t("home.english")}</span>
          <span className="big-desc">{t("home.englishDesc")}</span>
        </Link>
      </div>
    </div>
  );
}
