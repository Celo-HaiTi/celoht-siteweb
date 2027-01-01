import {
  absoluteSiteUrl,
  serializeJsonLd,
  withPageSocialMetadata,
} from "@/lib/seo";
import type { Metadata } from "next";
import { Report2026 } from "./Report2026";

export const metadata: Metadata = withPageSocialMetadata({
  title:
    "CeloHT 2026 Year-End Report: Building Digital Access, Education and Environmental Resilience from Haiti",
  description:
    "Our 2026 account of CeloHT's work in education, the Agent Network, reforestation, community support, and our priorities for 2027.",
  alternates: { canonical: "/reports/2026" },
  openGraph: {
    title:
      "CeloHT 2026 Year-End Report: Building Digital Access, Education and Environmental Resilience from Haiti",
    description:
      "We share our documented work, operational constraints, existing resources, and plans across CeloHT's three pillars.",
    url: absoluteSiteUrl("/reports/2026"),
    type: "article",
  },
});

export default function YearEndReport2026() {
  const reportJsonLd = {
    "@context": "https://schema.org",
    "@type": "Report",
    name: "CeloHT 2026 Year-End Report: Building Digital Access, Education and Environmental Resilience from Haiti",
    url: absoluteSiteUrl("/reports/2026"),
    inLanguage: ["en", "fr", "ht", "es", "pt-BR"],
    publisher: {
      "@type": "Organization",
      name: "Celo-HaiTi",
      url: absoluteSiteUrl("/"),
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(reportJsonLd) }}
      />
      <Report2026 />
    </>
  );
}
