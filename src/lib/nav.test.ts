import { describe, expect, it } from "vitest";
import {
  getSearchableText,
  normalizeSearchText,
  searchIndex,
  primaryNav,
} from "@/lib/nav";

describe("navigation data", () => {
  it("every searchIndex entry has a non-empty label and a leading-slash href", () => {
    for (const item of searchIndex) {
      expect(item.label.length).toBeGreaterThan(0);
      expect(item.href.startsWith("/")).toBe(true);
    }
  });

  it("has no duplicate hrefs in the search index", () => {
    const hrefs = searchIndex.map((item) => item.href);
    expect(new Set(hrefs).size).toBe(hrefs.length);
  });

  it("every primaryNav item also appears in the searchIndex", () => {
    const searchHrefs = new Set(searchIndex.map((item) => item.href));
    for (const item of primaryNav) {
      expect(searchHrefs.has(item.href)).toBe(true);
    }
  });

  it("matches education in English, French, Creole, and Spanish", () => {
    const education = searchIndex.find((item) => item.href === "/education");
    expect(education).toBeDefined();
    const searchable = getSearchableText(education!);
    expect(searchable).toContain(normalizeSearchText("education"));
    expect(searchable).toContain(normalizeSearchText("éducation"));
    expect(searchable).toContain(normalizeSearchText("edukasyon"));
    expect(searchable).toContain(normalizeSearchText("educación"));
  });

  it("matches reforestation translations", () => {
    const reforestation = searchIndex.find(
      (item) => item.href === "/reforestation",
    );
    expect(reforestation).toBeDefined();
    const searchable = getSearchableText(reforestation!);
    expect(searchable).toContain(normalizeSearchText("reboisement"));
    expect(searchable).toContain(normalizeSearchText("rebwa"));
    expect(searchable).toContain(normalizeSearchText("reforestación"));
  });
});
