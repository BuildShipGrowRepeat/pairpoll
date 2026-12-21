import { copyFileSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { expect, test } from "@playwright/test";
import { createTestHarness } from "wrangler";
import { createAndOpen, signIn } from "./helpers";

test("translated pages have an address, a sitemap entry and hreflang in both directions", async ({ request }) => {
  const sitemap = await (await request.get("/sitemap.xml")).text();
  for (const path of ["/es/for/thumbnails", "/de/guides/how-many-voters-do-you-need", "/uk/alternatives/pickfu", "/pl/about", "/ru"]) {
    expect((await request.get(path)).status()).toBe(200);
    expect(sitemap).toContain(`https://pairpoll.com${path}<`);
  }
  const spanish = await (await request.get("/es/for/thumbnails")).text();
  expect(spanish).toContain('<html lang="es"');
  expect(spanish).toContain('hreflang="en" href="https://pairpoll.com/for/thumbnails"');
  expect(spanish).toContain('hreflang="x-default" href="https://pairpoll.com/for/thumbnails"');
  const english = await (await request.get("/for/thumbnails", { headers: { "Accept-Language": "es" } })).text();
  expect(english).toContain('<html lang="en"');
  for (const language of ["es", "de", "ru", "pl", "uk"]) {
    expect(english).toContain(`hreflang="${language}" href="https://pairpoll.com/${language}/for/thumbnails"`);
  }
});

test("English-only pages have no translated address or hreflang", async ({ request }) => {
  const sitemap = await (await request.get("/sitemap.xml")).text();
  for (const path of ["/terms", "/privacy", "/docs/api"]) {
    expect((await request.get(`/es${path}`)).status()).toBe(404);
    expect(sitemap).not.toContain(`/es${path}`);
  }
  const html = await (await request.get("/privacy", { headers: { "Accept-Language": "es" } })).text();
  expect(html).toContain('<html lang="en"');
  expect(html).not.toContain('rel="alternate"');
});

test("the confirmation page exists in every language and stays out of search", async ({ request }) => {
  for (const language of ["es", "de", "ru", "pl", "uk"]) {
    const response = await request.get(`/${language}/signin/confirm`);
    expect(response.status()).toBe(200);
    const html = await response.text();
    expect(html).toContain(`<html lang="${language}"`);
    expect(html).toContain('name="robots" content="noindex, nofollow"');
    expect(html).not.toContain('rel="alternate"');
  }
  const negotiated = await request.get("/signin/confirm", { headers: { "Accept-Language": "es" } });
  expect(await negotiated.text()).toContain('<html lang="en"');
});

// `astro dev` ignores public/_headers, so Cloudflare's own asset server applies the real file here.
test("the confirmation page never sends its token on as a Referer", async ({ page }) => {
  const root = mkdtempSync(join(tmpdir(), "pairpoll-headers-"));
  const paths = ["/signin/confirm", ...["es", "de", "ru", "pl", "uk"].map((language) => `/${language}/signin/confirm`)];
  for (const path of [...paths, "/about"]) {
    mkdirSync(join(root, "assets", path, ".."), { recursive: true });
    writeFileSync(join(root, "assets", `${path}.html`), '<!doctype html><link rel="preload" href="/probe.svg" as="image"><img src="/probe.svg">');
  }
  writeFileSync(join(root, "assets", "probe.svg"), '<svg xmlns="http://www.w3.org/2000/svg"/>');
  copyFileSync(new URL("../public/_headers", import.meta.url), join(root, "assets", "_headers"));
  writeFileSync(join(root, "wrangler.json"), JSON.stringify({ name: "headers", compatibility_date: "2026-11-01", assets: { directory: "assets" } }));
  const server = createTestHarness({ workers: [{ configPath: join(root, "wrangler.json") }] });
  try {
    const { url } = await server.listen();
    const referer = async (path: string) => {
      const probe = page.waitForRequest("**/probe.svg");
      await page.goto(new URL(`${path}?token=secret`, url).href);
      return (await (await probe).allHeaders()).referer;
    };
    for (const path of paths) expect(await referer(path), path).toBeUndefined();
    expect(await referer("/about")).toContain("/about?token=secret");
  } finally {
    await server.close();
    rmSync(root, { recursive: true });
  }
});

test("the same voting URL picks each visitor's language and preserves the creator's question", async ({ page, browser }) => {
  await signIn(page);
  const question = "Which design?";
  const { link } = await createAndOpen(page, question, ["image-a.png", "image-b.png"]);
  const spanish = await browser.newContext({ locale: "es-MX" });
  const english = await browser.newContext({ locale: "en-US" });
  try {
    const voter = await spanish.newPage();
    const response = await voter.goto(link);
    expect(response?.headers()["cache-control"]).toBe("no-store");
    await expect(voter.locator("html")).toHaveAttribute("lang", "es");
    await expect(voter.getByRole("heading", { level: 1 })).toHaveText(question);
    await voter.getByLabel("Tu nombre").fill("Ana");
    await voter.getByRole("button", { name: "Entendido, empezar" }).click();
    await expect(voter.locator(".vote-count")).toBeVisible({ timeout: 30_000 });
    const second = await english.newPage();
    await second.goto(link);
    await expect(second.locator("html")).toHaveAttribute("lang", "en");
    await expect(second.getByRole("heading", { level: 1 })).toHaveText(question);
    await expect(second.getByLabel("Your name")).toBeVisible();
  } finally {
    await spanish.close();
    await english.close();
  }
});
