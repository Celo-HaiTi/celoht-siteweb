import { describe, expect, it } from "vitest";
import { localizedHref, switchLocalePath } from "@/lib/i18n";

describe("localized routes", () => {
  it("prefixes routes with the selected language", () => {
    expect(localizedHref("/about", "fr")).toBe("/fr/about");
    expect(localizedHref("/about", "ht")).toBe("/ht/about");
    expect(localizedHref("/about", "es")).toBe("/es/about");
    expect(localizedHref("/about", "en")).toBe("/about");
  });

  it("switches already localized paths without nesting locale prefixes", () => {
    expect(localizedHref("/fr/about", "ht")).toBe("/ht/about");
    expect(localizedHref("/es/about", "fr")).toBe("/fr/about");
    expect(localizedHref("/fr/about", "en")).toBe("/about");
  });

  it("preserves the English-only tree guide route while translating its locale", () => {
    expect(localizedHref("/en/reforestation/plant-a-tree", "en")).toBe(
      "/en/reforestation/plant-a-tree",
    );
    expect(localizedHref("/en/reforestation/plant-a-tree", "fr")).toBe(
      "/fr/reforestation/plant-a-tree",
    );
  });

  it("keeps the language when changing locales on a nested page", () => {
    expect(switchLocalePath("/fr/technology/architecture/", "es")).toBe(
      "/es/technology/architecture/",
    );
    expect(switchLocalePath("/ht/about/", "en")).toBe("/about/");
  });
});
