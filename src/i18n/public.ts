import { getCollection, type CollectionEntry } from "astro:content";
import { hasPageTranslation } from "./index";
import { englishPath, languagePath, languages, negotiatesLanguage, pathLanguage, type Language } from "./language";

const collections = { uses: "/for", alternatives: "/alternatives", guides: "/guides" } as const;
type Collection = keyof typeof collections;
const catalogPages = {
  "/": "home", "/about": "about", "/feedback": "feedback", "/for": "usesIndex",
  "/guides": "guidesIndex", "/alternatives": "alternativesIndex",
} as const;

export function entrySlug(entry: { id: string }): string {
  return entry.id.split("/").at(-1)!;
}

// English entries keep their existing IDs. A translated entry has ID <language>/<slug>.
// A list always includes every English entry, preferring its translation when one exists.
export async function localizedEntries<C extends Collection>(collection: C, language: Language): Promise<CollectionEntry<C>[]> {
  const entries = await getCollection(collection);
  const byId = new Map(entries.map((entry) => [entry.id, entry]));
  return entries.filter((entry) => !entry.id.includes("/")).map((entry) => byId.get(`${language}/${entry.id}`) ?? entry);
}

export function translatedCatalogPaths(language: Language): string[] {
  return Object.entries(catalogPages).filter(([, prefix]) => hasPageTranslation(language, prefix)).map(([path]) => path);
}

export async function translatedPages() {
  const pages: { language: Language; path: string }[] = [];
  const entries = await Promise.all(Object.entries(collections).map(async ([collection, path]) => ({ path, entries: await getCollection(collection as Collection) })));
  for (const language of languages.slice(1)) {
    pages.push(...translatedCatalogPaths(language).map((path) => ({ language, path })));
    for (const { path, entries: collectionEntries } of entries) {
      const english = new Set(collectionEntries.filter((entry) => !entry.id.includes("/")).map((entry) => entry.id));
      for (const entry of collectionEntries) {
        if (entry.id.startsWith(`${language}/`) && english.has(entrySlug(entry))) pages.push({ language, path: `${path}/${entrySlug(entry)}` });
      }
    }
  }
  return pages;
}

export async function alternates(path: string) {
  const english = englishPath(path);
  if (!(english in catalogPages) && !Object.values(collections).some((prefix) => english.startsWith(`${prefix}/`))) return [];
  const translated = (await translatedPages()).filter((page) => page.path === english);
  return [{ language: "en" as const, path: english }, ...translated.map(({ language, path }) => ({ language, path: languagePath(path, language) }))];
}

// Where each language in the menu leads: the same page, or that language's home page when it has no such page.
// Empty on pages that stay English and on the confirmation page, whose address holds a sign-in token.
export async function languageLinks(url: URL): Promise<{ language: Language; href: string }[]> {
  if (negotiatesLanguage(url.pathname)) {
    return languages.map((language) => {
      const query = new URLSearchParams(url.search);
      query.set("lang", language);
      return { language, href: `?${query}` };
    });
  }
  const path = englishPath(url.pathname);
  if (path === "/signin/confirm" || /^\/(?:app|oauth)\//.test(path)) return [];
  const current = pathLanguage(url.pathname);
  const pages = await alternates(path);
  return languages.filter((language) => language === "en" || translatedCatalogPaths(language).includes("/")).map((language) => ({
    language,
    href: pages.find((page) => page.language === language)?.path ?? languagePath(language === current ? path : "/", language),
  }));
}
