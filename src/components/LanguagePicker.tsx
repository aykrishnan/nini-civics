"use client";
import { usePathname, useRouter } from "next/navigation";
import { locales, type Locale } from "@/i18n/config";

export function LanguagePicker({ current, label }: { current: Locale; label: string }) {
  const router = useRouter();
  const pathname = usePathname();
  return (
    <label className="lang">
      <span className="sr-only">{label}</span>
      <span aria-hidden>🌐</span>
      <select
        value={current}
        onChange={(e) => {
          const rest = pathname.split("/").slice(2).join("/");
          router.push(`/${e.target.value}${rest ? "/" + rest : ""}${window.location.hash}`);
        }}
      >
        {locales.map((l) => (
          <option key={l.code} value={l.code}>
            {l.name}
          </option>
        ))}
      </select>
    </label>
  );
}
