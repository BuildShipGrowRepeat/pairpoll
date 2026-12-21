import type { Language } from "./language";

export type PluralForms = Record<"one" | "few" | "many" | "other", string>;
export type ResolvedMessage = string | { forms: PluralForms; language: Language };
export type Values = Record<string, string | number>;

export function pluralMessage(forms: PluralForms, rules: Intl.PluralRules, count: number): string {
  return forms[rules.select(count) as keyof PluralForms] ?? forms.other;
}

// The page language formats numbers. Plurals use the language of the actual message.
export function messageFormatter(language: Language) {
  const number = new Intl.NumberFormat(language, { useGrouping: language !== "en" });
  const plurals = new Intl.PluralRules(language);
  const englishPlurals = new Intl.PluralRules("en");
  return (message: ResolvedMessage, values: Values = {}): string => {
    const template = typeof message === "string" ? message : pluralMessage(
      message.forms, message.language === "en" ? englishPlurals : plurals, Number(values.count),
    );
    return template.replace(/\{(\w+)\}/g, (placeholder, name: string) => {
      const value = values[name];
      return value === undefined ? placeholder : typeof value === "number" ? number.format(value) : value;
    });
  };
}
