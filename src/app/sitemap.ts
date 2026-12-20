import type { MetadataRoute } from "next";
import { searchIndex } from "@/lib/nav";
import { blogPosts } from "@/lib/blog";
import { SITE_URL } from "@/lib/constants";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const locales = ["en", "fr", "ht", "es"];
  const localizedUrl = (locale: string, href: string) => {
    if (locale === "en") return `${SITE_URL}${href}`;
    const path = href === "/" ? "" : href.replace(/\/$/, "");
    return `${SITE_URL}/${locale}${path}/`;
  };
  const pages: MetadataRoute.Sitemap = searchIndex.flatMap((item) => {
    return locales.map((locale) => ({
      url: localizedUrl(locale, item.href),
      lastModified: new Date(),
      changeFrequency:
        item.href === "/" ? ("weekly" as const) : ("monthly" as const),
      priority: item.href === "/" ? 1 : 0.6,
      alternates:
        locale === "en"
          ? {
              languages: Object.fromEntries(
                locales.map((language) => [
                  language,
                  localizedUrl(language, item.href),
                ]),
              ),
            }
          : undefined,
    }));
  });

  const posts: MetadataRoute.Sitemap = blogPosts.flatMap((post) =>
    locales.map((locale) => ({
      url: localizedUrl(locale, `/blog/${post.slug}`),
      lastModified: new Date(post.date),
      changeFrequency: "yearly" as const,
      priority: 0.5,
    })),
  );

  return [...pages, ...posts];
}
