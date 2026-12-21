import { messagesFor } from "./index";
import { isLanguage } from "./language";

// Use the rendered page's language, including on English-only pages.
export function browserLanguage() {
  const language = document.documentElement.lang;
  return isLanguage(language) ? language : "en";
}

export function browserMessages() {
  return messagesFor(browserLanguage());
}
