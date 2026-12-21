import { en } from "./en";
import { es } from "./es";
import { de } from "./de";
import { ru } from "./ru";
import { pl } from "./pl";
import { uk } from "./uk";
import type { Language } from "./language";

export type MessageKey = keyof typeof en;
export type PluralForms = Record<"one" | "few" | "many" | "other", string>;
export type Messages = { [K in MessageKey]: (typeof en)[K] extends string ? string : PluralForms };
// Temporary for Part A. In Part B require Messages for every catalog and remove the English fallback.
export type Translation = Partial<Messages>;
const catalogs: Record<Language, Translation> = { en, es, de, ru, pl, uk };

type Values = Record<string, string | number>;

export function pluralMessage(forms: PluralForms, rules: Intl.PluralRules, count: number): string {
  return forms[rules.select(count) as keyof PluralForms] ?? forms.other;
}
export function messagesFor(language: Language = "en") {
  const number = new Intl.NumberFormat(language, { useGrouping: language !== "en" });
  const plurals = new Intl.PluralRules(language);
  const englishPlurals = new Intl.PluralRules("en");
  return (key: MessageKey, values: Values = {}): string => {
    const translated = catalogs[language][key];
    const message = translated ?? en[key];
    const rules = translated === undefined ? englishPlurals : plurals;
    const template = typeof message === "string" ? message : pluralMessage(message, rules, Number(values.count));
    return template.replace(/\{(\w+)\}/g, (placeholder, name: string) => {
      const value = values[name];
      return value === undefined ? placeholder : typeof value === "number" ? number.format(value) : value;
    });
  };
}

// A catalog-backed public page is available only when all its own messages have been supplied.
export function hasPageTranslation(language: Language, prefix: string): boolean {
  return Object.keys(en).filter((key) => key.startsWith(prefix)).every((key) => key in catalogs[language]);
}
