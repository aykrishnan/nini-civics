// Translated alt text and captions for the portraits in images.ts.
// Names of artists, books, and museums stay as they are. Missing entries
// fall back to English.

import type { Locale } from "@/i18n/config";
import { portraits, type Portrait } from "./images";

type Text = Pick<Portrait, "alt" | "credit">;

const es: Record<string, Text> = {
  "george-washington": { alt: "Retrato pintado de George Washington", credit: "Gilbert Stuart, 1803. Clark Art Institute." },
  "benjamin-franklin": { alt: "Retrato pintado de Benjamin Franklin", credit: "Joseph-Siffred Duplessis, 1778. The Metropolitan Museum of Art." },
  "thomas-jefferson": { alt: "Retrato pintado de Thomas Jefferson", credit: "Rembrandt Peale, 1800. Colección de la Casa Blanca." },
  "james-madison": { alt: "Retrato pintado de James Madison", credit: "Gilbert Stuart, hacia 1821. National Gallery of Art." },
  "alexander-hamilton": { alt: "Retrato pintado de Alexander Hamilton", credit: "John Trumbull, 1804–1806. The Metropolitan Museum of Art." },
  "john-jay": { alt: "Retrato pintado de John Jay", credit: "Gilbert Stuart, 1794. National Gallery of Art." },
  "abraham-lincoln": {
    alt: "Retrato pintado de Abraham Lincoln, sentado, con la barbilla apoyada en la mano",
    credit: "George P. A. Healy, 1869. Colección de la Casa Blanca.",
  },
  "susan-b-anthony": { alt: "Retrato grabado de Susan B. Anthony", credit: "Grabado de History of Woman Suffrage (1881–1887)." },
  "elizabeth-cady-stanton": { alt: "Retrato grabado de Elizabeth Cady Stanton", credit: "Grabado de Henry Bryan Hall Jr., anterior a 1869." },
  "sojourner-truth": {
    alt: "Fotografía de Sojourner Truth, sentada, tejiendo",
    credit: "Fotografía, 1864. Smithsonian National Museum of African American History and Culture.",
  },
  "harriet-tubman": {
    alt: "Grabado en madera de Harriet Tubman de pie con un rifle, con un campamento de la Guerra Civil detrás",
    credit: "Grabado en madera de John G. Darby, de Scenes in the Life of Harriet Tubman (1869).",
  },
  "franklin-roosevelt": { alt: "Fotografía de Franklin D. Roosevelt", credit: "Fotografía, 1933. National Archives." },
  "dwight-eisenhower": { alt: "Fotografía oficial de Dwight D. Eisenhower", credit: "Fotografía de la Casa Blanca, 1959." },
  "martin-luther-king-jr": {
    alt: "Fotografía de Martin Luther King Jr. en una conferencia de prensa",
    credit: "Marion S. Trikosko, 1964. Library of Congress.",
  },
};

const byLocale: Partial<Record<Locale, Record<string, Text>>> = { es };

/** The portrait for a person's page, with alt text and caption in the reader's language when available. */
export function portraitFor(slug: string, locale: Locale): Portrait | undefined {
  const p = portraits[slug];
  if (!p) return undefined;
  return { ...p, ...byLocale[locale]?.[slug] };
}
