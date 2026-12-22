// Deploys the built site, then tells search engines (IndexNow: Bing, Yandex and others) which public
// pages are new or changed. Run it through `npm run deploy`. `-- --all` sends every page.
import { spawnSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";

// Public by design: search engines read the same value from public/<key>.txt.
const key = "caee8fb3f05e511745efa474730c4b41";
const dist = "dist/client";
const urls = [...readFileSync(`${dist}/sitemap.xml`, "utf8").matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
const { origin, host } = new URL(urls[0]);

// The words a visitor or a search result shows. Markup and hashed file names change in every build.
const words = (html) =>
  [html.match(/<meta name="description"[^>]*>/)?.[0], html.replace(/<(script|style)[^>]*>.*?<\/\1>/gs, " ").replace(/<[^>]+>/g, " ")]
    .join(" ")
    .replace(/\s+/g, " ");

const built = (url) => {
  const path = new URL(url).pathname.replace(/\/$/, "") || "/index";
  return readFileSync([`${dist}${path}.html`, `${dist}${path}/index.html`].find(existsSync), "utf8");
};

async function isChanged(url) {
  try {
    const response = await fetch(url);
    if (response.status === 404) return true;
    if (!response.ok) throw new Error(`status ${response.status}`);
    return words(await response.text()) !== words(built(url));
  } catch (error) {
    console.warn(`IndexNow: ${url} skipped, could not compare it (${error.message}).`);
    return false;
  }
}

// Compare with the live site before it is replaced, ten pages at a time.
const changed = [];
for (let i = 0; i < urls.length; i += 10) {
  const batch = urls.slice(i, i + 10);
  const flags = process.argv.includes("--all") ? batch.map(() => true) : await Promise.all(batch.map(isChanged));
  changed.push(...batch.filter((_, index) => flags[index]));
}

const deploy = spawnSync("npx", ["wrangler", "deploy"], { stdio: "inherit" });
if (deploy.status !== 0) process.exit(deploy.status ?? 1);

if (changed.length === 0) {
  console.log("IndexNow: no public page changed, nothing sent.");
} else {
  // The new version takes about a minute to reach every Cloudflare location.
  await new Promise((resolve) => setTimeout(resolve, 60_000));
  try {
    const response = await fetch("https://api.indexnow.org/indexnow", {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({ host, key, keyLocation: `${origin}/${key}.txt`, urlList: changed }),
    });
    console.log(`IndexNow: ${changed.length} pages sent, answer ${response.status} (200 and 202 mean accepted).`);
  } catch (error) {
    console.warn(`The site is deployed, but IndexNow was not reached: ${error.message}`);
  }
}
