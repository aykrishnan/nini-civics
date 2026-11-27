import Link from "next/link";
import type { ReactNode } from "react";
import { Diagram } from "@/components/diagrams";
import type { Locale } from "@/i18n/config";

// A deliberately small markup language for topic pages, so translators only
// need to learn a handful of rules and we never render raw HTML:
//
//   ## Heading
//   - bullet
//   > Key idea callout
//   {{diagram:name}}          (on its own line)
//   **bold**   *italic*
//   [[topic-slug]]  or  [[topic-slug|link text]]   -> internal topic link
//   [text](https://...)                             -> external link
//   (Q28) or (Q50, Q52)                             -> links to official questions

type Ctx = { locale: Locale; titles: Record<string, string> };

function inline(text: string, ctx: Ctx, keyBase: string): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /\*\*(.+?)\*\*|\*(.+?)\*|\[\[([a-z0-9-]+)(?:\|(.+?))?\]\]|\[(.+?)\]\((https?:\/\/[^)]+)\)|\((Q\d{1,3}(?:,\s*Q\d{1,3})*)\)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const k = `${keyBase}-${i++}`;
    if (m[1]) out.push(<strong key={k}>{inline(m[1], ctx, k)}</strong>);
    else if (m[2]) out.push(<em key={k}>{m[2]}</em>);
    else if (m[3])
      out.push(
        <Link key={k} href={`/${ctx.locale}/civics/topics/${m[3]}`} className="topic-link">
          {m[4] ?? ctx.titles[m[3]] ?? m[3]}
        </Link>,
      );
    else if (m[5])
      out.push(
        <a key={k} href={m[6]} target="_blank" rel="noopener noreferrer" className="ext-link">
          {m[5]}
        </a>,
      );
    else if (m[7])
      m[7].split(/,\s*/).forEach((ref, j) => {
        const n = ref.slice(1);
        if (j) out.push(" ");
        out.push(
          <Link key={`${k}-${j}`} href={`/${ctx.locale}/civics/questions#q${n}`} className="q-chip">
            Q{n}
          </Link>,
        );
      });
    last = re.lastIndex;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

export function Markup({ source, locale, titles }: { source: string; locale: Locale; titles: Record<string, string> }) {
  const ctx = { locale, titles };
  const blocks = source.split(/\r?\n\s*\r?\n/);
  return (
    <div className="prose-civics">
      {blocks.map((block, bi) => {
        const b = block.trim();
        const k = `b${bi}`;
        const diagram = b.match(/^\{\{diagram:([a-z0-9-]+)\}\}$/);
        if (diagram) return <Diagram key={k} name={diagram[1]} locale={locale} />;
        if (b.startsWith("## ")) return <h2 key={k}>{inline(b.slice(3), ctx, k)}</h2>;
        if (b.startsWith("> "))
          return (
            <aside key={k} className="callout">
              {inline(b.replace(/^>\s?/gm, ""), ctx, k)}
            </aside>
          );
        if (/^- /.test(b))
          return (
            <ul key={k}>
              {b.split(/\r?\n(?=- )/).map((li, j) => (
                <li key={j}>{inline(li.replace(/^- /, "").replace(/\r?\n\s*/g, " "), ctx, `${k}-${j}`)}</li>
              ))}
            </ul>
          );
        return <p key={k}>{inline(b.replace(/\r?\n/g, " "), ctx, k)}</p>;
      })}
    </div>
  );
}

/** Plain text of a topic body, for the search index. */
export function plainText(source: string) {
  return source
    .replace(/\{\{diagram:[^}]+\}\}/g, "")
    .replace(/\[\[[a-z0-9-]+\|(.+?)\]\]/g, "$1")
    .replace(/\[\[([a-z0-9-]+)\]\]/g, "$1")
    .replace(/\[(.+?)\]\([^)]+\)/g, "$1")
    .replace(/[#*>]/g, "")
    .replace(/\s+/g, " ");
}
