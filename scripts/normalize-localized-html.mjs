import { readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const outputRoot = resolve(process.cwd(), "out");
const localeHtml = {
  en: "en",
  fr: "fr",
  ht: "ht",
  es: "es",
  pt: "pt-BR",
};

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

for (const [locale, language] of Object.entries(localeHtml)) {
  const localeDirectory = join(outputRoot, locale);
  if (!statSync(localeDirectory, { throwIfNoEntry: false })?.isDirectory()) {
    throw new Error(`[localized-html] missing exported locale: ${locale}`);
  }

  for (const file of htmlFiles(localeDirectory)) {
    const html = readFileSync(file, "utf8");
    const documentTag = html.match(/<html\b[^>]*>/i)?.[0];
    if (!documentTag || !/\blang=(["']).*?\1/i.test(documentTag)) {
      throw new Error(`[localized-html] missing html lang attribute: ${file}`);
    }

    const normalizedTag = documentTag.replace(
      /\blang=(["']).*?\1/i,
      `lang="${language}"`,
    );
    if (normalizedTag !== documentTag) {
      writeFileSync(file, html.replace(documentTag, normalizedTag));
    }
  }
}

console.log("[localized-html] normalized document languages for all exports");
