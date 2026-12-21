import { describe, expect, it } from "vitest";
import { messagesFor, pluralMessage } from "../../src/i18n";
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
    expect(pageLanguage("/signin/confirm", "ru")).toBe("ru");
    expect(pageLanguage("/p/example", "ru")).toBe("ru");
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
