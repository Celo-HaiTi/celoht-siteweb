import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ComponentType } from "react";
import {
  getLocalizedRouteKey,
  isLocale,
  locales,
  routeSlugs,
} from "@/lib/i18n";
import { localizedPageMetadata } from "@/lib/localized-seo";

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

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug?: string[] }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};
  return localizedPageMetadata(locale, slug);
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
