// Thumbnails for topic pages. Every image here is human-made and either
// public domain or openly licensed. Record where each one came from and why it
// is free to use, so it can be re-checked.
//
// - Icons: Twemoji 16.0.1 (https://github.com/jdecked/twemoji), drawn by
//   Twitter's designers and contributors. Graphics licensed CC BY 4.0, which
//   requires the credit shown on the civics page (ICON_CREDIT below).
// - Portraits: from Wikimedia Commons. `commons` is the file page, which shows
//   the license reasoning. Prefer paintings and engravings; a photo is used
//   only where no clearly free non-photo portrait exists.

import { existsSync } from "node:fs";
import { join } from "node:path";

export const ICON_CREDIT = {
  text: "Icons: Twemoji by Twitter, Inc. and contributors, CC BY 4.0",
  url: "https://github.com/jdecked/twemoji",
};

export type Portrait = {
  src: string;
  alt: string;
  /** Shown under the picture on the person's page. */
  credit: string;
  /** Why it is free to use. */
  license: "Public domain" | "CC0";
  commons: string;
  /** Where the face is (CSS background-position) and how far to zoom, for the small square thumbnail. */
  focus?: string;
  zoom?: number;
};

const c = (file: string) => `https://commons.wikimedia.org/wiki/File:${file}`;

export const portraits: Record<string, Portrait> = {
  "george-washington": {
    src: "/thumbs/people/george-washington.jpg",
    alt: "Painted portrait of George Washington",
    credit: "Gilbert Stuart, 1803. Clark Art Institute.",
    license: "Public domain",
    commons: c("Gilbert_Stuart_Williamstown_Portrait_of_George_Washington_(cropped).jpg"),
  },
  "benjamin-franklin": {
    src: "/thumbs/people/benjamin-franklin.jpg",
    alt: "Painted portrait of Benjamin Franklin",
    credit: "Joseph-Siffred Duplessis, 1778. The Metropolitan Museum of Art.",
    license: "CC0",
    commons: c("Benjamin_Franklin_(1706%E2%80%931790)_MET_DP312881.jpg"),
  },
  "thomas-jefferson": {
    src: "/thumbs/people/thomas-jefferson.jpg",
    alt: "Painted portrait of Thomas Jefferson",
    credit: "Rembrandt Peale, 1800. White House collection.",
    license: "Public domain",
    commons: c("Official_Presidential_portrait_of_Thomas_Jefferson_(by_Rembrandt_Peale,_1800)(cropped).jpg"),
  },
  "james-madison": {
    src: "/thumbs/people/james-madison.jpg",
    alt: "Painted portrait of James Madison",
    credit: "Gilbert Stuart, about 1821. National Gallery of Art.",
    license: "CC0",
    commons: c("Gilbert_Stuart,_James_Madison,_c._1821,_NGA_56914.jpg"),
  },
  "alexander-hamilton": {
    src: "/thumbs/people/alexander-hamilton.jpg",
    alt: "Painted portrait of Alexander Hamilton",
    credit: "John Trumbull, 1804–1806. The Metropolitan Museum of Art.",
    license: "CC0",
    commons: c("Alexander_Hamilton_MET_DT222199.jpg"),
  },
  "john-jay": {
    src: "/thumbs/people/john-jay.jpg",
    alt: "Painted portrait of John Jay",
    credit: "Gilbert Stuart, 1794. National Gallery of Art.",
    license: "CC0",
    commons: c("Gilbert_Stuart,_John_Jay,_1794,_NGA_75023.jpg"),
  },
  "abraham-lincoln": {
    src: "/thumbs/people/abraham-lincoln.jpg",
    alt: "Painted portrait of Abraham Lincoln, seated, chin resting on his hand",
    credit: "George P. A. Healy, 1869. White House collection.",
    license: "Public domain",
    commons: c("Abraham_Lincoln_by_George_Peter_Alexander_Healy.jpg"),
    focus: "46% 24%",
    zoom: 3,
  },
  "susan-b-anthony": {
    src: "/thumbs/people/susan-b-anthony.jpg",
    alt: "Engraved portrait of Susan B. Anthony",
    credit: "Engraving from History of Woman Suffrage (1881–1887).",
    license: "Public domain",
    commons: c("Susan_B._Anthony.jpg"),
  },
  "elizabeth-cady-stanton": {
    src: "/thumbs/people/elizabeth-cady-stanton.jpg",
    alt: "Engraved portrait of Elizabeth Cady Stanton",
    credit: "Engraving by Henry Bryan Hall Jr., before 1869.",
    license: "Public domain",
    commons: c("Elizabeth_Cady_Stanton_by_HB_Hall.jpg"),
  },
  "sojourner-truth": {
    src: "/thumbs/people/sojourner-truth.jpg",
    alt: "Photograph of Sojourner Truth, seated with knitting",
    credit: "Photograph, 1864. Smithsonian National Museum of African American History and Culture.",
    license: "CC0",
    commons: c("Cabinet_Card_of_Sojourner_Truth_-_Collection_of_the_National_Museum_of_African_American_History_and_Culture.jpg"),
    focus: "42% 27%",
    zoom: 3.5,
  },
  "harriet-tubman": {
    src: "/thumbs/people/harriet-tubman.jpg",
    alt: "Woodcut of Harriet Tubman standing with a rifle, Civil War camp behind her",
    credit: "Woodcut by John G. Darby, from Scenes in the Life of Harriet Tubman (1869).",
    license: "Public domain",
    commons: c("Harriet_Tubman_Civil_War_Woodcut.jpg"),
    focus: "60% 11%",
    zoom: 3.2,
  },
  "franklin-roosevelt": {
    src: "/thumbs/people/franklin-roosevelt.jpg",
    alt: "Photograph of Franklin D. Roosevelt",
    credit: "Photograph, 1933. National Archives.",
    license: "Public domain",
    commons: c("Franklin_D._Roosevelt_-_NARA_-_196713.jpg"),
  },
  "dwight-eisenhower": {
    src: "/thumbs/people/dwight-eisenhower.jpg",
    alt: "Official photograph of Dwight D. Eisenhower",
    credit: "White House photograph, 1959.",
    license: "Public domain",
    commons: c("Dwight_D._Eisenhower,_official_photo_portrait,_May_29,_1959_(cropped).jpg"),
  },
  "martin-luther-king-jr": {
    src: "/thumbs/people/martin-luther-king-jr.jpg",
    alt: "Photograph of Martin Luther King Jr. at a press conference",
    credit: "Marion S. Trikosko, 1964. Library of Congress.",
    license: "Public domain",
    commons: c("Martin_Luther_King_press_conference_01269u_edit.jpg"),
    focus: "62% 26%",
    zoom: 1.6,
  },
};

/**
 * Small square thumbnail for a topic: the person's portrait, or the topic's
 * icon if public/thumbs/icons/<slug>.svg exists. Returns null when there is
 * neither, and the page simply shows no picture. Server-only (reads the disk).
 */
export function thumbFor(slug: string): { kind: "portrait"; p: Portrait } | { kind: "icon"; src: string } | null {
  const p = portraits[slug];
  if (p) return { kind: "portrait", p };
  if (existsSync(join(process.cwd(), "public", "thumbs", "icons", `${slug}.svg`)))
    return { kind: "icon", src: `/thumbs/icons/${slug}.svg` };
  return null;
}
