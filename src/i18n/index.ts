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
const catalogs: Record<Language, Messages> = { en, es, de, ru, pl, uk };

export function resolvedMessage(language: Language, key: MessageKey): ResolvedMessage {
  return catalogs[language][key];
}

export function messagesFor(language: Language = "en") {
  const format = messageFormatter(language);
  return (key: MessageKey, values?: Values) => format(resolvedMessage(language, key), values);
}

// Confirmation is a static asset so the token in its address does not reach the Worker.
export function signInConfirmationPath(language: Language): string {
  return languagePath("/signin/confirm", language);
}
