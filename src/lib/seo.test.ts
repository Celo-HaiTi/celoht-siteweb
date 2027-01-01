import { describe, expect, it } from "vitest";
import { serializeJsonLd, withPageSocialMetadata } from "@/lib/seo";

describe("page SEO metadata", () => {
  it("escapes script-breaking characters in JSON-LD while preserving its data", () => {
    const value = { description: '</script><script>alert("x")</script>&' };
    const serialized = serializeJsonLd(value);

    expect(serialized).not.toContain("<");
    expect(serialized).not.toContain(">");
    expect(JSON.parse(serialized)).toEqual(value);
  });

  it("adds official translated hreflang URLs for English canonical pages", () => {
    const metadata = withPageSocialMetadata({
      title: "About",
      description: "About CeloHT.",
      alternates: { canonical: "/about" },
    });

    expect(metadata.alternates?.languages).toMatchObject({
      en: "https://celoht.com/about/",
      fr: "https://celoht.com/fr/a-propos/",
      ht: "https://celoht.com/ht/sou-nou/",
      es: "https://celoht.com/es/acerca-de/",
      "pt-BR": "https://celoht.com/pt/sobre/",
      "x-default": "https://celoht.com/about/",
    });
  });

  it("preserves explicit localized alternates", () => {
    const languages = {
      en: "https://celoht.com/en/reforestation/plant-a-tree/",
      "x-default": "https://celoht.com/en/reforestation/plant-a-tree/",
    };
    const metadata = withPageSocialMetadata({
      title: "Tree planting guide",
      description: "A practical planting guide.",
      alternates: {
        canonical: "https://celoht.com/en/reforestation/plant-a-tree/",
        languages,
      },
    });

    expect(metadata.alternates?.languages).toEqual(languages);
  });
});
