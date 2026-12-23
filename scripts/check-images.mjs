// Checks that every Unsplash test photo in content/site.ts still loads.
// Usage:  npm run check-images
import { readFileSync } from "node:fs";

const src = readFileSync(new URL("../content/site.ts", import.meta.url), "utf8");
const ids = [...new Set([...src.matchAll(/unsplash\("([\w-]+)"/g)].map((m) => m[1]))];
const remote = [...new Set([...src.matchAll(/["'](https:\/\/[^"'\s]+\.(?:jpe?g|png|webp|avif))["']/g)].map((m) => m[1]))];
const urls = [...ids.map((id) => `https://images.unsplash.com/photo-${id}?w=200&q=50`), ...remote];

let broken = 0;
for (const url of urls) {
  try {
    const res = await fetch(url, { method: "GET" });
    const ok = res.ok && (res.headers.get("content-type") ?? "").startsWith("image/");
    if (!ok) broken++;
    console.log(`${ok ? "OK    " : "BROKEN"}  ${res.status}  ${url}`);
  } catch (e) {
    broken++;
    console.log(`ERROR   ${url}  (${e instanceof Error ? e.message : e})`);
  }
}
console.log(`\n${urls.length - broken}/${urls.length} photos load.${broken ? " Replace the BROKEN ones in content/site.ts." : ""}`);
process.exitCode = broken ? 1 : 0;
