import { locales } from "@/i18n/config";
import { getTopics } from "@/lib/content";

// Built once at deploy time. The service worker (public/sw.js) reads this to
// save every page of the reader's language for offline use. `version` changes
// on every deploy, so returning visitors refresh their saved copy.
export const dynamic = "force-static";

export function GET() {
  const slugs = getTopics("en").map((t) => t.slug);
  const pages = Object.fromEntries(
    locales.map(({ code }) => [
      code,
      [
        `/${code}`,
        `/${code}/civics`,
        `/${code}/civics/quiz`,
        `/${code}/civics/questions`,
        `/${code}/interview`,
        `/${code}/about`,
        `/${code}/notes`,
        `/${code}/english`,
        `/${code}/english/words`,
        `/${code}/english/writing`,
        `/${code}/english/reading`,
        ...slugs.map((s) => `/${code}/civics/topics/${s}`),
      ],
    ]),
  );
  const version = process.env.VERCEL_GIT_COMMIT_SHA ?? `local-${Date.now()}`;
  return Response.json({ version, pages });
}
