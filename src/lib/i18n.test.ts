import { describe, expect, it } from "vitest";
import {
  getLocalizedRouteKey,
  localizedHref,
  routeSlugs,
  switchLocalePath,
} from "@/lib/i18n";

describe("localized routes", () => {
  it("translates page slugs into the selected language", () => {
    expect(localizedHref("/about", "fr")).toBe("/fr/a-propos");
    expect(localizedHref("/about", "ht")).toBe("/ht/sou-nou");
    expect(localizedHref("/about", "es")).toBe("/es/acerca-de");
    expect(localizedHref("/about", "en")).toBe("/about");
    expect(localizedHref("/technology/architecture", "fr")).toBe(
      "/fr/technologie/architecture",
    );
    expect(localizedHref("/blog/choosing-celo", "es")).toBe(
      "/es/blog/elegir-celo",
    );
  });

  it("switches localized paths and accepts legacy English slugs", () => {
    expect(localizedHref("/fr/a-propos", "ht")).toBe("/ht/sou-nou");
    expect(localizedHref("/es/acerca-de", "fr")).toBe("/fr/a-propos");
    expect(localizedHref("/fr/about", "en")).toBe("/about");
    expect(localizedHref("/fr/about", "fr")).toBe("/fr/a-propos");
  });

  it("preserves query strings and fragments while translating paths", () => {
    expect(localizedHref("/about?from=menu#story", "es")).toBe(
      "/es/acerca-de?from=menu#story",
    );
  });

  it("translates the tree guide and preserves its English route", () => {
    expect(localizedHref("/en/reforestation/plant-a-tree", "en")).toBe(
      "/en/reforestation/plant-a-tree",
    );
    expect(localizedHref("/en/reforestation/plant-a-tree", "fr")).toBe(
      "/fr/reboisement/planter-un-arbre",
    );
    expect(localizedHref("/ht/rebwazman/plante-yon-pye", "es")).toBe(
      "/es/reforestacion/plantar-un-arbol",
    );
  });

  it("keeps translated routes when changing locales on nested pages", () => {
    expect(switchLocalePath("/fr/technologie/architecture/", "es")).toBe(
      "/es/tecnologia/arquitectura/",
    );
    expect(switchLocalePath("/ht/sou-nou/", "en")).toBe("/about/");
    expect(switchLocalePath("/es/acerca-de?next=1", "fr")).toBe(
      "/fr/a-propos/?next=1",
    );
  });

  it("maps every localized slug back to one source route", () => {
    for (const [routeKey, slugs] of Object.entries(routeSlugs)) {
      for (const locale of ["en", "fr", "ht", "es"] as const) {
        expect(getLocalizedRouteKey(slugs[locale], locale)).toBe(routeKey);
      }
    }
  });
});
