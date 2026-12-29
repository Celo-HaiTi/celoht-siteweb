import type { Metadata } from "next";
import Image from "next/image";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { LocalizedText } from "@/components/LocalizedText";
import { assetPath, SITE_URL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Media Kit",
  description:
    "Downloadable CeloHT logo in PNG and WebP formats, brand colors, and standard descriptions for press and content creators.",
  alternates: { canonical: "/media-kit" },
};

export default function MediaKitPage() {
  const logoFiles = [
    {
      label: "Download PNG logo",
      path: "/celoht-logo.png",
      filename: "celoht-logo.png",
    },
    {
      label: "Download WebP logo",
      path: "/celoht-logo.webp",
      filename: "celoht-logo.webp",
    },
  ];

  return (
    <>
      <Breadcrumbs items={[{ label: "Media Kit" }]} />
      <PageHero
        eyebrow="Media Kit"
        title="Logo, palette, and standard descriptions"
        lead="Everything a journalist or content creator needs to accurately represent CeloHT."
      />

      <Section eyebrow={<LocalizedText>Logo</LocalizedText>} title="">
        <div className="flex items-center gap-6 rounded-2xl border border-navy-700/15 p-6 dark:border-parchment-100/10">
          <Image
            src={assetPath("/celoht-logo.webp")}
            alt="CeloHT"
            width={96}
            height={96}
          />
          <div>
            <p className="max-w-md text-sm text-ink-soft dark:text-parchment-100/70">
              <LocalizedText>
                Use the logo unmodified, with adequate clear space. See our full
                logo usage policy in the flagship repository&rsquo;s
                documentation for what requires written permission.
              </LocalizedText>
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              {logoFiles.map(({ label, path, filename }) => (
                <a
                  key={path}
                  href={new URL(assetPath(path), SITE_URL).toString()}
                  download={filename}
                  className="inline-flex min-h-11 items-center rounded-md bg-gold-500 px-4 py-2.5 text-sm font-bold text-navy-950 transition-colors hover:bg-gold-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-300"
                >
                  <LocalizedText>{label}</LocalizedText>
                </a>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <Section
        eyebrow={<LocalizedText>Colors</LocalizedText>}
        title={<LocalizedText>Palette</LocalizedText>}
      >
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {[
            { name: "Navy", hex: "#0B1120" },
            { name: "Gold", hex: "#F5C842" },
            { name: "Forest", hex: "#2F6B4F" },
            { name: "Parchment", hex: "#F7F8FA" },
          ].map((color) => (
            <div
              key={color.hex}
              className="overflow-hidden rounded-xl border border-navy-700/15 dark:border-parchment-100/10"
            >
              <div className="h-16" style={{ backgroundColor: color.hex }} />
              <div className="p-3 text-sm">
                <p className="font-medium">
                  <LocalizedText>{color.name}</LocalizedText>
                </p>
                <p className="font-mono text-xs text-ink-soft dark:text-parchment-100/60">
                  {color.hex}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section
        eyebrow={<LocalizedText>Standard descriptions</LocalizedText>}
        title={<LocalizedText>For republication</LocalizedText>}
      >
        <div className="max-w-2xl space-y-4 text-sm text-ink-soft dark:text-parchment-100/70">
          <div>
            <p className="font-medium text-ink dark:text-parchment-100">
              <LocalizedText>Short (one sentence)</LocalizedText>
            </p>
            <p className="mt-1">
              <LocalizedText>
                CeloHT is a community-driven, open-source initiative built on
                the Celo ecosystem to expand financial inclusion in Haiti and
                the wider Caribbean.
              </LocalizedText>
            </p>
          </div>
          <div>
            <p className="font-medium text-ink dark:text-parchment-100">
              <LocalizedText>Medium (one paragraph)</LocalizedText>
            </p>
            <p className="mt-1">
              <LocalizedText>
                CeloHT combines financial education in Haitian Creole, a
                decentralized network of community agents, and environmental
                reforestation programs, all built on Celo, USDm, and
                Valora-compatible infrastructure. Founded by Johnny Dubic in
                Léogâne, Haiti, CeloHT permanently recognizes Johnny Dubic as
                its Founder in the project&apos;s historical and institutional
                record. CeloHT aims to make modern financial tools accessible to
                communities with limited access to traditional banking.
              </LocalizedText>
            </p>
          </div>
        </div>
      </Section>
    </>
  );
}
