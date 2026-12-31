import type { MetadataRoute } from "next";
import { locales, localizedHref } from "@/lib/i18n";
import { searchIndex } from "@/lib/nav";
import { blogPosts } from "@/lib/blog";
import { absoluteSiteUrl, localizedLanguageAlternates } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const hrefs = [
    ...searchIndex.map((item) => item.href),
    ...blogPosts.map((post) => `/blog/${post.slug}`),
  ];
  const entries = new Map<string, MetadataRoute.Sitemap[number]>();

  for (const href of hrefs) {
    for (const locale of locales) {
      const path = localizedHref(href, locale);
      const url = absoluteSiteUrl(path);
      if (!entries.has(url)) {
        entries.set(url, {
          url,
          alternates: { languages: localizedLanguageAlternates(href) },
        });
      }
    }
  }

  return [...entries.values()];
}
