import { messageFormatter, type ResolvedMessage, type Values } from "./format";
import { isLanguage } from "./language";
import type { BrowserGroup, BrowserKey, BrowserPayload } from "./browser-keys";

// Use the rendered page's language, including on English-only pages.
export function browserLanguage() {
  const language = document.documentElement.lang;
  return isLanguage(language) ? language : "en";
}

let payload: BrowserPayload | undefined;
function browserPayload(): BrowserPayload {
  if (!payload) {
    payload = { messages: {} };
    for (const script of document.querySelectorAll("[data-browser-messages]")) {
      const data = JSON.parse(script.textContent!) as BrowserPayload;
      Object.assign(payload.messages, data.messages);
      if (data.apiErrors) payload.apiErrors = data.apiErrors;
    }
  }
  return payload;
}

export function browserMessages<G extends BrowserGroup>(group: G) {
  const format = messageFormatter(browserLanguage());
  const messages = browserPayload().messages[group] as Partial<Record<BrowserKey<G>, ResolvedMessage>> | undefined;
  return (key: BrowserKey<G>, values?: Values): string => {
    const message = messages?.[key];
    if (message === undefined) throw new Error(`Missing browser message: ${group}.${key}`);
    return format(message, values);
  };
}

// The server embeds the lookup only for client pages in a non-English language.
export function apiErrorMessage(code: string, message: string, details?: unknown): string {
  const language = browserLanguage();
  if (language === "en") return message;
  const errors = browserPayload().apiErrors;
  if (!errors) throw new Error("Missing browser API error messages");
  const variant = Object.hasOwn(errors, code) ? errors[code] : undefined;
  if (code === "method_not_allowed" && typeof variant === "string" && details && typeof details === "object" && "allowed" in details && Array.isArray(details.allowed)) {
    return messageFormatter(language)(variant, { methods: new Intl.ListFormat(language, { type: "disjunction" }).format(details.allowed) });
  }
  return typeof variant === "string" ? variant
    : variant && Object.hasOwn(variant, message) ? variant[message] : errors.internal_error as string;
}
