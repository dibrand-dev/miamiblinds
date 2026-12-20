// Verifies every old URL answers 301 with the expected destination, and that
// the 22 public routes answer 200 with the trailing slash.
// Usage: BASE_URL=http://localhost:3000 node scripts/check-redirects.mjs
import { readFileSync } from "node:fs";

const base = (process.env.BASE_URL ?? "http://localhost:3000").replace(/\/$/, "");
const src = readFileSync(new URL("../src/config/redirects.ts", import.meta.url), "utf8");
const entries = [...src.matchAll(/source:\s*"([^"]+)",\s*destination:\s*"([^"]+)"/g)].map((m) => ({
  source: m[1],
  destination: m[2],
}));

let failed = 0;
const fail = (msg) => {
  failed++;
  console.error("FAIL", msg);
};

for (const { source, destination } of entries) {
  // Real old URLs always end with a slash: a single 301 hop to the destination.
  const withSlash = source + "/";
  if (!/\.(xml|html)$/.test(source)) {
    const res = await fetch(base + withSlash, { redirect: "manual" });
    const target = (res.headers.get("location") ?? "").replace(base, "");
    if (res.status !== 301 || target !== destination) {
      fail(`${withSlash} -> ${res.status} ${target} (expected 301 ${destination})`);
    }
  }
  // Without slash Next adds one first (two hops); the final URL must be the destination.
  const followed = await fetch(base + source, { redirect: "follow" });
  const finalPath = new URL(followed.url).pathname;
  if (finalPath !== destination && !(source.endsWith(".xml") || source.endsWith(".html"))) {
    fail(`${source} ends at ${finalPath} (expected ${destination})`);
  }
  if ((source.endsWith(".xml") || source.endsWith(".html")) && finalPath !== "/sitemap.xml") {
    fail(`${source} ends at ${finalPath} (expected /sitemap.xml)`);
  }
}

const paths = [
  "/", "/products/", "/plantation-shutters/", "/roller-shades/", "/motorized-shades/",
  "/zebra-shades/", "/silhouettes/", "/cellular-shades/", "/roman-shades/",
  "/sliding-fabric-panels/", "/vertical-blinds/", "/wood-faux-wood-blinds/",
  "/projects/", "/about/", "/service-areas/", "/service-areas/miami-dade/",
  "/service-areas/broward/", "/service-areas/palm-beach/", "/contact/",
  "/thank-you/", "/privacy-policy/", "/terms-of-use/",
];
for (const p of paths) {
  const res = await fetch(base + p, { redirect: "manual" });
  if (res.status !== 200) fail(`${p} -> ${res.status} (expected 200)`);
}

console.log(failed === 0 ? `OK: ${entries.length} redirects and ${paths.length} pages` : `${failed} failures`);
process.exit(failed === 0 ? 0 : 1);
