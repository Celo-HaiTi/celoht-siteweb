import type { Metadata } from "next";
import { SITE_URL } from "@/lib/constants";
import { localeHtml, locales, localizedHref, type Locale } from "@/lib/i18n";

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
  const image = absoluteSiteUrl("/celoht-logo.png", false);
  const twitterCard =
    metadata.twitter && "card" in metadata.twitter
      ? metadata.twitter.card
      : undefined;

  return {
    ...metadata,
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
