import { expect, test } from "@playwright/test";
import { hasPageTranslation } from "../src/i18n";
import { fixture, signIn } from "./helpers";

const choose = async (page: import("@playwright/test").Page, name: string) => {
  await page.locator(".language-toggle").click();
  await page.locator("#language-menu").getByRole("link", { name }).click();
};
const lang = (page: import("@playwright/test").Page) => page.locator("html");

test("a private page saves ?lang=, removes it from the address and prefers it to the browser", async ({ page, request }) => {
  const response = await request.get("/signin?next=%2Fapp%2Fkeys&lang=uk", { maxRedirects: 0 });
  expect(response.status()).toBe(302);
  expect(response.headers().location).toBe("/signin?next=%2Fapp%2Fkeys");

  await page.goto("/p/nonexistent?lang=pl");
  await expect(page).toHaveURL(/\/p\/nonexistent$/);
  await expect(lang(page)).toHaveAttribute("lang", "pl");
  await page.goto("/signin?lang=xx");
  await expect(lang(page)).toHaveAttribute("lang", "pl");
});

test("changing the language in the editor keeps typed work and uploads", async ({ page }) => {
  test.setTimeout(90_000);
  await signIn(page);
  await page.goto("/app/new");
  await page.locator("#question").fill("Which one?");
  await page.locator("#voter-cap").fill("7");
  await page.locator('label[for="top-5"]').click();
  await choose(page, "Español");
  await expect(lang(page)).toHaveAttribute("lang", "es");
  await expect(page.locator("#question")).toHaveValue("Which one?");
  await expect(page.locator("#voter-cap")).toHaveValue("7");
  await expect(page.locator("#top-5")).toBeChecked();

  // While a file is on its way, the page stays and says why.
  let release!: () => void;
  const held = new Promise<void>((resolve) => (release = resolve));
  await page.route("**/api/v1/polls/*/items", async (route) => {
    await held;
    await route.fallback();
  });
  await page.locator("[data-file-input]").setInputFiles([fixture("image-a.png"), fixture("image-b.png")]);
  await expect(page).toHaveURL(/\/app\/polls\//);
  await choose(page, "Deutsch");
  await expect(page.locator("[data-editor-error]")).toBeVisible();
  await expect(lang(page)).toHaveAttribute("lang", "es");
  release();
  await expect(page.locator("[data-open]")).toBeEnabled({ timeout: 30_000 });
  await expect(page.locator("[data-editor-error]")).toBeHidden();

  // Leave before the autosave of the new question has started.
  await page.locator("#question").fill("Which one now?");
  await choose(page, "Deutsch");
  await expect(lang(page)).toHaveAttribute("lang", "de");
  await expect(page.locator("#question")).toHaveValue("Which one now?");
  await expect(page.locator(".item-row")).toHaveCount(2);
  const id = new URL(page.url()).pathname.split("/").pop();
  await expect.poll(async () => (await (await page.request.get(`/api/v1/polls/${id}`)).json()).question).toBe("Which one now?");
  await expect(page.locator("[data-save-state]")).not.toHaveAttribute("data-tone", "error");
});

test.describe("public pages", () => {
  test.skip(!hasPageTranslation("es", "home") || !hasPageTranslation("es", "about"), "needs the Spanish messages");

  test("the menu opens the same page, or the home page when there is no translation", async ({ page }) => {
    await page.goto("/about");
    await choose(page, "Español");
    await expect(page).toHaveURL(/\/es\/about$/);
    await choose(page, "English");
    await expect(page).toHaveURL(/:\d+\/about$/);
    await page.goto("/docs/api");
    await choose(page, "Español");
    await expect(page).toHaveURL(/\/es$/);
    // From a translated page the language goes along to a private one.
    await page.context().clearCookies();
    await page.goto("/es/about");
    await page.locator(".site-nav a[href^='/signin']").click();
    await expect(page).toHaveURL(/\/signin$/);
    await expect(lang(page)).toHaveAttribute("lang", "es");
  });

  test.describe("in a Spanish browser", () => {
    test.use({ locale: "es-MX" });

    test("the suggestion opens this page in Spanish and is not repeated", async ({ page }) => {
      await page.goto("/privacy");
      await expect(page.locator("[data-suggestion]")).toHaveCount(0);
      await page.goto("/about");
      const line = page.locator("[data-suggestion]");
      await expect(line).toBeVisible();
      await expect(line).toHaveAttribute("lang", "es");
      await line.getByRole("link").click();
      await expect(page).toHaveURL(/\/es\/about$/);
      await expect(line).toBeHidden();
      await page.goto("/");
      await expect(line).toBeHidden();
    });

    test("closing the suggestion keeps it away and saves no language", async ({ page, context }) => {
      await page.goto("/about");
      const line = page.locator("[data-suggestion]");
      await line.getByRole("button").click();
      await expect(line).toBeHidden();
      await page.goto("/");
      await expect(line).toBeHidden();
      expect((await context.cookies()).map((cookie) => cookie.name)).not.toContain("pairpoll-language");
    });
  });
});
