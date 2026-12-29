import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import path from "node:path";
import { metadata } from "@/app/layout";

describe("application metadata branding", () => {
  const iconVersion = "20261229";

  it("uses the official CeloHT logo and production URLs for browser and PWA assets", () => {
    const titleValue = metadata.title;
    const resolvedTitle =
      typeof titleValue === "string"
        ? titleValue
        : typeof titleValue === "object" &&
            titleValue !== null &&
            "default" in titleValue
          ? String(titleValue.default)
          : "";

    expect(resolvedTitle).toBe("CeloHT");
    expect(metadata.applicationName).toBe("CeloHT");

    const icons = metadata.icons as
      | {
          icon?: Array<{ url?: string }>;
          apple?: string;
          shortcut?: string;
        }
      | undefined;

    expect(metadata.manifest).toBe(
      `https://celoht.com/manifest.json?v=${iconVersion}`,
    );
    expect(icons?.icon).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          url: `https://celoht.com/favicon-32x32.png?v=${iconVersion}&s=32x32`,
        }),
        expect.objectContaining({
          url: `https://celoht.com/favicon-16x16.png?v=${iconVersion}&s=16x16`,
        }),
        expect.objectContaining({
          url: `https://celoht.com/favicon.ico?v=${iconVersion}`,
        }),
      ]),
    );
    expect(icons?.apple).toBe(
      `https://celoht.com/apple-touch-icon.png?v=${iconVersion}&s=180x180`,
    );
    expect(icons?.shortcut).toBe(
      `https://celoht.com/favicon-32x32.png?v=${iconVersion}&s=32x32`,
    );

    expect(JSON.stringify(metadata)).not.toContain("vercel");
    expect(JSON.stringify(metadata)).not.toContain("next.svg");
  });

  it("refreshes cached CeloHT icons for service workers and installed apps", () => {
    const manifest = JSON.parse(
      readFileSync(path.resolve(process.cwd(), "public/manifest.json"), "utf8"),
    ) as { icons: Array<{ src: string }> };
    const serviceWorker = readFileSync(
      path.resolve(process.cwd(), "public/sw.js"),
      "utf8",
    );

    expect(manifest.icons.every((icon) => icon.src.includes(iconVersion))).toBe(
      true,
    );
    expect(serviceWorker).toContain('const CACHE_NAME = "celoht-static-v9"');
  });
});
