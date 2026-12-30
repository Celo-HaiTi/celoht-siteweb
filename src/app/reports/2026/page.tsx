import type { Metadata } from "next";
import { Report2026 } from "./Report2026";
import { SITE_URL } from "@/lib/constants";

export const metadata: Metadata = {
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
    url: `${SITE_URL}/reports/2026`,
    type: "article",
  },
};

export default function YearEndReport2026() {
  const reportJsonLd = {
    "@context": "https://schema.org",
    "@type": "Report",
    name: "CeloHT 2026 Year-End Report: Building Digital Access, Education and Environmental Resilience from Haiti",
    url: `${SITE_URL}/reports/2026`,
    inLanguage: ["en", "fr", "ht", "es", "pt"],
    publisher: { "@type": "Organization", name: "Celo-HaiTi", url: SITE_URL },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(reportJsonLd) }}
      />
      <Report2026 />
    </>
  );
}
