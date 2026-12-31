import type { Metadata } from "next";
import {
  getLocalizedRouteKey,
  localizedHref,
  routeSlugs,
  translateText,
  type Locale,
} from "@/lib/i18n";
import { searchIndex } from "@/lib/nav";
import { blogPosts } from "@/lib/blog";
import { absoluteSiteUrl, localizedLanguageAlternates } from "@/lib/seo";

const localizedDescriptions = {
  en: "CeloHT is an open-source Web3 initiative rooted in Haiti, focused on financial inclusion, education, and practical digital access.",
  fr: "CeloHT est une initiative Web3 open source ancrée en Haïti, axée sur l’inclusion financière, l’éducation et l’accès numérique concret.",
  ht: "CeloHT se yon inisyativ Web3 sous louvri ki soti an Ayiti, ki konsantre sou enklizyon finansye, edikasyon ak aksè dijital pratik.",
  es: "CeloHT es una iniciativa Web3 de código abierto arraigada en Haití, centrada en la inclusión financiera, la educación y el acceso digital práctico.",
  pt: "CeloHT é uma iniciativa Web3 de código aberto baseada no Haiti, voltada à inclusão financeira, à educação e ao acesso digital prático.",
} as const;

export function localizedPageMetadata(
  locale: Locale,
  slug?: string[],
): Metadata {
  const routeKey = getLocalizedRouteKey(slug?.join("/") ?? "", locale);
  const requestedSlug = slug?.join("/") ?? "";
  const englishSlug =
    routeKey === undefined ? undefined : routeSlugs[routeKey].en;
  const routePath = englishSlug ? `/${englishSlug}` : "/";
  const searchResult =
    routeKey === undefined
      ? undefined
      : searchIndex.find((item) => {
          const itemPath =
            item.href.replace(/^\/en(?=\/)/, "").replace(/\/$/, "") || "/";
          return itemPath === routePath;
        });
  const blogPost = routeKey?.startsWith("blog/")
    ? blogPosts.find((post) => post.slug === routeKey.slice("blog/".length))
    : undefined;
  const sourceTitle =
    blogPost?.title ??
    searchResult?.label ??
    (routeKey?.startsWith("blog/") ? "Blog" : "CeloHT");
  const title = translateText(sourceTitle, locale);
  const description = `${title}. ${localizedDescriptions[locale]}`;
  const canonicalPath = routeKey === undefined ? "/" : routePath;
  const canonical = absoluteSiteUrl(localizedHref(canonicalPath, locale));

  return {
    title,
    description,
    alternates: {
      canonical,
      languages: localizedLanguageAlternates(canonicalPath),
    },
    openGraph: { title, description, url: canonical },
    twitter: { card: "summary_large_image", title, description },
    robots:
      locale === "en" ||
      routeKey === undefined ||
      requestedSlug !== routeSlugs[routeKey][locale]
        ? { index: false, follow: true }
        : undefined,
  };
}
