"use client";

import { usePathname } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { CTASection } from "@/components/CTASection";
import { getLocaleFromPathname, type Locale } from "@/lib/i18n";

const translations: Record<Locale, Record<string, string>> = {
  en: {},
  fr: {
    "2026 Report": "Rapport 2026",
    "CeloHT 2026 Year-End Report: Building Digital Access, Education and Environmental Resilience from Haiti":
      "Rapport de fin d’année 2026 de CeloHT : renforcer l’accès numérique, l’éducation et la résilience environnementale depuis Haïti",
    "A dated account of documented community activity, technical testing, Academy development, and the work remaining before CeloHT can describe itself as operational at larger scale.":
      "Une présentation datée des activités communautaires documentées, des essais techniques, du développement de l’Academy et du travail restant avant que CeloHT puisse être présenté comme opérationnel à grande échelle.",
    "Report contents": "Sommaire du rapport",
    Contents: "Sommaire",
    Section: "Section",
    Date: "Date",
    "Evidence status": "Statut des preuves",
    "Continue with the 2027 roadmap": "Continuer avec la feuille de route 2027",
    "See completed work, ongoing development, objectives, and conditional plans.":
      "Voir les activités terminées, les développements en cours, les objectifs et les plans conditionnels.",
  },
  ht: {
    "2026 Report": "Rapò 2026",
    "CeloHT 2026 Year-End Report: Building Digital Access, Education and Environmental Resilience from Haiti":
      "Rapò Fen Ane 2026 CeloHT: Bati Aksè Dijital, Edikasyon ak Rezilyans Anviwonmantal depi an Ayiti",
    "A dated account of documented community activity, technical testing, Academy development, and the work remaining before CeloHT can describe itself as operational at larger scale.":
      "Yon kont ki gen dat sou angajman kominotè, tès teknik, devlopman Academy ak travay ki rete.",
    "Report contents": "Kontni rapò a",
    Contents: "Kontni",
    Section: "Seksyon",
    Date: "Dat",
    "Evidence status": "Estati prèv",
    "Continue with the 2027 roadmap": "Kontinye ak fey wout 2027",
    "See completed work, ongoing development, objectives, and conditional plans.":
      "Wè travay ki fini, devlopman k ap kontinye, objektif ak plan kondisyonèl.",
  },
  es: {
    "2026 Report": "Informe 2026",
    "CeloHT 2026 Year-End Report: Building Digital Access, Education and Environmental Resilience from Haiti":
      "Informe de cierre de 2026 de CeloHT: construcción de acceso digital, educación y resiliencia ambiental desde Haití",
    "A dated account of documented community activity, technical testing, Academy development, and the work remaining before CeloHT can describe itself as operational at larger scale.":
      "Un informe fechado de actividad comunitaria documentada, pruebas técnicas, desarrollo de la Academy y trabajo pendiente.",
    "Report contents": "Contenido del informe",
    Contents: "Contenido",
    Section: "Sección",
    Date: "Fecha",
    "Evidence status": "Estado de la evidencia",
    "Continue with the 2027 roadmap": "Continuar con la hoja de ruta 2027",
    "See completed work, ongoing development, objectives, and conditional plans.":
      "Consulte el trabajo completado, el desarrollo en curso, los objetivos y los planes condicionados.",
    "View roadmap": "Ver hoja de ruta",
    "Review transparency": "Revisar transparencia",
  },
  pt: {
    "2026 Report": "Relatório 2026",
    "CeloHT 2026 Year-End Report: Building Digital Access, Education and Environmental Resilience from Haiti":
      "Relatório de fim de ano 2026 da CeloHT: construindo acesso digital, educação e resiliência ambiental a partir do Haiti",
    "A dated account of documented community activity, technical testing, Academy development, and the work remaining before CeloHT can describe itself as operational at larger scale.":
      "Um relato datado das atividades comunitárias documentadas, testes técnicos, desenvolvimento da Academy e trabalho restante.",
    "Report contents": "Sumário do relatório",
    Contents: "Sumário",
    Section: "Seção",
    Date: "Data",
    "Evidence status": "Status da evidência",
    "Continue with the 2027 roadmap": "Continuar com o roteiro de 2027",
    "See completed work, ongoing development, objectives, and conditional plans.":
      "Veja o trabalho concluído, o desenvolvimento em curso, os objetivos e os planos condicionais.",
    "View roadmap": "Ver roteiro",
    "Review transparency": "Revisar transparência",
  },
};

function text(key: string, locale: Locale) {
  return translations[locale]?.[key] ?? key;
}

export function Report2026() {
  const locale = getLocaleFromPathname(usePathname());
  const title =
    "CeloHT 2026 Year-End Report: Building Digital Access, Education and Environmental Resilience from Haiti";

  const sections: Array<{
    eyebrow: string;
    title: string;
    paragraphs: string[];
    evidenceItems?: Array<{
      category: string;
      description: string;
      date?: string;
      evidenceStatus:
        | "Verified public evidence"
        | "Verified repository evidence"
        | "Self-reported / internal record";
      href?: string;
      linkLabel?: string;
    }>;
  }> = [
    {
      eyebrow: "1",
      title: "Executive Summary",
      paragraphs: [
        "Reporting cutoff: December 28, 2026. This report separates completed and documented activities from ongoing development, technical testing, proposals, and future plans.",
        "CeloHT documented community guidance and Agent Network participation, maintained its Léogâne reforestation foundation, developed CeloHT Academy, and advanced dApp work toward Celo Sepolia Testnet. These activities do not establish fully established operations, a mainnet product, or independently measured impact.",
        "The pillars of Education, Agent Network, and Reforestation continue to guide the work. Quantitative claims are limited to figures with a documented source or identified internal record.",
      ],
    },
    {
      eyebrow: "2",
      title: "About CeloHT",
      paragraphs: [
        "Celo-HaiTi is the official organization name and CeloHT is the project name. CeloHT is an open-source, Haiti-rooted initiative within the Celo ecosystem.",
        "Its focus includes blockchain education and digital literacy, financial inclusion and digital payment access, Community and Agent Network development, entrepreneurship and practical technology adoption, and environmental sustainability and reforestation.",
        "CeloHT is not an investment platform, token project, or speculative financial product. It follows the official No Token Policy.",
        "Official links: Website https://celoht.com/; dApp https://app.celoht.com/; GitHub https://github.com/Celo-HaiTi; Medium https://medium.com/@celoht3/; Contact hello@celoht.com.",
      ],
    },
    {
      eyebrow: "3",
      title: "Mission and Strategic Priorities",
      paragraphs: [
        "CeloHT prioritizes practical, community-centered access to financial knowledge and digital tools while preserving clear boundaries between education, participation, testing, and verified impact.",
        "Strategic priorities include responsible community education and digital-literacy support, development of a voluntary community support network, a credible Léogâne reforestation pilot, transparent technical testing, and evidence-based reporting.",
      ],
    },
    {
      eyebrow: "4",
      title: "Education",
      paragraphs: [
        "Education remained the entry point to CeloHT’s community work. Guidance covered financial literacy, digital-wallet understanding, wallet security, peer-to-peer transfers, family remittance practices, and responsible use of digital payment tools.",
        "The education program is community-oriented and distinct from academic accreditation. Course structures and learning materials may continue to improve through professional linguistic and academic review.",
      ],
    },
    {
      eyebrow: "5",
      title: "Agent Network",
      paragraphs: [
        "The initial Agent Network cohort included 38 participants: 23 in Haiti and 15 in the diaspora. Year-end internal participation tracking identified 9 active contributors: 1 in Haiti, 1 in Brazil, 3 in Chile, and 4 in the United States.",
        "Initial participation and year-end active contribution are separate measures. Participation was voluntary and unpaid. Insecurity, violence, displacement, and difficult operating conditions in Haiti affected participation.",
        "This community engagement should not be described as a fully operational or commercially mature Agent Network. Development and responsible expansion remain ongoing.",
      ],
    },
    {
      eyebrow: "6",
      title: "Reforestation",
      paragraphs: [
        "CeloHT’s reforestation pillar is active, with a pilot focused on Léogâne. A public CeloHT Facebook post dated June 11, 2026 documented an existing tree nursery. Photographs showed seedlings and prepared planting areas.",
        "The nursery is an existing foundation and resource for the pilot, not merely a future plan. The report does not estimate trees planted, seedlings, species, hectares restored, survival rates, or environmental impact because those records were not provided.",
        "Irrigation and water access remain practical constraints. A planting activity is planned for April 12, 2027; it is a future planned activity and was not completed in 2026.",
      ],
    },
    {
      eyebrow: "7",
      title: "Community Engagement and Digital Financial Access",
      paragraphs: [
        "Approximately 472 people received guidance or assistance related to Valora and MiniPay, digital wallets, peer-to-peer transfers, family remittances, digital payment access, and informal local cash-reception practices.",
        "This approximate figure represents educational support and practical guidance. It does not represent CeloHT dApp users, verified wallet holders, customers, or blockchain transactions.",
        "Informal cash reception was an arrangement involving participating community members and local conditions. It was not an official cash-out service operated by CeloHT, Valora, or MiniPay. It should not be described as guaranteed, institutionally operated, or independently verified.",
      ],
    },
    {
      eyebrow: "8",
      title: "dApp Development and Technical Progress",
      paragraphs: [
        "The previous Demo phase has permanently ended. The dApp is transitioning toward Celo Sepolia Testnet rather than maintaining a parallel Demo Mode.",
        "The official dApp is https://app.celoht.com/. The target network is Celo Sepolia Testnet, Chain ID 11142220.",
        "The December 19, 2026 technical audit separately recorded 141 automated tests passed, 14 browser E2E tests passed, lint and TypeScript checks passed, a custom-domain build passed, the dApp endpoint returned HTTP 200, Celo Sepolia Chain ID verification, and deployed contract bytecode checks.",
        "The December 20, 2026 Academy completion record separately recorded 148 automated tests passed, lint and TypeScript checks passed, a custom-domain build passed, and 93 static routes generated. The 141 and 148-test records are not one combined suite.",
        "These checks establish interface availability and selected build, test, network-read, or bytecode results only. They do not independently prove wallet signing, state-changing transactions, live database persistence, complete RLS verification, backend reliability, certificate issuance, or mainnet readiness.",
        "Backend/API HTTP 503 was reported on December 19 due to an unavailable rateLimitStore. This report does not claim that the issue remains unresolved or was fixed on December 28 without current live-service or repository evidence.",
      ],
    },
    {
      eyebrow: "9",
      title: "CeloHT Academy",
      paragraphs: [
        "CeloHT Academy supports five language options: Haitian Creole, English, Spanish, French, and Brazilian Portuguese. Language-selector availability does not establish professional translation or academic approval.",
        "The December 20 audit recorded 60 courses, 12 categories, 3,640 lesson positions per language, and 18,200 language-position entries across five languages. These are course and lesson positions, not 18,200 completed, reviewed, or published lessons.",
        "The audit found 0 of 60 courses passing the complete content publication audit, 0 courses declaring complete professional translation, 0 courses declaring professional review, and 0 academically approved and published lesson pages. Generated or fallback content was present.",
        "Technical development and academic/content readiness are separate dimensions. Draft or generated lesson positions should not be marketed as completed academic content. No certificate issuance or operational certificate system is claimed.",
        "Technical records show 148 automated tests passed and 93 static routes generated on December 20. This is separate from the December 19 dApp verification record.",
      ],
    },
    {
      eyebrow: "10",
      title: "Challenges and Lessons Learned",
      paragraphs: [
        "Difficult operating conditions, insecurity, and displacement affected community participation. Backend reliability and the reported unavailable rateLimitStore require evidence-based follow-up before broader testing.",
        "The year reinforced the need to distinguish informal community accompaniment from formal financial or infrastructure operations, and to avoid treating testnet interface checks or automated tests as proof of database persistence, signing, transactions, or mainnet readiness.",
      ],
    },
    {
      eyebrow: "11",
      title: "Transparency and Accountability",
      paragraphs: [
        "CeloHT reports completed activity, existing infrastructure, community engagement, technical testing, ongoing development, and future objectives separately. Public claims identify evidence and status.",
        "The published governance framework distinguishes proposal, public review, collective decision, documented outcome, and implementation. Johnny Dubic is permanently recognized as Founder, not CEO. Founder recognition does not create ownership, voting rights, a Governance Council seat, veto power, or unilateral authority.",
        "The Governance Council is not assumed to be formally constituted from this report alone. Any council or other governance authority must derive from the published collective process.",
        "The report body is published in English. Navigation and interface labels may use supported interface languages, but that localization does not mean the complete report body has been professionally translated or reviewed.",
      ],
    },
    {
      eyebrow: "12",
      title: "2027 Strategic Priorities",
      paragraphs: [
        "Planned priorities include improving dApp reliability, determining the current backend infrastructure status, advancing Sepolia verification, improving CeloHT Academy content quality, completing professional linguistic review and academic review, and expanding responsible community testing.",
        "CeloHT plans to continue developing the Agent Network, supporting the Léogâne reforestation pilot, addressing irrigation and water access, seeking institutional and financial partnerships, and improving transparency and impact measurement.",
        "These priorities are planned activities, not completed 2026 achievements.",
      ],
    },
    {
      eyebrow: "13",
      title: "Partnerships and Opportunities",
      paragraphs: [
        "FreClean — Strategic Ecosystem Collaboration: FreClean is an independent Haiti-based cleaning services and household-care products business founded in Léogâne on April 16, 2025. Its activities include professional cleaning services, cleaning essentials, room fragrances, household-care products, and local entrepreneurship opportunities.",
        "The relationship between CeloHT and FreClean represents an opportunity to connect open-source digital infrastructure with practical commercial activity, including digital payment access, technology integration, and entrepreneurship. FreClean maintains its own business identity, operations, and development roadmap. It is not a CeloHT subsidiary, department, or governance entity.",
        "CeloHT’s formal partnership classification remains Strategic Collaborator (Prospective), subject to the organization’s partnership approval and Public Partnership Registry requirements. FreClean’s own website may describe CeloHT as a payment-services partner; that description is acknowledged as a practical relationship, not evidence of an upgrade in CeloHT’s formal classification.",
        "Danmante is a separate open-source digital healthcare platform that connects patients with licensed nurses and certified pharmacies, with jurisdiction-aware services. The official website is https://danmmante.com/ and its GitHub organization is https://github.com/Danmante. It is not a CeloHT department or subsidiary, and this report does not claim that every service is fully operational.",
        "No partnership or funding is inferred from an opportunity. Existing or future collaboration is identified only where supported by documented approval and public registry evidence.",
      ],
    },
    {
      eyebrow: "14",
      title: "Conclusion",
      paragraphs: [
        "CeloHT’s 2026 work established foundations across education, community support, environmental infrastructure, and testnet development. The project enters 2027 with meaningful work to complete and clear responsibilities for evidence, reliability, and transparency.",
        "The 2027 objective is not to imply immediate scale or operational maturity, but to improve the quality and verifiability of work while strengthening local trust and institutional relationships.",
      ],
    },
    {
      eyebrow: "15",
      title: "Evidence and Verification Register",
      paragraphs: [
        "This register identifies the public or repository evidence available for the report as of December 28, 2026. “Verified public evidence” means a public source can support the statement; “verified repository evidence” means it is supported by this repository or its cited source; “self-reported / internal record” means the report is based on a statement or record that has not been independently published through a public audit source.",
        "Absence from this register does not prove that an activity or capability does not exist. It means the report does not claim it as independently verified.",
      ],
      evidenceItems: [
        {
          category: "1. Official organizational documentation",
          description:
            "Canonical identity, mission, pillars, No Token Policy, founder role, governance hierarchy, and the distinction between planned and operational status.",
          evidenceStatus: "Verified repository evidence",
          href: "https://github.com/Celo-HaiTi/celoht-siteweb/blob/main/CANONICAL_TRUTH.md",
          linkLabel: "CANONICAL_TRUTH.md",
        },
        {
          category: "1. Official organizational documentation",
          description:
            "Published governance model: collective decision-making, proposal and decision distinction, and Founder status without unilateral authority.",
          evidenceStatus: "Verified repository evidence",
          href: "https://github.com/Celo-HaiTi/celoht-siteweb/blob/main/GOVERNANCE.md",
          linkLabel: "GOVERNANCE.md",
        },
        {
          category: "2. GitHub repositories and source-code records",
          description:
            "Official Celo-HaiTi organization, flagship repository, website repository, dApp repository, and smart-contract repository references.",
          evidenceStatus: "Verified public evidence",
          href: "https://github.com/Celo-HaiTi",
          linkLabel: "Celo-HaiTi GitHub organization",
        },
        {
          category: "2. GitHub repositories and source-code records",
          description:
            "The website source proves static-export implementation and public documentation, while the external dApp repository is the evidence source for dApp and wallet functionality.",
          date: "Repository available as of December 28, 2026",
          evidenceStatus: "Verified public evidence",
          href: "https://github.com/Celo-HaiTi/celoht-dapp",
          linkLabel: "celoht-dapp",
        },
        {
          category: "3. Technical test and build results",
          description:
            "December 19 record: 141 automated tests and 14 browser E2E tests passed; lint and TypeScript passed; custom-domain build passed.",
          date: "December 19, 2026",
          evidenceStatus: "Self-reported / internal record",
        },
        {
          category: "3. Technical test and build results",
          description:
            "December 20 Academy completion record: 148 automated tests passed; lint and TypeScript passed; custom-domain build passed; 93 static routes generated.",
          date: "December 20, 2026",
          evidenceStatus: "Self-reported / internal record",
        },
        {
          category: "4. dApp and blockchain verification",
          description:
            "Public dApp interface endpoint and Celo Sepolia Testnet configuration; Chain ID 11142220.",
          evidenceStatus: "Verified public evidence",
          href: "https://app.celoht.com/",
          linkLabel: "Official dApp",
        },
        {
          category: "4. dApp and blockchain verification",
          description:
            "December 19 read-only network and contract bytecode checks. These do not establish wallet signing or state-changing transactions.",
          date: "December 19, 2026",
          evidenceStatus: "Self-reported / internal record",
        },
        {
          category: "5. Community engagement documentation",
          description:
            "The 472 guidance/accompaniment figure is a community reporting estimate. It excludes dApp users, verified wallet holders, customers, and transactions.",
          evidenceStatus: "Self-reported / internal record",
        },
        {
          category: "6. Agent Network records",
          description:
            "Initial cohort: 38 participants (23 Haiti, 15 diaspora). Year-end active contributors: 9 (1 Haiti, 1 Brazil, 3 Chile, 4 United States). Participation was voluntary and unpaid.",
          evidenceStatus: "Self-reported / internal record",
        },
        {
          category: "7. Reforestation documentation",
          description:
            "Public CeloHT Facebook post documenting an existing nursery with seedlings and prepared planting areas.",
          date: "June 11, 2026",
          evidenceStatus: "Verified public evidence",
        },
        {
          category: "7. Reforestation documentation",
          description:
            "April 12, 2027 planting activity is a future planned milestone, not a completed 2026 activity.",
          date: "Planned for April 12, 2027",
          evidenceStatus: "Self-reported / internal record",
        },
        {
          category: "8. Academy content and academic-review status",
          description:
            "December 20 audit: 60 courses, 12 categories, 3,640 lesson positions per language, and 18,200 language-position entries. None of the 60 courses passed the complete publication audit.",
          date: "December 20, 2026",
          evidenceStatus: "Self-reported / internal record",
        },
        {
          category: "8. Academy content and academic-review status",
          description:
            "Five language options are recorded as supported, but the audit recorded no course declaring complete professional translation or professional review and no academically approved and published lesson pages.",
          evidenceStatus: "Self-reported / internal record",
        },
        {
          category: "9. Partnership documentation",
          description:
            "FreClean is identified as Strategic Collaborator (Prospective) in the applicable partnership classification. No public Partnership Registry change is represented as evidence of an upgrade.",
          evidenceStatus: "Self-reported / internal record",
          href: "https://freclean.com/",
          linkLabel: "FreClean official website",
        },
        {
          category: "9. Partnership documentation",
          description:
            "FreClean is an independent Haiti-based cleaning services and household-care products business founded in Léogâne on April 16, 2025.",
          date: "Founded April 16, 2025",
          evidenceStatus: "Verified public evidence",
          href: "https://freclean.com/",
          linkLabel: "FreClean official website",
        },
        {
          category: "9. Partnership documentation",
          description:
            "Danmante is a separate open-source digital healthcare platform connecting patients with licensed nurses and certified pharmacies. Jurisdiction-aware service status is not represented as fully operational without evidence.",
          evidenceStatus: "Verified public evidence",
          href: "https://danmmante.com/",
          linkLabel: "Danmante official website",
        },
        {
          category: "10. Planned activities and future milestones",
          description:
            "The 2027 roadmap remains conditional: dApp reliability, backend follow-up, Sepolia verification, Academy review, responsible Agent Network development, and Léogâne reforestation work.",
          evidenceStatus: "Verified repository evidence",
          href: "https://celoht.com/roadmap",
          linkLabel: "CeloHT roadmap",
        },
      ],
    },
  ];

  return (
    <>
      <Breadcrumbs items={[{ label: text("2026 Report", locale) }]} />
      <PageHero
        eyebrow={text("2026 Report", locale)}
        title={text(title, locale)}
        lead={text(
          "A dated account of documented community activity, technical testing, Academy development, and the work remaining before CeloHT can describe itself as operational at larger scale.",
          locale,
        )}
        tone="gold"
      />
      <Section>
        <div className="grid gap-8 lg:grid-cols-[13rem_minmax(0,1fr)]">
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <nav
              aria-label={text("Report contents", locale)}
              className="rounded-2xl border border-navy-700/15 p-4"
            >
              <p className="font-mono text-[0.62rem] uppercase tracking-[0.16em] text-gold-800">
                {text("Contents", locale)}
              </p>
              <ol className="mt-3 space-y-2 text-sm">
                {sections.map((section) => (
                  <li key={section.title}>
                    <a
                      className="block text-ink-soft hover:text-gold-800"
                      href={`#section-${section.eyebrow}`}
                    >
                      {section.eyebrow}. {section.title}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </aside>
          <div className="space-y-6">
            {sections.map((section) => (
              <article
                id={`section-${section.eyebrow}`}
                key={section.title}
                className="scroll-mt-28 rounded-2xl border border-navy-700/12 bg-white p-6 sm:p-8"
              >
                <p className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-gold-800">
                  {text("Section", locale)} {section.eyebrow}
                </p>
                <h2 className="mt-3 font-display text-2xl font-semibold sm:text-3xl">
                  {section.title}
                </h2>
                <div className="mt-5 space-y-4 text-base leading-7 text-ink-soft">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                  {section.evidenceItems && (
                    <div className="mt-6 space-y-3">
                      {section.evidenceItems.map((item, index) => (
                        <article
                          key={`${item.category}-${item.description}-${index}`}
                          className="rounded-xl border border-navy-700/10 bg-navy-950/[0.018] p-4"
                        >
                          <p className="font-mono text-[0.62rem] uppercase tracking-[0.12em] text-gold-800">
                            {item.category}
                          </p>
                          <p className="mt-2 text-sm leading-6">
                            {item.description}
                          </p>
                          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs">
                            {item.date && (
                              <span>
                                <strong>{text("Date", locale)}:</strong>{" "}
                                {item.date}
                              </span>
                            )}
                            <span>
                              <strong>
                                {text("Evidence status", locale)}:
                              </strong>{" "}
                              {item.evidenceStatus}
                            </span>
                            {item.href && (
                              <a
                                className="font-semibold text-gold-800 underline decoration-gold-800/30 underline-offset-4 hover:text-gold-600"
                                href={item.href}
                                target={
                                  item.href.startsWith("http")
                                    ? "_blank"
                                    : undefined
                                }
                                rel={
                                  item.href.startsWith("http")
                                    ? "noopener noreferrer"
                                    : undefined
                                }
                              >
                                {item.linkLabel ?? "View source"}
                              </a>
                            )}
                          </div>
                        </article>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </Section>
      <CTASection
        title={text("Continue with the 2027 roadmap", locale)}
        description={text(
          "See completed work, ongoing development, objectives, and conditional plans.",
          locale,
        )}
        primary={{ label: text("View roadmap", locale), href: "/roadmap" }}
        secondary={{
          label: text("Review transparency", locale),
          href: "/transparency",
        }}
      />
    </>
  );
}
