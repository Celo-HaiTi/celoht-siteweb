import type { Metadata } from "next";
import { Report2026 } from "./Report2026";
import { SITE_URL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "CeloHT 2026 Year-End Report",
  description:
    "CeloHT's 2026 year-end report on education, the Agent Network, reforestation, community engagement, dApp testing, and 2027 priorities.",
  alternates: { canonical: "/reports/2026" },
  openGraph: {
    title:
      "CeloHT 2026 Year-End Report: Building Digital Access, Education and Environmental Resilience from Haiti",
    description:
      "A transparent account of 2026 activity and 2027 priorities across CeloHT's three pillars.",
    url: `${SITE_URL}/reports/2026`,
    type: "article",
  },
};

export default function YearEndReport2026() {
  const reportJsonLd = {
    "@context": "https://schema.org",
    "@type": "Report",
    name: "CeloHT 2026 Year-End Report",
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
