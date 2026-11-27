// Adding a language:
//   1. Add it here (code, native name, text direction).
//   2. Add src/i18n/messages/<code>.json (copy en.json; missing keys fall back to English).
//   3. Optionally add translated topics in src/content/topics/<code>/ and a
//      glossary column in src/content/glossary/terms.ts. Untranslated content
//      falls back to English with a visible notice, so a half-translated
//      locale is safe to ship.
export const locales = [
  { code: "en", name: "English", dir: "ltr" },
  { code: "es", name: "Español", dir: "ltr" },
  { code: "hi", name: "हिन्दी", dir: "ltr" },
  { code: "zh-Hans", name: "简体中文", dir: "ltr" },
  { code: "pl", name: "Polski", dir: "ltr" },
  // Planned: Tagalog (tl), Vietnamese (vi), Arabic (ar, dir "rtl"), Korean (ko), Russian (ru).
  // The CSS uses logical properties (margin-inline-start, etc.), so "rtl" mirrors the layout.
] as const;

export type Locale = (typeof locales)[number]["code"];
export const defaultLocale: Locale = "en";

export function isLocale(x: string): x is Locale {
  return locales.some((l) => l.code === x);
}

export function localeInfo(code: Locale) {
  return locales.find((l) => l.code === code)!;
}
