// Checks that every source URL and external link in topics (and the official
// lookup links) still resolves. Needs network, so it is NOT part of the build;
// run it before releasing content:
//
//   pnpm check:links
import { readFileSync, readdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const urls = new Map(); // url -> first file that uses it
const add = (u, where) => { if (!urls.has(u)) urls.set(u, where); };

const topicsDir = join(root, "src/content/topics");
for (const loc of readdirSync(topicsDir))
  for (const f of readdirSync(join(topicsDir, loc))) {
    const raw = readFileSync(join(topicsDir, loc, f), "utf8");
    for (const m of raw.matchAll(/ \| (https:\/\/\S+)/g)) add(m[1], `${loc}/${f}`);
    for (const m of raw.matchAll(/\]\((https?:\/\/[^)]+)\)/g)) add(m[1], `${loc}/${f}`);
  }
for (const file of ["src/content/officials.ts", "src/content/glossary/terms.ts"]) {
  const raw = readFileSync(join(root, file), "utf8");
  for (const m of raw.matchAll(/"(https:\/\/[^"]+)"/g)) add(m[1], file);
}

const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36";
async function check(url) {
  for (const method of ["HEAD", "GET"]) {
    try {
      const res = await fetch(url, { method, redirect: "follow", headers: { "user-agent": UA }, signal: AbortSignal.timeout(20000) });
      if (res.ok) return { ok: true, status: res.status, final: res.url };
      if (method === "GET") return { ok: false, status: res.status, final: res.url };
    } catch (e) {
      if (method === "GET") return { ok: false, status: String(e.cause?.code ?? e.name) };
    }
  }
}

const entries = [...urls];
const results = [];
for (let i = 0; i < entries.length; i += 8) {
  const batch = entries.slice(i, i + 8);
  results.push(...(await Promise.all(batch.map(async ([u, where]) => ({ u, where, ...(await check(u)) })))));
}
// Some sites (congress.gov, loc.gov, si.edu) block scripts with 403; those
// need a manual look in a browser rather than counting as broken.
const errorPage = /not[_-]?found|errorpage|error\.htm|\/404/i;
let bad = 0;
for (const r of results) {
  if (r.ok && r.final && errorPage.test(r.final)) { bad++; console.log(`FAIL redirected to error page  ${r.u}  (${r.where})`); }
  else if (r.status === 403) console.log(`blocked   ${r.u}  (bot-protected; check by hand)`);
  else if (!r.ok) { bad++; console.log(`FAIL ${r.status}  ${r.u}  (${r.where})`); }
  else if (r.final && r.final.replace(/\/$/, "") !== r.u.replace(/\/$/, "")) console.log(`moved     ${r.u} -> ${r.final}`);
}
console.log(`${results.length} links checked, ${bad} failed.`);
process.exit(bad ? 1 : 0);
