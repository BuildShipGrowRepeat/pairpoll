import { getCollection, type CollectionEntry } from "astro:content";
import { hasPageTranslation } from "./index";
import { englishPath, languagePath, languages, type Language } from "./language";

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
