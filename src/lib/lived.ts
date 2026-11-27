import type { T } from "@/i18n/messages";

/**
 * Show a person's years in the reader's language. The English source may say
 * "about 1822–1913" or use a decade such as "1760s" when the exact year is
 * unknown (see scripts/check-content.mjs).
 */
export function formatLived(lived: string, t: T): string {
  return lived
    .replace(/about (\d{3}0s|\d{4})/g, (_, y) => t("lived.about", { y }))
    .replace(/(\d{3}0)s/g, (_, y) => t("lived.decade", { y }));
}
