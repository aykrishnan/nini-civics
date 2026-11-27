"use client";
import Link from "next/link";
import { useMemo, useState } from "react";

export type SearchItem = {
  kind: "topic" | "question" | "term";
  title: string;
  sub: string;
  href: string;
  /** Strong match fields (title, aliases) score higher than body text. */
  strong: string;
  weak: string;
};

const norm = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[’']/g, "'");

export function Search({
  items,
  placeholder,
  labels,
  noResults,
}: {
  items: SearchItem[];
  placeholder: string;
  labels: Record<SearchItem["kind"], string>;
  noResults: string;
}) {
  const [q, setQ] = useState("");
  const prepared = useMemo(() => items.map((i) => ({ ...i, s: norm(i.strong), w: norm(i.weak) })), [items]);
  const results = useMemo(() => {
    const words = norm(q).split(/\s+/).filter((w) => w.length > 1);
    if (!words.length) return [];
    const phrase = norm(q).trim();
    return prepared
      .map((i) => {
        let score = 0;
        if (i.s.includes(phrase)) score += 20;
        else if (i.w.includes(phrase)) score += 6;
        for (const w of words) {
          if (i.s.includes(w)) score += 4;
          else if (i.w.includes(w)) score += 1;
          else return { i, score: 0 }; // every word must appear somewhere
        }
        if (i.kind === "topic") score += 3;
        return { i, score };
      })
      .filter((r) => r.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 12)
      .map((r) => r.i);
  }, [q, prepared]);

  return (
    <div className="search">
      <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={placeholder} aria-label={placeholder} />
      {q.trim().length > 1 && (
        <ul className="results">
          {results.length === 0 && <li className="muted">{noResults}</li>}
          {results.map((r) => (
            <li key={r.href}>
              <Link href={r.href}>
                <span className={`kind kind-${r.kind}`}>{labels[r.kind]}</span>
                <span className="r-title">{r.title}</span>
                <span className="r-sub">{r.sub}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
