import { pageLanguage, languagePath, negotiatesLanguage } from "./i18n/language";
import { translatedCatalogPaths, translatedPages } from "./i18n/public";
import { defineMiddleware } from "astro:middleware";

// Pages rendered on request carry account, results or voter state: keep them out of
// browser caches, and let no other site frame them (the CLI approval page above all).
export const onRequest = defineMiddleware(async (context, next) => {
  const language = pageLanguage(context.url.pathname, context.isPrerendered ? null : context.request.headers.get("Accept-Language"));
  context.locals.language = language;
  const response = await next();
  if (!context.isPrerendered && response.headers.get("Content-Type")?.startsWith("text/html")) {
    response.headers.set("Cache-Control", "no-store");
    if (negotiatesLanguage(context.url.pathname)) response.headers.append("Vary", "Accept-Language");
    response.headers.set("Content-Security-Policy", "frame-ancestors 'none'");
    response.headers.set("X-Content-Type-Options", "nosniff");
    response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  }
  if (language !== "en" && response.headers.get("Content-Type")?.startsWith("text/html")) {
    const paths = new Set(context.isPrerendered
      ? (await translatedPages()).filter((page) => page.language === language).map((page) => page.path)
      : translatedCatalogPaths(language));
    if (!paths.size) return response;
    return new HTMLRewriter().on("a[href]", {
      element(element) {
        const href = element.getAttribute("href")!;
        if (!href.startsWith("/") || href.startsWith("//")) return;
        const url = new URL(href, context.url);
        if (paths.has(url.pathname)) element.setAttribute("href", languagePath(url.pathname, language) + url.search + url.hash);
      },
    }).transform(response);
  }
  return response;
});
