import { describe, expect, it, vi } from "vitest";
import { messagesFor, pluralMessage, signInConfirmationPath } from "../../src/i18n";
import { browserPayload } from "../../src/i18n/browser-data";
import { apiErrorMessage, browserMessages } from "../../src/i18n/browser";
import { pageLanguage, preferredLanguage } from "../../src/i18n/language";

describe("browser language preferences", () => {
  it.each([
    [null, "en"], ["fr-CA, ja;q=0.8", "en"], ["es-MX, en;q=0.9", "es"],
    ["fr, de-DE;q=0.6, ru;q=0.9", "ru"], ["uk;q=0, pl;q=0.5", "pl"],
    ["PL-pl;q=0.8, de;q=0.8", "pl"], ["es;q=bad, de;q=0.8, uk;q=0.9", "uk"],
    ["de;q=1.1, es;q=0.5", "es"],
  ])("%s selects %s", (header, expected) => {
    expect(preferredLanguage(header)).toBe(expected);
  });

  it("uses the URL on public pages and the header only on the private pages", () => {
    expect(pageLanguage("/", "ru")).toBe("en");
    expect(pageLanguage("/es.html", "ru")).toBe("es");
    expect(pageLanguage("/app/owner", "ru")).toBe("en");
    expect(pageLanguage("/docs/api", "ru")).toBe("en");
    expect(pageLanguage("/signin/confirm", "ru")).toBe("en");
    expect(pageLanguage("/ru/signin/confirm", "en")).toBe("ru");
    expect(pageLanguage("/p/example", "ru")).toBe("ru");
  });

  it("puts a saved choice before the browser on private pages only, and ignores an invalid one", () => {
    expect(pageLanguage("/p/example", "ru", "de")).toBe("de");
    expect(pageLanguage("/p/example", "ru", "xx")).toBe("ru");
    expect(pageLanguage("/about", "ru", "de")).toBe("en");
  });
});

describe("plural messages", () => {
  const forms = { one: "one {count}", few: "few {count}", many: "many {count}", other: "other {count}" };
  it.each([
    ["ru", 1, "one"], ["ru", 2, "few"], ["ru", 5, "many"], ["ru", 1.5, "other"],
    ["uk", 21, "one"], ["uk", 23, "few"], ["uk", 11, "many"], ["uk", 1.5, "other"],
    ["pl", 1, "one"], ["pl", 22, "few"], ["pl", 21, "many"], ["pl", 1.5, "other"],
  ] as const)("%s, %s uses %s", (language, count, form) => {
    expect(pluralMessage(forms, new Intl.PluralRules(language), count)).toBe(forms[form]);
  });

  it("formats an untranslated English plural with English grammar and named values", () => {
    expect(messagesFor("ru")("countDeletedInDays", { count: 21 })).toBe("Deleted in 21 days");
    expect(messagesFor("en")("editorNameMovedToPositionPosition", { name: "{position}.jpg", position: 2 })).toBe("{position}.jpg moved to position 2.");
  });
});


describe("messages embedded for browser scripts", () => {
  it("includes only the sample poll's three client messages", () => {
    expect(browserPayload("en", ["pairDemo"])).toEqual({ messages: { pairDemo: {
      pairDemoPickName: "Pick {name}",
      pairDemoPickNumberOfTotal: "Pick {number} of {total}",
      pairDemoDone: "Done",
    } } });
  });

  it("preserves English plural fallback and specific variants of one API error code", () => {
    const data = browserPayload("ru", ["client", "results"]);
    // The real browser reader consumes the same JSON that BrowserMessages places in the page.
    vi.stubGlobal("document", {
      documentElement: { lang: "ru" },
      querySelectorAll: () => [{ textContent: JSON.stringify(data) }],
    });
    try {
      expect(browserMessages("results")("countDeletedInDays", { count: 21 })).toBe("Deleted in 21 days");
      expect(apiErrorMessage("invalid_kind", "Choose images or videos.")).toBe("Choose images or videos.");
      expect(apiErrorMessage("invalid_kind", "The item type is set when the poll is created.")).toBe("The item type is set when the poll is created.");
      expect(apiErrorMessage("method_not_allowed", "Use GET or POST.", { allowed: ["GET", "POST"] })).toBe("Use GET or POST.");
      expect(() => browserMessages("pairDemo")("pairDemoDone")).toThrow("Missing browser message");
      expect(browserPayload("en", ["client"]).apiErrors).toBeUndefined();
    } finally {
      vi.unstubAllGlobals();
    }
  });
});

it("uses the English confirmation address when the locale has no confirmation translation", () => {
  expect(signInConfirmationPath("en")).toBe("/signin/confirm");
  expect(signInConfirmationPath("es")).toBe("/signin/confirm");
});
