"use client";
import { useEffect, useState } from "react";

/** Filters the server-rendered glossary in place (keeps the page fully server-rendered and linkable). */
export function GlossaryFilter({ placeholder }: { placeholder: string }) {
  const [q, setQ] = useState("");
  useEffect(() => {
    const needle = q.trim().toLowerCase();
    document.querySelectorAll<HTMLDetailsElement>("details.term").forEach((el) => {
      const hit = !needle || (el.dataset.search ?? "").includes(needle);
      el.hidden = !hit;
      if (needle && hit) el.open = true;
    });
    document.querySelectorAll<HTMLElement>("[data-glossary-group]").forEach((sec) => {
      sec.hidden = !sec.querySelector("details.term:not([hidden])");
    });
  }, [q]);
  return (
    <div className="search">
      <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={placeholder} aria-label={placeholder} />
    </div>
  );
}
