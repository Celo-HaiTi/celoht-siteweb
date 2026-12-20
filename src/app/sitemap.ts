import type { MetadataRoute } from "next";
import { locales, localizedHref, type Locale } from "@/lib/i18n";
import { searchIndex } from "@/lib/nav";
import { blogPosts } from "@/lib/blog";
import { SITE_URL } from "@/lib/constants";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const localizedUrl = (locale: Locale, href: string) => {
    const path = localizedHref(href, locale);
    const rootUrl = SITE_URL.replace(/\/+$/, "");
    return `${rootUrl}${path === "/" ? "/" : `${path.replace(/\/$/, "")}/`}`;
  };
  const localizedAlternates = (href: string) => ({
    languages: Object.fromEntries(
      locales.map((locale) => [locale, localizedUrl(locale, href)]),
    ),
  });
  const pages: MetadataRoute.Sitemap = searchIndex.flatMap((item) =>
    locales.map((locale) => ({
      url: localizedUrl(locale, item.href),
      lastModified: new Date(),
      changeFrequency:
        item.href === "/" ? ("weekly" as const) : ("monthly" as const),
      priority: item.href === "/" ? 1 : 0.6,
      alternates: localizedAlternates(item.href),
    })),
  );

  const posts: MetadataRoute.Sitemap = blogPosts.flatMap((post) =>
    locales.map((locale) => ({
      url: localizedUrl(locale, `/blog/${post.slug}`),
      lastModified: new Date(post.date),
      changeFrequency: "yearly" as const,
      priority: 0.5,
      alternates: localizedAlternates(`/blog/${post.slug}`),
    })),
  );

  return [...pages, ...posts];
}
