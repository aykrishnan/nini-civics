import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import "../globals.css";
import { isLocale, localeInfo, locales } from "@/i18n/config";
import { getMessages, getT } from "@/i18n/messages";
import { LanguagePicker } from "@/components/LanguagePicker";
import { OfflineSupport } from "@/components/OfflineSupport";
import { StudyLabelsProvider } from "@/components/Study";

export function generateStaticParams() {
  return locales.map((l) => ({ locale: l.code }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = getT(isLocale(locale) ? locale : "en");
  return { ...metadata, title: t("meta.title"), description: t("meta.description") };
}

const metadata: Metadata = {
  manifest: "/manifest.webmanifest",
  // Generated from public/brand/logo-white.png on the header navy.
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "16x16 32x32 48x48" },
      { url: "/icons/icon-32.png", type: "image/png", sizes: "32x32" },
      { url: "/icons/icon-192.png", type: "image/png", sizes: "192x192" },
    ],
    apple: { url: "/icons/apple-touch-icon.png", sizes: "180x180" },
  },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#1f3a68" };

export default async function LocaleLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getT(locale);
  const studyLabels = Object.fromEntries(Object.entries(getMessages(locale)).filter(([k]) => k.startsWith("study.")));
  return (
    <html lang={locale} dir={localeInfo(locale).dir}>
      <body>
        <header className="site-header">
          <nav className="wrap nav">
            <Link href={`/${locale}`} className="brand">
              {t("nav.home")}
            </Link>
            <div className="nav-links">
              <Link href={`/${locale}/civics`}>{t("nav.civics")}</Link>
              <Link href={`/${locale}/interview`}>{t("nav.interview")}</Link>
              <Link href={`/${locale}/english`}>{t("nav.english")}</Link>
              <Link href={`/${locale}/notes`}>{t("study.myNotes")}</Link>
              <LanguagePicker current={locale} label={t("nav.language")} />
            </div>
          </nav>
        </header>
        <main className="wrap main">
          <StudyLabelsProvider labels={studyLabels}>{children}</StudyLabelsProvider>
        </main>
        <footer className="wrap footer">
          <p>{t("home.disclaimer")}</p>
          <p>
            <Link href={`/${locale}/about`}>{t("nav.about")}</Link>
          </p>
          <OfflineSupport locale={locale} readyText={t("offline.ready")} />
        </footer>
      </body>
    </html>
  );
}
