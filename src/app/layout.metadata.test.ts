import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import path from "node:path";
import { metadata } from "@/app/layout";

describe("application metadata branding", () => {
  const iconVersion = "20261231";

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

    expect(resolvedTitle).toBe(
      "CeloHT — Building the Future of Digital Access",
    );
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
          sizes: "16x16 32x32 48x48 256x256",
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
    expect(manifest.icons).toContainEqual(
      expect.objectContaining({
        src: `https://celoht.com/celoht-logo.png?v=${iconVersion}`,
        sizes: "512x512",
      }),
    );
    expect(serviceWorker).toContain('const CACHE_NAME = "celoht-static-v10"');
  });

  it("ships square CeloHT icon assets at Google-supported resolutions", () => {
    const ico = readFileSync(path.resolve(process.cwd(), "public/favicon.ico"));
    const icoCount = ico.readUInt16LE(4);
    const icoSizes = Array.from({ length: icoCount }, (_, index) => {
      const size = ico.readUInt8(6 + index * 16);
      return size || 256;
    });
    const logo = readFileSync(
      path.resolve(process.cwd(), "public/celoht-logo.png"),
    );

    expect(icoSizes).toContain(48);
    expect(icoSizes).toContain(256);
    expect(logo.readUInt32BE(16)).toBe(512);
    expect(logo.readUInt32BE(20)).toBe(512);
  });
});
