import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ComponentType } from "react";
import {
  getLocalizedRouteKey,
  isLocale,
  locales,
  routeSlugs,
  translateText,
} from "@/lib/i18n";
import { searchIndex } from "@/lib/nav";

import HomePage from "@/app/page";
import AboutPage from "@/app/about/page";
import AccessibilityPage from "@/app/accessibility/page";
import AgentNetworkPage from "@/app/agent-network/page";
import AgentsPage from "@/app/agents/page";
import BlogPage from "@/app/blog/page";
import BrandIdentityPage from "@/app/brand-identity/page";
import CodeOfConductPage from "@/app/code-of-conduct/page";
import CommunityPage from "@/app/community/page";
import ContactPage from "@/app/contact/page";
import CookiesPage from "@/app/cookies/page";
import DappDeploymentPage from "@/app/dapp/deployment/page";
import DappPage from "@/app/dapp/page";
import DappServicesPage from "@/app/dapp/services/page";
import DocsPage from "@/app/docs/page";
import DocumentationPage from "@/app/documentation/page";
import DonatePage from "@/app/donate/page";
import EducationPage from "@/app/education/page";
import FAQPage from "@/app/faq/page";
import FundingPage from "@/app/funding/page";
import GovernancePage from "@/app/governance/page";
import HistoryPage from "@/app/history/page";
import ImpactPage from "@/app/impact/page";
import MediaKitPage from "@/app/media-kit/page";
import MissionPage from "@/app/mission/page";
import NewsPage from "@/app/news/page";
import NoTokenPolicyPage from "@/app/no-token-policy/page";
import OpenSourcePage from "@/app/open-source/page";
import PartnersPage from "@/app/partners/page";
import PrivacyPage from "@/app/privacy/page";
import ProjectVisionPage from "@/app/project-vision/page";
import ProjectsPage from "@/app/projects/page";
import ReforestationPage from "@/app/reforestation/page";
import ResearchPage from "@/app/research/page";
import RoadmapPage from "@/app/roadmap/page";
import SecurityPage from "@/app/security/page";
import SecurityRisksPage from "@/app/security/risks/page";
import SupportPage from "@/app/support/page";
import TechnologyArchitecturePage from "@/app/technology/architecture/page";
import TechnologyPage from "@/app/technology/page";
import SmartContractsPage from "@/app/technology/smart-contracts/page";
import TermsPage from "@/app/terms/page";
import FinancialTransparencyPage from "@/app/transparency/financial/page";
import OnChainTransparencyPage from "@/app/transparency/on-chain/page";
import TransparencyPage from "@/app/transparency/page";
import ValuesPage from "@/app/values/page";
import VisionPage from "@/app/vision/page";
import PlantATreePage from "@/app/en/reforestation/plant-a-tree/page";
import ChoosingCeloPost from "@/app/blog/choosing-celo/page.mdx";
import ReforestationPost from "@/app/blog/reforestation-as-infrastructure/page.mdx";
import EducationPost from "@/app/blog/why-education-comes-first/page.mdx";
import YearEndReport2026 from "@/app/reports/2026/page";

const pages: Record<string, ComponentType> = {
  "": HomePage,
  about: AboutPage,
  accessibility: AccessibilityPage,
  "agent-network": AgentNetworkPage,
  agents: AgentsPage,
  blog: BlogPage,
  "blog/choosing-celo": ChoosingCeloPost,
  "blog/reforestation-as-infrastructure": ReforestationPost,
  "blog/why-education-comes-first": EducationPost,
  "brand-identity": BrandIdentityPage,
  "code-of-conduct": CodeOfConductPage,
  community: CommunityPage,
  contact: ContactPage,
  cookies: CookiesPage,
  "dapp/deployment": DappDeploymentPage,
  dapp: DappPage,
  "dapp/services": DappServicesPage,
  docs: DocsPage,
  documentation: DocumentationPage,
  donate: DonatePage,
  education: EducationPage,
  "reforestation/plant-a-tree": PlantATreePage,
  faq: FAQPage,
  funding: FundingPage,
  governance: GovernancePage,
  history: HistoryPage,
  impact: ImpactPage,
  "media-kit": MediaKitPage,
  mission: MissionPage,
  news: NewsPage,
  "no-token-policy": NoTokenPolicyPage,
  "open-source": OpenSourcePage,
  partners: PartnersPage,
  privacy: PrivacyPage,
  "project-vision": ProjectVisionPage,
  projects: ProjectsPage,
  reforestation: ReforestationPage,
  research: ResearchPage,
  roadmap: RoadmapPage,
  security: SecurityPage,
  "security/risks": SecurityRisksPage,
  support: SupportPage,
  "technology/architecture": TechnologyArchitecturePage,
  technology: TechnologyPage,
  "technology/smart-contracts": SmartContractsPage,
  terms: TermsPage,
  "transparency/financial": FinancialTransparencyPage,
  "transparency/on-chain": OnChainTransparencyPage,
  transparency: TransparencyPage,
  values: ValuesPage,
  vision: VisionPage,
  "reports/2026": YearEndReport2026,
};

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    Object.entries(routeSlugs).flatMap(([routeKey, slugs]) => {
      const localizedSlug = slugs[locale];
      const routeAliases = new Set([localizedSlug, routeKey]);
      return [...routeAliases].map((slug) => ({
        locale,
        slug: slug ? slug.split("/") : [],
      }));
    }),
  );
}

const localizedDescriptions = {
  en: "CeloHT is an open-source Web3 initiative rooted in Haiti, focused on financial inclusion, education, and practical digital access.",
  fr: "CeloHT est une initiative Web3 open source ancrée en Haïti, axée sur l’inclusion financière, l’éducation et l’accès numérique concret.",
  ht: "CeloHT se yon inisyativ Web3 sous louvri ki soti an Ayiti, ki konsantre sou enklizyon finansye, edikasyon ak aksè dijital pratik.",
  es: "CeloHT es una iniciativa Web3 de código abierto arraigada en Haití, centrada en la inclusión financiera, la educación y el acceso digital práctico.",
  pt: "CeloHT é uma iniciativa Web3 de código aberto baseada no Haiti, voltada à inclusão financeira, à educação e ao acesso digital prático.",
} as const;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug?: string[] }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};

  const routeKey = getLocalizedRouteKey(slug?.join("/") ?? "", locale);
  const englishSlug =
    routeKey === undefined ? undefined : routeSlugs[routeKey].en;
  const routePath = englishSlug ? `/${englishSlug}` : "/";
  const searchResult =
    routeKey === undefined
      ? undefined
      : searchIndex.find((item) => {
          const itemPath =
            item.href.replace(/^\/en(?=\/)/, "").replace(/\/$/, "") || "/";
          return itemPath === routePath;
        });
  const sourceTitle =
    searchResult?.label ?? (routeKey?.startsWith("blog/") ? "Blog" : "CeloHT");
  const title = translateText(sourceTitle, locale);
  const description = localizedDescriptions[locale];

  return {
    title,
    description,
    openGraph: { title, description },
    twitter: { title, description },
  };
}

export default async function LocalizedPage({
  params,
}: {
  params: Promise<{ locale: string; slug?: string[] }>;
}) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();

  const key = slug?.join("/") ?? "";
  const routeKey = getLocalizedRouteKey(key, locale);
  const Page = routeKey !== undefined ? pages[routeKey] : undefined;
  if (!Page) notFound();

  return <Page />;
}
