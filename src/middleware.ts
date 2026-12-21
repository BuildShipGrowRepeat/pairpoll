import { isLanguage, LANGUAGE_COOKIE, languageCookie, languagePath, negotiatesLanguage, pageLanguage } from "./i18n/language";
import { catalogPages, translatedPages } from "./i18n/public";
import { defineMiddleware } from "astro:middleware";

// Pages rendered on request carry account, results or voter state: keep them out of
// browser caches, and let no other site frame them (the CLI approval page above all).
export const onRequest = defineMiddleware(async (context, next) => {
  const negotiated = !context.isPrerendered && negotiatesLanguage(context.url.pathname);
  // Opening a private page with `?lang=`: save it and go to the plain address, so a shared link never carries a language.
  const chosen = negotiated && context.request.method === "GET" ? context.url.searchParams.get("lang") : null;
  if (chosen && isLanguage(chosen)) {
    const url = new URL(context.url);
    url.searchParams.delete("lang");
    return new Response(null, {
      status: 302,
      headers: { Location: url.pathname + url.search, "Set-Cookie": languageCookie(chosen), "Cache-Control": "no-store" },
    });
  }
  const language = negotiated
    ? pageLanguage(context.url.pathname, context.request.headers.get("Accept-Language"), context.cookies.get(LANGUAGE_COOKIE)?.value)
    : pageLanguage(context.url.pathname, null);
  context.locals.language = language;
  const response = await next();
  if (!context.isPrerendered && response.headers.get("Content-Type")?.startsWith("text/html")) {
    response.headers.set("Cache-Control", "no-store");
    if (negotiated) response.headers.append("Vary", "Accept-Language, Cookie");
    response.headers.set("Content-Security-Policy", "frame-ancestors 'none'");
    response.headers.set("X-Content-Type-Options", "nosniff");
    response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  }
  if (language !== "en" && response.headers.get("Content-Type")?.startsWith("text/html")) {
    const paths = new Set(context.isPrerendered
      ? (await translatedPages()).filter((page) => page.language === language).map((page) => page.path)
      : catalogPages);
    return new HTMLRewriter().on("a[href]", {
      element(element) {
        const href = element.getAttribute("href")!;
        // The language menu already leads where it says.
        if (!href.startsWith("/") || href.startsWith("//") || element.hasAttribute("data-language")) return;
        const url = new URL(href, context.url);
        if (paths.has(url.pathname)) element.setAttribute("href", languagePath(url.pathname, language) + url.search + url.hash);
        else if (context.isPrerendered && negotiatesLanguage(url.pathname)) {
          url.searchParams.set("lang", language);
          element.setAttribute("href", url.pathname + url.search + url.hash);
        }
      },
    }).transform(response);
  }
  return response;
});
