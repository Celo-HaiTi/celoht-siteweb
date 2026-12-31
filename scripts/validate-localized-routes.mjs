import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative, resolve } from "node:path";

const root = process.cwd();
const outputRoot = resolve(root, "out");
const sourceRoot = resolve(root, "src/app");
const locales = ["en", "fr", "ht", "es", "pt"];
const localeHtml = {
  en: "en",
  fr: "fr",
  ht: "ht",
  es: "es",
  pt: "pt-BR",
};
const localizedRoutes = JSON.parse(
  readFileSync(resolve(root, "src/lib/localized-routes.json"), "utf8"),
);

function assert(condition, message) {
  if (!condition) throw new Error(`[localized-routes] ${message}`);
}

function pageFiles(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) {
      return entry.name === "[locale]" ? [] : pageFiles(path);
    }
    return /\/page\.(tsx|mdx)$/.test(path) ? [path] : [];
  });
}

function htmlFiles(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name);
    return entry.isDirectory()
      ? htmlFiles(path)
      : entry.name.endsWith(".html")
        ? [path]
        : [];
  });
}

function routePaths(directory, current = directory) {
  return readdirSync(current, { withFileTypes: true }).flatMap((entry) => {
    const path = join(current, entry.name);
    if (entry.isDirectory()) return routePaths(directory, path);
    return entry.name === "index.html"
      ? [relative(directory, path).replace(/(?:^|\/)index\.html$/, "") || "."]
      : [];
  });
}

const expectedPageCount = pageFiles(sourceRoot).length;
assert(
  Object.keys(localizedRoutes).length === expectedPageCount,
  `route translations cover ${Object.keys(localizedRoutes).length} pages; expected ${expectedPageCount}`,
);

for (const locale of locales) {
  const directory = join(outputRoot, locale);
  assert(
    statSync(directory, { throwIfNoEntry: false })?.isDirectory(),
    `missing output for ${locale}`,
  );
  for (const htmlFile of htmlFiles(directory)) {
    const html = readFileSync(htmlFile, "utf8");
    assert(
      html.includes(`<html lang="${localeHtml[locale]}"`),
      `${relative(outputRoot, htmlFile)} has an incorrect document language`,
    );
  }
  const routes = routePaths(directory).sort();
  const translatedRoutes = Object.entries(localizedRoutes).map(
    ([source, translations]) => {
      assert(
        locales.every((supportedLocale) => supportedLocale in translations),
        `${source || "home"} is missing a locale translation`,
      );
      assert(
        translations.en === source,
        `${source || "home"} must keep its English route as the canonical route`,
      );
      return translations[locale] || ".";
    },
  );
  const uniqueTranslatedRoutes = new Set(translatedRoutes);
  assert(
    uniqueTranslatedRoutes.size === translatedRoutes.length,
    `${locale} has duplicate localized route slugs`,
  );
  const expectedRouteOwners = new Map();
  for (const [source, translations] of Object.entries(localizedRoutes)) {
    for (const route of new Set([translations[locale], source])) {
      const outputPath = route || ".";
      const owner = expectedRouteOwners.get(outputPath);
      assert(
        owner === undefined || owner === source,
        `${locale} route ${outputPath} collides between ${owner} and ${source}`,
      );
      expectedRouteOwners.set(outputPath, source);
    }
  }
  const expectedRoutes = new Set(expectedRouteOwners.keys());
  assert(
    routes.length === expectedRoutes.size,
    `${locale} has ${routes.length} pages; expected ${expectedRoutes.size} localized and legacy routes`,
  );
  const missing = [...expectedRoutes].filter(
    (route) => !routes.includes(route),
  );
  const extra = routes.filter((route) => !expectedRoutes.has(route));
  assert(
    missing.length === 0 && extra.length === 0,
    `${locale} route mismatch; missing: ${missing.join(", ") || "none"}; extra: ${extra.join(", ") || "none"}`,
  );
}

console.log(
  `[localized-routes] verified ${expectedPageCount} translated routes and legacy aliases in ${locales.join(", ")}`,
);
