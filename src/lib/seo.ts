import type { Metadata } from "next";
import { SITE_URL } from "@/lib/constants";
import { localeHtml, locales, localizedHref, type Locale } from "@/lib/i18n";

export function serializeJsonLd(value: unknown): string {
  const serialized = JSON.stringify(value);
  if (typeof serialized !== "string") {
    throw new TypeError("JSON-LD data must be serializable.");
  }

  return serialized
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}

export function absoluteSiteUrl(path: string, trailingSlash = true): string {
  const siteUrl = new URL(SITE_URL);
  const basePath = siteUrl.pathname.replace(/\/+$/, "");
  const pathSegments = path.split("/").filter(Boolean);
  const pathname = pathSegments.length
    ? `${basePath}/${pathSegments.join("/")}${trailingSlash ? "/" : ""}`
    : `${basePath}/`;

  return new URL(pathname, siteUrl.origin).toString();
}

export function localizedLanguageAlternates(href: string) {
  const languages = Object.fromEntries(
    locales.map((locale: Locale) => [
      localeHtml[locale],
      absoluteSiteUrl(localizedHref(href, locale)),
    ]),
  );

  return {
    ...languages,
    "x-default": languages[localeHtml.en],
  };
}

export function withPageSocialMetadata(metadata: Metadata): Metadata {
  const title = typeof metadata.title === "string" ? metadata.title : undefined;
  const description = metadata.description;
  if (!title || !description) return metadata;

  const canonical = metadata.alternates?.canonical;
  const url =
    canonical instanceof URL
      ? canonical.toString()
      : typeof canonical === "string"
        ? canonical.startsWith("http")
          ? canonical
          : absoluteSiteUrl(canonical)
        : absoluteSiteUrl("/");
  const canonicalPath = new URL(url, SITE_URL).pathname;
  const siteBasePath = new URL(SITE_URL).pathname.replace(/\/+$/, "");
  const routePath =
    siteBasePath && canonicalPath.startsWith(`${siteBasePath}/`)
      ? canonicalPath.slice(siteBasePath.length)
      : canonicalPath;
  const image = absoluteSiteUrl("/celoht-logo.png", false);
  const twitterCard =
    metadata.twitter && "card" in metadata.twitter
      ? metadata.twitter.card
      : undefined;

  return {
    ...metadata,
    alternates: {
      ...metadata.alternates,
      languages:
        metadata.alternates?.languages ??
        localizedLanguageAlternates(routePath),
    },
    openGraph: {
      ...metadata.openGraph,
      title: metadata.openGraph?.title ?? title,
      description: metadata.openGraph?.description ?? description,
      url,
      siteName: metadata.openGraph?.siteName ?? "CeloHT",
      images: metadata.openGraph?.images ?? [
        {
          url: image,
          width: 512,
          height: 512,
          alt: "Official CeloHT logo",
        },
      ],
    },
    twitter: {
      ...metadata.twitter,
      card: twitterCard ?? "summary_large_image",
      title: metadata.twitter?.title ?? title,
      description: metadata.twitter?.description ?? description,
      images: metadata.twitter?.images ?? [image],
    },
  };
}
