import { resolvedMessage } from "./index";
import { apiErrorMessages } from "./api-errors";
import { browserMessageKeys, type BrowserGroup, type BrowserPayload } from "./browser-keys";
import type { Language } from "./language";

export function browserPayload(language: Language, groups: readonly BrowserGroup[]): BrowserPayload {
  const messages = Object.fromEntries(groups.map((group) => [
    group, Object.fromEntries(browserMessageKeys[group].map((key) => [key, resolvedMessage(language, key)])),
  ])) as BrowserPayload["messages"];
  return {
    messages,
    ...(language !== "en" && groups.includes("client") && { apiErrors: apiErrorMessages(language) }),
  };
}
