import { thumbFor } from "@/content/images";

/** Square thumbnail for a topic card: a framed portrait for people, a cartoon icon otherwise, or nothing if neither exists. */
export function Thumb({ slug, size = 56 }: { slug: string; size?: number }) {
  const t = thumbFor(slug);
  if (!t) return null;
  if (t.kind === "icon")
    return (
      <span className="thumb icon" style={{ width: size, height: size }} aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={t.src} alt="" width={size * 0.62} height={size * 0.62} loading="lazy" />
      </span>
    );
  const { p } = t;
  return (
    <span
      className="thumb portrait"
      role="img"
      aria-label={p.alt}
      style={{
        width: size,
        height: size,
        backgroundImage: `url(${p.src})`,
        backgroundPosition: p.focus ?? "50% 22%",
        backgroundSize: `${(p.zoom ?? 1.25) * 100}% auto`,
      }}
    />
  );
}
