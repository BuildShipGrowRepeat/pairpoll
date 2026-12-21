import { expect, test } from "@playwright/test";
import { createAndOpen, fixture, signIn, startVoting } from "./helpers";

const choose = async (page: import("@playwright/test").Page, name: string) => {
  await page.locator(".language-toggle").click();
  await page.locator("#language-menu").getByRole("link", { name }).click();
};
const lang = (page: import("@playwright/test").Page) => page.locator("html");

test("a private page saves ?lang=, removes it from the address and prefers it to the browser", async ({ page, request }) => {
  const response = await request.get("/signin?next=%2Fapp%2Fkeys&lang=uk", { maxRedirects: 0 });
  expect(response.status()).toBe(302);
  expect(response.headers().location).toBe("/signin?next=%2Fapp%2Fkeys");
  expect((await request.post("/signin?lang=uk", { maxRedirects: 0 })).status()).not.toBe(302);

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
  // A refused switch does not change the saved language either.
  expect((await page.context().cookies()).find((cookie) => cookie.name === "pairpoll-language")?.value).toBe("es");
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

test("changing the language saves only this tab's edits, and stays when they cannot be saved", async ({ page }) => {
  test.setTimeout(90_000);
  await signIn(page);
  await page.goto("/app/new");
  await page.locator("#question").fill("First question");
  await page.locator("[data-file-input]").setInputFiles([fixture("image-a.png")]);
  await expect(page).toHaveURL(/\/app\/polls\//);
  await expect(page.locator("[data-save-state]")).toHaveText("Saved");
  const api = page.url().replace("/app/polls/", "/api/v1/polls/");
  const saved = async () => (await page.request.get(api)).json();

  const other = await page.context().newPage();
  await other.goto(page.url());
  await other.locator("#question").fill("Newer question");
  await other.locator('label[for="top-5"]').click();
  await expect.poll(saved).toMatchObject({ question: "Newer question", topSize: 5 });

  // The first tab still shows the old question. It sends its own edit and nothing else.
  const failSaves = (route: import("@playwright/test").Route) =>
    route.request().method() === "PATCH"
      ? route.fulfill({ status: 503, json: { error: { code: "unavailable", message: "Try again." } } })
      : route.fallback();
  await page.route("**/api/v1/polls/*", failSaves);
  await page.locator("#voter-cap").fill("7");
  await choose(page, "Español");
  await expect(page.locator("[data-save-state]")).toHaveAttribute("data-tone", "error");
  await expect(lang(page)).toHaveAttribute("lang", "en");
  await page.unroute("**/api/v1/polls/*", failSaves);
  await choose(page, "Español");
  await expect(lang(page)).toHaveAttribute("lang", "es");
  await expect(page.locator("#question")).toHaveValue("Newer question");
  await expect(page.locator("#top-5")).toBeChecked();
  expect(await saved()).toMatchObject({ question: "Newer question", topSize: 5, voterCap: 7 });
});

test("changing the language keeps edits made while the draft is created or a save is slow", async ({ page }) => {
  test.setTimeout(90_000);
  // Holds the next matching request until released, then lets it reach the server.
  const hold = async (method: string, url: string) => {
    let release!: () => void;
    const held = new Promise<void>((resolve) => (release = resolve));
    await page.route(url, async (route) => {
      if (route.request().method() === method) await held;
      await route.fallback();
    });
    return release;
  };
  await signIn(page);
  await page.goto("/app/new");
  await page.locator("#question").fill("Initial");
  const create = await hold("POST", "**/api/v1/polls");
  await page.locator("[data-file-input]").setInputFiles([fixture("image-a.png")]);
  await page.locator("#question").fill("Changed");
  await page.locator('label[for="top-5"]').click();
  await page.locator("#voter-cap").fill("7");
  create();
  await expect(page.locator('[data-action="remove"][aria-label^="Remove"]')).toHaveCount(1);
  const shows = async (language: string, question: string, cap: string) => {
    await expect(lang(page)).toHaveAttribute("lang", language);
    await expect(page.locator("#question")).toHaveValue(question);
    await expect(page.locator("#top-5")).toBeChecked();
    await expect(page.locator("#voter-cap")).toHaveValue(cap);
  };
  await choose(page, "Español");
  await shows("es", "Changed", "7");

  // Reverted while the save of the first change is on its way, then edited again after the click.
  const patch = await hold("PATCH", "**/api/v1/polls/*");
  const sent = page.waitForRequest((request) => request.method() === "PATCH");
  await page.locator("#voter-cap").fill("9");
  await page.locator("#question").fill("Changed twice");
  await page.locator("#voter-cap").focus();
  await sent;
  await page.locator("#voter-cap").fill("7");
  await page.locator("#question").fill("Changed");
  await choose(page, "Deutsch");
  await page.locator("#question").fill("After click");
  patch();
  await shows("de", "After click", "7");
});

test("an unsaved new poll is never shown to another creator or kept by a new-tab click", async ({ page }) => {
  test.setTimeout(60_000);
  await signIn(page);
  await page.goto("/app/new");
  await page.locator("#question").fill("Private question");
  await page.locator(".language-toggle").click();
  const opened = page.context().waitForEvent("page");
  await page.locator("#language-menu").getByRole("link", { name: "English" }).click({ modifiers: ["ControlOrMeta"] });
  await (await opened).close();
  await page.goto("/app/new");
  await expect(page.locator("#question")).toHaveValue("");

  // The session ends, so the switch lands on the sign-in page, where someone else signs in.
  await page.locator("#question").fill("Private question");
  await page.context().clearCookies();
  await choose(page, "English");
  await expect(page).toHaveURL(/\/signin/);
  await signIn(page);
  await page.goto("/app/new");
  await expect(page.locator("#question")).toHaveValue("");
});

test("the language menu neither casts a vote nor interrupts one", async ({ page, browser }) => {
  test.setTimeout(90_000);
  await signIn(page);
  const { link } = await createAndOpen(page, "Which one?", ["image-a.png", "image-b.png", "image-c.png"]);
  const voter = await startVoting(browser, link, "Ana");
  try {
    const votes: string[] = [];
    voter.on("request", (request) => {
      if (request.url().endsWith("/events")) votes.push(request.url());
    });
    await voter.locator(".language-toggle").click();
    await voter.keyboard.press("ArrowRight");
    await voter.keyboard.press("Tab");
    await voter.keyboard.press("ArrowRight");
    await expect(voter.locator(".is-picked")).toHaveCount(0);
    expect(votes).toHaveLength(0);
    await voter.keyboard.press("Escape");

    // A pick still on its way: the switch waits for it.
    let release!: () => void;
    const held = new Promise<void>((resolve) => (release = resolve));
    await voter.route("**/events", async (route) => {
      await held;
      await route.fallback();
    });
    await voter.locator(".duel-hit").first().click();
    await choose(voter, "Español");
    await expect(voter.locator(".is-picked")).toHaveCount(1);
    await expect(lang(voter)).toHaveAttribute("lang", "en");
    release();
    await expect(lang(voter)).toHaveAttribute("lang", "es");
    await expect(voter.locator(".peg.is-done")).toHaveCount(1);
  } finally {
    await voter.context().close();
  }
});

test.describe("public pages", () => {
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

    test("the suggestion opens this page in Spanish and is not repeated", async ({ page, context, baseURL }) => {
      // An invalid saved value is no choice.
      await context.addCookies([{ name: "pairpoll-language", value: "xx", url: baseURL! }]);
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
