export const languages = ["en", "es", "de", "ru", "pl", "uk"] as const;
export type Language = (typeof languages)[number];

export function isLanguage(value: string): value is Language {
  return (languages as readonly string[]).includes(value);
}

// Part B can consult a saved choice here before the browser preferences.
export function preferredLanguage(header: string | null): Language {
  const preferences = (header ?? "").split(",").map((part) => {
    const [tag, ...parameters] = part.trim().toLowerCase().split(";");
    const quality = parameters.find((parameter) => parameter.trim().startsWith("q="));
    return { language: tag.trim().split("-")[0], quality: quality ? Number(quality.trim().slice(2)) : 1 };
  }).filter(({ quality }) => quality > 0 && quality <= 1);
  preferences.sort((a, b) => b.quality - a.quality);
  for (const { language } of preferences) {
    if (isLanguage(language)) return language;
  }
  return "en";
}

export function pathLanguage(path: string): Language {
  const prefix = path.replace(/\.html$/, "").split("/")[1];
  return isLanguage(prefix) ? prefix : "en";
}

export function englishPath(path: string): string {
  const normalized = path.replace(/\.html$/, "").replace(/\/index$/, "/").replace(/(.)\/$/, "$1");
  const language = pathLanguage(normalized);
  return language === "en" ? normalized : normalized.slice(language.length + 1) || "/";
}

export function languagePath(path: string, language: Language): string {
  return language === "en" ? path : `/${language}${path === "/" ? "" : path}`;
}

export function negotiatesLanguage(path: string): boolean {
  const normalized = path.replace(/\.html$/, "").replace(/(.)\/$/, "$1");
  return normalized !== "/app/owner" && normalized !== "/signin/confirm" && /^\/(?:app|p|results|signin)(?:\/|$)/.test(normalized);
}

export function pageLanguage(path: string, header: string | null): Language {
  if (negotiatesLanguage(path)) return preferredLanguage(header);
  return pathLanguage(path);
}

export const ogLocales: Record<Language, string> = {
  en: "en_GB", es: "es_ES", de: "de_DE", ru: "ru_RU", pl: "pl_PL", uk: "uk_UA",
};
