import { readdirSync, statSync } from "node:fs";
import { join, relative, resolve } from "node:path";

const root = process.cwd();
const outputRoot = resolve(root, "out");
const sourceRoot = resolve(root, "src/app");
const locales = ["en", "fr", "ht", "es"];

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
const routesByLocale = Object.fromEntries(
  locales.map((locale) => {
    const directory = join(outputRoot, locale);
    assert(
      statSync(directory, { throwIfNoEntry: false })?.isDirectory(),
      `missing output for ${locale}`,
    );
    const routes = routePaths(directory).sort();
    assert(
      routes.length === expectedPageCount,
      `${locale} has ${routes.length} pages; expected ${expectedPageCount}`,
    );
    return [locale, routes];
  }),
);

const canonicalRoutes = routesByLocale.en;
for (const locale of locales.slice(1)) {
  const missing = canonicalRoutes.filter(
    (route) => !routesByLocale[locale].includes(route),
  );
  const extra = routesByLocale[locale].filter(
    (route) => !canonicalRoutes.includes(route),
  );
  assert(
    missing.length === 0 && extra.length === 0,
    `${locale} route mismatch; missing: ${missing.join(", ") || "none"}; extra: ${extra.join(", ") || "none"}`,
  );
}

console.log(
  `[localized-routes] verified ${expectedPageCount} routes in ${locales.join(", ")}`,
);
