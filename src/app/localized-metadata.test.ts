import { describe, expect, it } from "vitest";
import { localizedPageMetadata } from "@/lib/localized-seo";

describe("localized SEO metadata", () => {
  it("sets the translated canonical, complete hreflang set, and page-specific social metadata", () => {
    const metadata = localizedPageMetadata("fr", ["a-propos"]);
    const languages = metadata.alternates?.languages;

    expect(metadata.alternates?.canonical).toBe(
      "https://celoht.com/fr/a-propos/",
    );
    expect(languages).toMatchObject({
      en: "https://celoht.com/about/",
      fr: "https://celoht.com/fr/a-propos/",
      ht: "https://celoht.com/ht/sou-nou/",
      es: "https://celoht.com/es/acerca-de/",
      "pt-BR": "https://celoht.com/pt/sobre/",
      "x-default": "https://celoht.com/about/",
    });
    expect(metadata.openGraph).toMatchObject({
      url: "https://celoht.com/fr/a-propos/",
    });
    expect(metadata.twitter?.description).toBe(metadata.description);
    expect(metadata.robots).toBeUndefined();
  });

  it("marks English-prefix and legacy localized-slug aliases noindex", () => {
    expect(localizedPageMetadata("en", ["about"]).robots).toEqual({
      index: false,
      follow: true,
    });
    expect(localizedPageMetadata("fr", ["about"]).robots).toEqual({
      index: false,
      follow: true,
    });
  });
});
