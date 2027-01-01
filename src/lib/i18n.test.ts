import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import ts from "typescript";
import { describe, expect, it } from "vitest";
import {
  getLocalizedRouteKey,
  hasTranslation,
  localeHtml,
  localeNames,
  localizedHref,
  routeSlugs,
  switchLocalePath,
  translateText,
} from "@/lib/i18n";
import { searchIndex } from "@/lib/nav";

type TranslationSource = { file: string; text: string };
const languageNeutralLabels = new Set([
  "CeloHT",
  "Celo Sepolia",
  "CELO",
  "USDm",
  "USDm / CELO",
  "Haiti",
  "MiniPay",
  "WalletConnect",
  "Valora",
  "CoinGecko",
  "C",
  "FreClean",
  "0xAC4F2AE7…9c94Bb66",
  "⌘K",
  "© 2027 CeloHT.",
  "public/_headers",
]);

function isLanguageNeutral(text: string): boolean {
  return (
    languageNeutralLabels.has(text) || /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(text)
  );
}

const localizedComponentTextProps: Record<string, string[]> = {
  Section: ["eyebrow", "title"],
  PageHero: ["eyebrow", "title", "lead"],
  CTASection: ["title", "description"],
  DocumentationArticle: ["eyebrow", "title", "lead"],
  PillarCard: ["title", "description"],
  LocalizedNav: ["label"],
  TechnicalPageText: ["text"],
  TechnicalPageHero: ["eyebrow", "title", "lead"],
  TechnicalPageSection: ["eyebrow", "title"],
  TechnicalCTASection: ["title", "description"],
  TechnicalDocumentationArticle: ["eyebrow", "title", "lead"],
  TechnicalPageLabeledDiv: ["label"],
};

function staticJsxAttributeText(attribute: ts.JsxAttribute): string {
  const initializer = attribute.initializer;
  if (initializer && ts.isStringLiteral(initializer)) {
    return initializer.text;
  }
  if (
    initializer &&
    ts.isJsxExpression(initializer) &&
    initializer.expression &&
    (ts.isStringLiteral(initializer.expression) ||
      ts.isNoSubstitutionTemplateLiteral(initializer.expression))
  ) {
    return initializer.expression.text;
  }
  return "";
}

function getJsxOpeningElement(
  node: ts.Node,
): ts.JsxOpeningElement | ts.JsxSelfClosingElement | undefined {
  if (ts.isJsxElement(node)) return node.openingElement;
  if (ts.isJsxSelfClosingElement(node)) return node;
  return undefined;
}

function listTsxFiles(directory: string): string[] {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const filePath = path.join(directory, entry.name);
    if (entry.isDirectory()) return listTsxFiles(filePath);
    return entry.isFile() &&
      filePath.endsWith(".tsx") &&
      !filePath.endsWith(".test.tsx")
      ? [filePath]
      : [];
  });
}

function normalizeJsxText(value: string): string {
  return value
    .replace(/&amp;/g, "&")
    .replace(/&apos;/g, "'")
    .replace(/&rsquo;/g, "’")
    .replace(/&lsquo;/g, "‘")
    .replace(/&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&ldquo;/g, "“")
    .replace(/&rdquo;/g, "”")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/\s+/g, " ")
    .trim();
}

function collectLocalizedSources(): TranslationSource[] {
  const sourceRoot = path.resolve(process.cwd(), "src");
  const sources: TranslationSource[] = [];

  for (const file of listTsxFiles(sourceRoot)) {
    const sourceFile = ts.createSourceFile(
      file,
      readFileSync(file, "utf8"),
      ts.ScriptTarget.Latest,
      true,
      ts.ScriptKind.TSX,
    );

    function visit(node: ts.Node, insideCoreBoundary = false) {
      const openingElement = getJsxOpeningElement(node);
      const tagName = openingElement?.tagName.getText(sourceFile) ?? "";
      if (openingElement) {
        if (tagName === "LocalizedText" && ts.isJsxElement(node)) {
          const text = normalizeJsxText(
            node.children
              .map((child) => {
                if (ts.isJsxText(child)) return child.getText(sourceFile);
                if (
                  ts.isJsxExpression(child) &&
                  child.expression &&
                  (ts.isStringLiteral(child.expression) ||
                    ts.isNoSubstitutionTemplateLiteral(child.expression))
                ) {
                  return child.expression.text;
                }
                return "";
              })
              .join(""),
          );
          if (text) sources.push({ file, text });
        }

        const translatedProps = localizedComponentTextProps[tagName] ?? [];
        for (const attribute of openingElement.attributes.properties) {
          if (
            !ts.isJsxAttribute(attribute) ||
            !translatedProps.includes(attribute.name.getText(sourceFile))
          ) {
            continue;
          }
          const normalized = normalizeJsxText(
            staticJsxAttributeText(attribute),
          );
          if (normalized) sources.push({ file, text: normalized });
        }

        for (const attribute of openingElement.attributes.properties) {
          if (
            !ts.isJsxAttribute(attribute) ||
            ![
              "aria-label",
              "aria-description",
              "alt",
              "placeholder",
              "title",
            ].includes(attribute.name.getText(sourceFile))
          ) {
            continue;
          }
          const normalized = normalizeJsxText(
            staticJsxAttributeText(attribute),
          );
          if (normalized && !isLanguageNeutral(normalized)) {
            sources.push({ file, text: normalized });
          }
        }
      }

      if (
        insideCoreBoundary &&
        ts.isJsxText(node) &&
        /[A-Za-z]/.test(normalizeJsxText(node.getText(sourceFile)))
      ) {
        sources.push({
          file,
          text: normalizeJsxText(node.getText(sourceFile)),
        });
      }
      if (
        insideCoreBoundary &&
        ts.isJsxExpression(node) &&
        node.expression &&
        !ts.isJsxAttribute(node.parent) &&
        (ts.isStringLiteral(node.expression) ||
          ts.isNoSubstitutionTemplateLiteral(node.expression)) &&
        /[A-Za-z]/.test(normalizeJsxText(node.expression.text))
      ) {
        sources.push({
          file,
          text: normalizeJsxText(node.expression.text),
        });
      }

      ts.forEachChild(node, (child) =>
        visit(
          child,
          insideCoreBoundary || tagName === "CorePageLocalizationBoundary",
        ),
      );
    }

    visit(sourceFile);
  }

  return sources;
}

function collectUnlocalizedJsxText(): TranslationSource[] {
  const sourceRoot = path.resolve(process.cwd(), "src");
  const untranslated: TranslationSource[] = [];
  for (const file of listTsxFiles(sourceRoot)) {
    const sourceFile = ts.createSourceFile(
      file,
      readFileSync(file, "utf8"),
      ts.ScriptTarget.Latest,
      true,
      ts.ScriptKind.TSX,
    );

    function visit(node: ts.Node, isLocalized = false, isHidden = false) {
      let nestedLocalized = isLocalized;
      let nestedHidden = isHidden;
      const openingElement = getJsxOpeningElement(node);
      const tagName = openingElement?.tagName.getText(sourceFile) ?? "";
      if (openingElement) {
        nestedLocalized ||=
          tagName === "LocalizedText" ||
          tagName === "CorePageLocalizationBoundary" ||
          tagName === "TechnicalPageText";
        nestedHidden ||= openingElement.attributes.properties.some(
          (attribute) =>
            ts.isJsxAttribute(attribute) &&
            attribute.name.getText(sourceFile) === "aria-hidden" &&
            attribute.initializer &&
            ts.isStringLiteral(attribute.initializer) &&
            attribute.initializer.text === "true",
        );

        for (const attribute of openingElement.attributes.properties) {
          if (!ts.isJsxAttribute(attribute)) continue;
          const attributeName = attribute.name.getText(sourceFile);
          const localizedComponentProp =
            localizedComponentTextProps[tagName]?.includes(attributeName);
          if (
            localizedComponentProp ||
            ![
              "aria-label",
              "aria-description",
              "alt",
              "placeholder",
              "title",
            ].includes(attributeName)
          ) {
            continue;
          }

          const initializer = attribute.initializer;
          const text =
            initializer && ts.isStringLiteral(initializer)
              ? initializer.text
              : initializer &&
                  ts.isJsxExpression(initializer) &&
                  initializer.expression &&
                  (ts.isStringLiteral(initializer.expression) ||
                    ts.isNoSubstitutionTemplateLiteral(initializer.expression))
                ? initializer.expression.text
                : "";
          const normalized = normalizeJsxText(text);
          if (/[A-Za-z]/.test(normalized) && !isLanguageNeutral(normalized)) {
            untranslated.push({ file, text: normalized });
          }
        }
      }

      if (ts.isJsxText(node) && !nestedLocalized && !nestedHidden) {
        const text = normalizeJsxText(node.getText(sourceFile));
        if (/[A-Za-z]/.test(text) && !isLanguageNeutral(text)) {
          untranslated.push({ file, text });
        }
      }

      if (
        ts.isJsxExpression(node) &&
        node.expression &&
        (ts.isStringLiteral(node.expression) ||
          ts.isNoSubstitutionTemplateLiteral(node.expression)) &&
        !nestedLocalized &&
        !nestedHidden
      ) {
        const attribute = ts.isJsxAttribute(node.parent)
          ? node.parent
          : undefined;
        const openingElement = attribute
          ? getJsxOpeningElement(attribute.parent)
          : undefined;
        const tagName = openingElement?.tagName.getText(sourceFile) ?? "";
        const attributeName = attribute?.name.getText(sourceFile) ?? "";
        if (localizedComponentTextProps[tagName]?.includes(attributeName))
          return;

        const text = normalizeJsxText(node.expression.text);
        if (/[A-Za-z]/.test(text) && !isLanguageNeutral(text)) {
          untranslated.push({ file, text });
        }
      }

      ts.forEachChild(node, (child) =>
        visit(child, nestedLocalized, nestedHidden),
      );
    }

    visit(sourceFile);
  }

  return untranslated;
}

function collectLocalizedMdxText(): TranslationSource[] {
  const blogDirectory = path.resolve(process.cwd(), "src/app/blog");
  return readdirSync(blogDirectory, { withFileTypes: true })
    .filter((entry) => entry.isFile() && entry.name.endsWith(".mdx"))
    .flatMap((entry) => {
      const file = path.join(blogDirectory, entry.name);
      const content = readFileSync(file, "utf8");
      return [
        ...content.matchAll(/<LocalizedText>([\s\S]*?)<\/LocalizedText>/g),
      ]
        .map(([, text]) =>
          normalizeJsxText(
            text
              .replace(/<[^>]+>/g, "")
              .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
              .replace(/[*_`]/g, ""),
          ),
        )
        .filter((text) => /[A-Za-z]/.test(text))
        .map((text) => ({ file, text }));
    });
}

describe("localized routes", () => {
  it("identifies Brazilian Portuguese in the language selector and document locale", () => {
    expect(localeNames.pt).toBe("Português (Brasil)");
    expect(localeHtml.pt).toBe("pt-BR");
  });

  it("translates page slugs into the selected language", () => {
    expect(localizedHref("/about", "fr")).toBe("/fr/a-propos");
    expect(localizedHref("/about", "ht")).toBe("/ht/sou-nou");
    expect(localizedHref("/about", "es")).toBe("/es/acerca-de");
    expect(localizedHref("/about", "en")).toBe("/about");
    expect(localizedHref("/technology/architecture", "fr")).toBe(
      "/fr/technologie/architecture",
    );
    expect(localizedHref("/blog/choosing-celo", "es")).toBe(
      "/es/blog/elegir-celo",
    );
  });

  it("switches localized paths and accepts legacy English slugs", () => {
    expect(localizedHref("/fr/a-propos", "ht")).toBe("/ht/sou-nou");
    expect(localizedHref("/es/acerca-de", "fr")).toBe("/fr/a-propos");
    expect(localizedHref("/fr/about", "en")).toBe("/about");
    expect(localizedHref("/fr/about", "fr")).toBe("/fr/a-propos");
  });

  it("preserves query strings and fragments while translating paths", () => {
    expect(localizedHref("/about?from=menu#story", "es")).toBe(
      "/es/acerca-de?from=menu#story",
    );
  });

  it("translates the tree guide and preserves its English route", () => {
    expect(localizedHref("/en/reforestation/plant-a-tree", "en")).toBe(
      "/en/reforestation/plant-a-tree",
    );
    expect(localizedHref("/en/reforestation/plant-a-tree", "fr")).toBe(
      "/fr/reboisement/planter-un-arbre",
    );
    expect(localizedHref("/ht/rebwazman/plante-yon-pye", "es")).toBe(
      "/es/reforestacion/plantar-un-arbol",
    );
  });

  it("keeps translated routes when changing locales on nested pages", () => {
    expect(switchLocalePath("/fr/technologie/architecture/", "es")).toBe(
      "/es/tecnologia/arquitectura/",
    );
    expect(switchLocalePath("/ht/sou-nou/", "en")).toBe("/about/");
    expect(switchLocalePath("/es/acerca-de?next=1", "fr")).toBe(
      "/fr/a-propos/?next=1",
    );
  });

  it("maps every localized slug back to one source route", () => {
    for (const [routeKey, slugs] of Object.entries(routeSlugs)) {
      for (const locale of ["en", "fr", "ht", "es", "pt"] as const) {
        expect(getLocalizedRouteKey(slugs[locale], locale)).toBe(routeKey);
      }
    }
  });

  it("translates every visible search result label for supported locales", () => {
    for (const locale of ["fr", "ht", "es", "pt"] as const) {
      const missing = searchIndex
        .map((item) => item.label)
        .filter((label) => !hasTranslation(label, locale));
      expect(missing, locale).toEqual([]);
    }
  });

  it("has translations for shared interface text and the homepage sections", () => {
    const text = [
      "Open menu",
      "Close menu",
      "Skip to main content",
      "Change language",
      "CeloHT preview navigation",
      "Advancing Digital Access Through Open Technology",
      "How it works",
      "The CeloHT product layer",
      "CeloHT publishes what is known, distinguishes plans from results, and keeps evidence tied to real milestones rather than inflated claims.",
      "Live CeloHT market data",
      "Live market",
      "Celo ecosystem market data",
      "Loading live market data",
      "Market data is temporarily unavailable. Please try again later.",
      "Showing cached market data",
      "Retry",
      "Market data source",
      "Price data unavailable",
      "Change data unavailable",
      "Timestamp unavailable",
      "Updated recently",
      "Updated {time}",
      "Newsletter subscriptions are not configured for this deployment. Please contact hello@celoht.com.",
      "Connecting CeloHT to the next generation of mobile and Web3 wallets.",
      "Every site needs a different kind of care.",
    ];

    for (const locale of ["fr", "ht", "es", "pt"] as const) {
      for (const phrase of text) {
        expect(hasTranslation(phrase, locale), `${locale}: ${phrase}`).toBe(
          true,
        );
      }
    }
  });

  it("translates the updated homepage hero title in every supported locale", () => {
    const title = "Advancing Digital Access Through Open Technology";

    expect(translateText(title, "en")).toBe(title);
    expect(translateText(title, "fr")).toBe(
      "Faire progresser l’accès numérique grâce aux technologies ouvertes",
    );
    expect(translateText(title, "ht")).toBe(
      "Fè aksè dijital avanse gras ak teknoloji ouvè",
    );
    expect(translateText(title, "es")).toBe(
      "Impulsar el acceso digital mediante tecnología abierta",
    );
    expect(translateText(title, "pt")).toBe(
      "Promovendo o acesso digital por meio de tecnologia aberta",
    );
  });

  it("normalizes whitespace when looking up full-sentence translations", () => {
    expect(
      translateText(
        "  CeloHT publishes what is known,\n distinguishes plans from results, and keeps evidence tied to real milestones rather than inflated claims. ",
        "fr",
      ),
    ).toBe(
      "CeloHT publie les informations connues, distingue les projets des résultats et relie les preuves à des étapes concrètes plutôt qu’à des affirmations exagérées.",
    );
  });

  it("has translations for static text, page headings, and accessibility labels", () => {
    const localizedSources = collectLocalizedSources();
    const missing = localizedSources.flatMap(({ file, text }) =>
      (["fr", "ht", "es", "pt"] as const)
        .filter(
          (locale) => !isLanguageNeutral(text) && !hasTranslation(text, locale),
        )
        .map(
          (locale) =>
            `${locale}: ${path.relative(process.cwd(), file)}: ${text}`,
        ),
    );

    expect(missing).toEqual([]);
  });

  it("does not leave user-visible JSX text outside the localization boundary", () => {
    const untranslated = collectUnlocalizedJsxText().map(
      ({ file, text }) => `${path.relative(process.cwd(), file)}: ${text}`,
    );

    expect(untranslated).toEqual([]);
  });

  it("translates all localized text in the MDX blog articles", () => {
    const missing = collectLocalizedMdxText().flatMap(({ file, text }) =>
      (["fr", "ht", "es", "pt"] as const)
        .filter(
          (locale) =>
            !hasTranslation(text, locale) ||
            translateText(text, locale) === text,
        )
        .map(
          (locale) =>
            `${locale}: ${path.relative(process.cwd(), file)}: ${text} -> ${translateText(text, locale)}`,
        ),
    );

    expect(missing).toEqual([]);
  });
});
