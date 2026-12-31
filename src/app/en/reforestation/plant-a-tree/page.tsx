import type { Metadata } from "next";
import { TreePlantingGuide } from "@/components/TreePlantingGuide";
import {
  absoluteSiteUrl,
  localizedLanguageAlternates,
  withPageSocialMetadata,
} from "@/lib/seo";

const route = "/en/reforestation/plant-a-tree";

export const metadata: Metadata = withPageSocialMetadata({
  title: "How to Plant and Grow a Tree",
  description:
    "A practical guide to choosing, planting, protecting, and monitoring a young tree through establishment.",
  alternates: {
    canonical: absoluteSiteUrl(route),
    languages: localizedLanguageAlternates(route),
  },
  openGraph: {
    title: "How to Plant and Grow a Tree",
    description:
      "A practical guide to planting, protecting, and monitoring a young tree.",
    url: absoluteSiteUrl(route),
    images: [
      {
        url: absoluteSiteUrl("/celoht-logo.png", false),
        alt: "Official CeloHT logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "How to Plant and Grow a Tree",
    description:
      "A practical guide to planting, protecting, and monitoring a young tree.",
    images: [absoluteSiteUrl("/celoht-logo.png", false)],
  },
});

export default function PlantATreePage() {
  return <TreePlantingGuide />;
}
