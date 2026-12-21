import { en } from "./en";
import { es } from "./es";
import { de } from "./de";
import { ru } from "./ru";
import { pl } from "./pl";
import { uk } from "./uk";
import { messageFormatter, type PluralForms, type ResolvedMessage, type Values } from "./format";
import { languagePath, type Language } from "./language";

export { pluralMessage } from "./format";
export type { PluralForms } from "./format";

export type MessageKey = keyof typeof en;
export type Messages = { [K in MessageKey]: (typeof en)[K] extends string ? string : PluralForms };
// Temporary for Part A. In Part B require Messages for every catalog and remove the English fallback.
export type Translation = Partial<Messages>;
const catalogs: Record<Language, Translation> = { en, es, de, ru, pl, uk };

// Part A may fall back to English. Keep its plural language with the selected message.
export function resolvedMessage(language: Language, key: MessageKey): ResolvedMessage {
  const translated = catalogs[language][key];
  const message = translated ?? en[key];
  return typeof message === "string" ? message : { forms: message, language: translated === undefined ? "en" : language };
}

export function messagesFor(language: Language = "en") {
  const format = messageFormatter(language);
  return (key: MessageKey, values?: Values) => format(resolvedMessage(language, key), values);
}

// A catalog-backed public page is available only when all its own messages have been supplied.
export function hasPageTranslation(language: Language, prefix: string): boolean {
  return Object.keys(en).filter((key) => key.startsWith(prefix)).every((key) => key in catalogs[language]);
}

// Confirmation is a static asset so the token in its address does not reach the Worker.
export function signInConfirmationPath(language: Language): string {
  return hasPageTranslation(language, "confirm") ? languagePath("/signin/confirm", language) : "/signin/confirm";
}
