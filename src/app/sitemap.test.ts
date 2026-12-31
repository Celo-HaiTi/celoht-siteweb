import { describe, expect, it } from "vitest";
import sitemap from "@/app/sitemap";

describe("sitemap", () => {
  it("uses unique production URLs and reciprocal locale alternates", () => {
    const entries = sitemap();
    const urls = entries.map((entry) => entry.url);

    expect(new Set(urls).size).toBe(urls.length);
    expect(urls.every((url) => url.startsWith("https://celoht.com/"))).toBe(
      true,
    );
    expect(urls.every((url) => !new URL(url).pathname.includes("//"))).toBe(
      true,
    );
    expect(urls).toContain("https://celoht.com/fr/a-propos/");
    expect(urls).toContain("https://celoht.com/pt/blog/escolher-celo/");
    expect(urls).not.toContain("https://celoht.com/en/about/");
    expect(urls).not.toContain("https://celoht.com/fr/about/");
    expect(
      entries.every(
        (entry) =>
          entry.lastModified === undefined &&
          entry.alternates?.languages?.["pt-BR"] !== undefined &&
          entry.alternates.languages["x-default"] !== undefined,
      ),
    ).toBe(true);
  });
});
