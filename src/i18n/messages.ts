import en from "./messages/en.json";
import es from "./messages/es.json";
import hi from "./messages/hi.json";
import zhHans from "./messages/zh-Hans.json";
import pl from "./messages/pl.json";
import type { Locale } from "./config";

export type MessageKey = keyof typeof en;
export type Messages = Record<MessageKey, string>;

const all: Record<Locale, Partial<Messages>> = { en, es, hi, "zh-Hans": zhHans, pl };

/** Full message dictionary for a locale; missing keys fall back to English. */
export function getMessages(locale: Locale): Messages {
  return { ...en, ...all[locale] };
}

/** Build a translator from a dictionary (works in server and client components). */
export function makeT(dict: Messages) {
  return (key: MessageKey, vars?: Record<string, string | number>) => {
    let s = dict[key];
    if (vars) for (const [k, v] of Object.entries(vars)) s = s.replaceAll(`{${k}}`, String(v));
    return s;
  };
}

export const getT = (locale: Locale) => makeT(getMessages(locale));
export type T = ReturnType<typeof makeT>;
