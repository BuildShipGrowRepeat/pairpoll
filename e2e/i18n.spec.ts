import { expect, test } from "@playwright/test";
import { createAndOpen, signIn } from "./helpers";

test("untranslated content has no localized address or search entry", async ({ request }) => {
  const path = "/es/for/thumbnails";
  expect((await request.get(path)).status()).toBe(404);
  const sitemap = await (await request.get("/sitemap.xml")).text();
  expect(sitemap).not.toContain(path);
  const english = await (await request.get("/for/thumbnails", { headers: { "Accept-Language": "es" } })).text();
  expect(english).toContain('<html lang="en"');
  expect(english).not.toContain('hreflang="es"');
});

test("confirmation keeps its static English address when no localized page exists", async ({ request }) => {
  const response = await request.get("/signin/confirm", { headers: { "Accept-Language": "es" } });
  expect(response.status()).toBe(200);
  const html = await response.text();
  expect(html).toContain('<html lang="en"');
  expect(html).toContain('name="robots" content="noindex, nofollow"');
  expect(html).not.toContain('hreflang=');
  expect((await request.get("/es/signin/confirm")).status()).toBe(404);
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
    await voter.getByLabel("Your name").fill("Ana");
    await voter.getByRole("button", { name: "All clear, start" }).click();
    await expect(voter.locator(".vote-count")).toBeVisible({ timeout: 30_000 });
    const second = await english.newPage();
    await second.goto(link);
    await expect(second.locator("html")).toHaveAttribute("lang", "en");
    await expect(second.getByRole("heading", { level: 1 })).toHaveText(question);
  } finally {
    await spanish.close();
    await english.close();
  }
});
