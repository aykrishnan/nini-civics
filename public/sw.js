// Nini Civics offline support.
//
// - Pages: network first (readers online always get the latest), falling back
//   to the saved copy when offline.
// - Scripts, styles, images: saved copy first (their file names change when
//   their content does, so a saved copy is never stale).
// - When a page asks (see src/components/OfflineSupport.tsx), save every page
//   of that language plus everything those pages use, listed in
//   /offline-manifest.json. Each deploy has a new version, so the saved copy
//   is refreshed once per deploy and older copies are deleted.

const RUNTIME = "nini-runtime";
const pagesCache = (locale, version) => `nini-pages-${locale}-${version}`;
const DONE = "/__nini-offline-complete__";
const ASSET = /\/(?:_next\/static|thumbs|brand|icons)\/[^"'\s)\\<>]+/g;
const running = new Map();

self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (event) => event.waitUntil(self.clients.claim()));

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname === "/sw.js" || url.pathname === "/offline-manifest.json") return;
  if (req.mode === "navigate") {
    event.respondWith(networkFirst(req, url));
  } else if (/^\/(_next\/static|thumbs|brand|icons)\//.test(url.pathname) || url.pathname === "/favicon.ico" || url.pathname === "/manifest.webmanifest") {
    event.respondWith(cacheFirst(req));
  }
  // Anything else (e.g. Next's page data requests) goes straight to the
  // network. If that fails offline, Next falls back to a full page load,
  // which the navigate branch above serves from the saved copy.
});

async function networkFirst(req, url) {
  try {
    const res = await fetch(req);
    if (res.ok && res.type === "basic") {
      const copy = res.clone();
      caches.open(RUNTIME).then((c) => c.put(url.pathname, copy));
    }
    return res;
  } catch {
    const saved = (await caches.match(url.pathname)) || (await caches.match(url.pathname.replace(/\/$/, "")));
    if (saved) return saved;
    const locale = url.pathname.split("/")[1] || "en";
    const home = await caches.match(`/${locale}`);
    if (home) return home;
    return new Response(
      '<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Offline</title>' +
        '<body style="font-family:system-ui,sans-serif;padding:2rem;max-width:32rem;margin:auto"><h1>You are offline</h1>' +
        "<p>This page has not been saved on this device yet. Connect to the internet and open Nini Civics once to save it.</p></body>",
      { status: 503, headers: { "Content-Type": "text/html; charset=utf-8" } },
    );
  }
}

async function cacheFirst(req) {
  const saved = await caches.match(req, { ignoreSearch: true });
  if (saved) return saved;
  const res = await fetch(req);
  if (res.ok && res.type === "basic") {
    const copy = res.clone();
    caches.open(RUNTIME).then((c) => c.put(req, copy));
  }
  return res;
}

self.addEventListener("message", (event) => {
  const msg = event.data;
  if (msg?.type !== "precache" || typeof msg.locale !== "string") return;
  if (!running.has(msg.locale)) {
    running.set(msg.locale, precache(msg.locale).catch(() => {}).finally(() => running.delete(msg.locale)));
  }
  event.waitUntil(running.get(msg.locale));
});

async function precache(locale) {
  const res = await fetch("/offline-manifest.json", { cache: "no-store" });
  if (!res.ok) return;
  const { version, pages } = await res.json();
  const list = pages[locale];
  if (!Array.isArray(list)) return;
  const name = pagesCache(locale, version);
  const cache = await caches.open(name);
  if (!(await cache.match(DONE))) {
    const assets = new Set();
    await inBatches(list, async (path) => {
      const r = await fetch(path, { cache: "no-cache" });
      if (!r.ok) throw new Error(`${path}: ${r.status}`);
      const html = await r.clone().text();
      for (const m of html.match(ASSET) ?? []) assets.add(m);
      await cache.put(path, r);
    });
    await inBatches([...assets], async (path) => {
      if (await cache.match(path)) return;
      const r = await fetch(path);
      if (r.ok) await cache.put(path, r);
    });
    await cache.put(DONE, new Response(version));
    // Drop this language's older saved copies, and runtime copies that may
    // belong to an older deploy.
    for (const key of await caches.keys()) {
      if ((key.startsWith(`nini-pages-${locale}-`) && key !== name) || key === RUNTIME) await caches.delete(key);
    }
  }
  for (const client of await self.clients.matchAll()) client.postMessage({ type: "offline-ready", locale, version });
}

async function inBatches(items, fn, size = 6) {
  for (let i = 0; i < items.length; i += size) await Promise.all(items.slice(i, i + size).map(fn));
}
