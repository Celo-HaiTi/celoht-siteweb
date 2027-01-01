import { existsSync, readFileSync, readdirSync } from "node:fs";
import { dirname, extname, join, relative, resolve } from "node:path";

const root = process.cwd();
const outputRoot = resolve(root, "out");
const siteUrl = new URL(
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://celoht.com",
);
const siteBasePath = siteUrl.pathname.replace(/\/+$/, "");
const requiredLanguages = ["en", "fr", "ht", "es", "pt-BR", "x-default"];

function assert(condition, message) {
  if (!condition) throw new Error(`[seo-output] ${message}`);
}

function decodeEntities(value) {
  return value
    .replaceAll("&amp;", "&")
    .replaceAll("&quot;", '"')
    .replaceAll("&lt;", "<")
    .replaceAll("&gt;", ">")
    .replaceAll("&apos;", "'");
}

function attribute(tag, name) {
  const match = tag.match(new RegExp(`\\b${name}="([^"]*)"`, "i"));
  return match ? decodeEntities(match[1]) : undefined;
}

function outputPathFromUrl(url) {
  let pathname = decodeURIComponent(url.pathname);
  if (siteBasePath && pathname.startsWith(`${siteBasePath}/`)) {
    pathname = pathname.slice(siteBasePath.length);
  } else if (siteBasePath && pathname === siteBasePath) {
    pathname = "/";
  }

  const relativePath = pathname.replace(/^\/+/, "");
  const candidate = join(outputRoot, relativePath);
  if (pathname.endsWith("/") || !extname(pathname)) {
    return join(candidate, "index.html");
  }
  return candidate;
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

const robotsPath = join(outputRoot, "robots.txt");
assert(existsSync(robotsPath), "generated robots.txt is missing");
const robots = readFileSync(robotsPath, "utf8");
assert(
  /^\s*User-agent:\s*\*/im.test(robots),
  "robots.txt has no wildcard rule",
);
assert(
  /^\s*Allow:\s*\/\s*$/im.test(robots),
  "robots.txt does not allow public pages",
);
assert(
  /^\s*Disallow:\s*\/api\/\s*$/im.test(robots),
  "robots.txt does not disallow API paths",
);
const sitemapUrl = new URL(`${siteBasePath}/sitemap.xml`, siteUrl.origin);
assert(
  robots.includes(sitemapUrl.toString()),
  "robots.txt does not reference the official sitemap URL",
);

const sitemapPath = join(outputRoot, "sitemap.xml");
assert(existsSync(sitemapPath), "generated sitemap.xml is missing");
const sitemapXml = readFileSync(sitemapPath, "utf8");
assert(
  /<urlset\b[^>]*xmlns:xhtml="http:\/\/www\.w3\.org\/1999\/xhtml"/.test(
    sitemapXml,
  ),
  "sitemap.xml is missing the XHTML namespace for language alternates",
);

const sitemapEntries = [...sitemapXml.matchAll(/<url>([\s\S]*?)<\/url>/g)].map(
  ([, block]) => {
    const loc = block.match(/<loc>([\s\S]*?)<\/loc>/)?.[1];
    const alternates = [...block.matchAll(/<xhtml:link\b[^>]*\/>/g)].map(
      ([tag]) => ({
        language: attribute(tag, "hreflang"),
        href: attribute(tag, "href"),
      }),
    );
    return {
      url: loc ? new URL(decodeEntities(loc)) : undefined,
      alternates,
    };
  },
);

assert(sitemapEntries.length > 0, "sitemap.xml contains no URL entries");
const sitemapUrls = new Set();
for (const entry of sitemapEntries) {
  assert(entry.url, "sitemap contains a URL entry without a <loc>");
  assert(
    entry.url.protocol === "https:" && entry.url.origin === siteUrl.origin,
    `sitemap URL is not on the official HTTPS origin: ${entry.url}`,
  );
  assert(
    !sitemapUrls.has(entry.url.toString()),
    `duplicate sitemap URL: ${entry.url}`,
  );
  sitemapUrls.add(entry.url.toString());

  const languages = new Set(
    entry.alternates.map((alternate) => alternate.language),
  );
  for (const language of requiredLanguages) {
    assert(
      languages.has(language),
      `${entry.url} is missing hreflang ${language}`,
    );
  }
  for (const alternate of entry.alternates) {
    assert(
      alternate.href,
      `${entry.url} has an empty ${alternate.language} alternate`,
    );
    const alternateUrl = new URL(alternate.href);
    assert(
      alternateUrl.protocol === "https:" &&
        alternateUrl.origin === siteUrl.origin,
      `${entry.url} has a non-official ${alternate.language} alternate`,
    );
    assert(
      sitemapUrls.has(alternateUrl.toString()) ||
        sitemapEntries.some(
          ({ url }) => url?.toString() === alternateUrl.toString(),
        ),
      `${entry.url} points to an alternate missing from the sitemap: ${alternateUrl}`,
    );
  }
}

for (const entry of sitemapEntries) {
  const htmlPath = outputPathFromUrl(entry.url);
  assert(
    existsSync(htmlPath),
    `sitemap URL has no exported page: ${entry.url}`,
  );
  const html = readFileSync(htmlPath, "utf8");
  const links = [...html.matchAll(/<link\b[^>]*>/g)].map(([tag]) => ({
    rel: attribute(tag, "rel"),
    language: attribute(tag, "hreflang"),
    href: attribute(tag, "href"),
  }));
  const canonicals = links.filter((link) => link.rel === "canonical");
  assert(
    canonicals.length === 1,
    `${entry.url} must have exactly one canonical link`,
  );
  assert(
    new URL(canonicals[0].href, siteUrl).toString() === entry.url.toString(),
    `${entry.url} has a mismatched canonical URL`,
  );

  const htmlAlternates = new Map(
    links
      .filter((link) => link.rel === "alternate" && link.language)
      .map((link) => [link.language, new URL(link.href, siteUrl).toString()]),
  );
  for (const alternate of entry.alternates) {
    assert(
      htmlAlternates.get(alternate.language) === alternate.href,
      `${entry.url} HTML has a mismatched ${alternate.language} alternate`,
    );
  }
}

const exportedHtml = htmlFiles(outputRoot);
let checkedInternalReferences = 0;
for (const htmlPath of exportedHtml) {
  const html = readFileSync(htmlPath, "utf8");
  const pageRelativePath = relative(outputRoot, htmlPath);
  const pageRoute = pageRelativePath.endsWith("index.html")
    ? `/${dirname(pageRelativePath) === "." ? "" : `${dirname(pageRelativePath)}/`}`
    : `/${pageRelativePath}`;
  const pageUrl = new URL(pageRoute, siteUrl);
  const references = [
    ...html.matchAll(/<(?:a|area|link)\b[^>]*\bhref="([^"]*)"[^>]*>/g),
    ...html.matchAll(/<(?:img|script|source)\b[^>]*\bsrc="([^"]*)"[^>]*>/g),
  ];

  for (const [, rawReference] of references) {
    const reference = decodeEntities(rawReference);
    let url;
    try {
      url = new URL(reference, pageUrl);
    } catch {
      assert(
        false,
        `${pageRelativePath} contains an invalid URL: ${reference}`,
      );
    }
    if (url.origin !== siteUrl.origin) continue;

    checkedInternalReferences += 1;
    const assetPath = outputPathFromUrl(url);
    assert(
      existsSync(assetPath),
      `${pageRelativePath} links to a missing local resource: ${url.pathname}`,
    );
  }
}

assert(
  checkedInternalReferences > 0,
  "no internal links or assets were checked",
);
console.log(
  `[seo-output] validated ${sitemapEntries.length} sitemap URLs, canonical/hreflang metadata, robots.txt, and ${checkedInternalReferences} internal references`,
);
