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
  }> = [
    {
      eyebrow: "1",
      title: "Executive Summary",
      paragraphs: [
        "CeloHT completed a year of documented community engagement, education work, Agent Network participation tracking, reforestation foundation-building, Academy development, and dApp testnet development. 2026 should be understood as a period of foundations and testing, not a claim of fully established operations.",
        "The three permanent pillars—Education, Agent Network, and Reforestation—continue to guide the work. Progress is reported separately from plans and independently verified outcomes.",
      ],
    },
    {
      eyebrow: "2",
      title: "About CeloHT",
      paragraphs: [
        "Celo-HaiTi is the official organization name and CeloHT is the project name. CeloHT is an open-source Haitian Web3 initiative within the Celo ecosystem.",
        "Its mission is to advance financial inclusion, accessible digital education, entrepreneurship, digital payment knowledge, community development, and environmental resilience. CeloHT is not a token, investment platform, or speculative cryptocurrency project.",
      ],
    },
    {
      eyebrow: "3",
      title: "Mission and Strategic Priorities",
      paragraphs: [
        "CeloHT prioritizes practical, community-centered access to financial knowledge and digital tools while preserving clear boundaries between education, participation, testing, and verified impact.",
        "Strategic priorities include responsible community education, development of human support networks, a credible reforestation pilot, transparent technical testing, and measurable reporting based on evidence.",
      ],
    },
    {
      eyebrow: "4",
      title: "Education",
      paragraphs: [
        "Education remained the entry point to CeloHT’s community work. Guidance covered financial literacy, digital-wallet understanding, wallet security, P2P transfers, and responsible use of digital payment tools.",
        "The education program is community-oriented and distinct from academic accreditation. Course structures and learning materials may continue to improve through linguistic and academic review.",
      ],
    },
    {
      eyebrow: "5",
      title: "Agent Network",
      paragraphs: [
        "The initial Agent Network cohort included 38 participants: 23 in Haiti and 15 in the diaspora. Year-end internal participation tracking identified 9 active contributors: 1 in Haiti, 1 in Brazil, 3 in Chile, and 4 in the United States.",
        "Initial participation and year-end active contribution are separate measures. Participation was voluntary and unpaid, and there was no joining fee. Insecurity, violence, displacement, and difficult operating conditions in Haiti affected participation.",
        "This community engagement should not be described as a fully established operational agent infrastructure. Development and responsible expansion remain ongoing.",
      ],
    },
    {
      eyebrow: "6",
      title: "Reforestation",
      paragraphs: [
        "CeloHT publicly presented an existing tree nursery on June 11, 2026. The nursery is an existing foundation for reforestation work, not a future proposal.",
        "The pilot project is located in the Fifth Communal Section of Palmiste-à-Vin, Léogâne, Haiti. Work with community members and farmers is intended to support environmental resilience, nursery infrastructure, sustainable planting activities, and farmer support.",
        "Irrigation and water access remain challenges. Financial and institutional partnerships are needed to support future work. A planting session is planned for April 12, 2027; it is a future activity and has not occurred.",
      ],
    },
    {
      eyebrow: "7",
      title: "Community Engagement and Digital Financial Access",
      paragraphs: [
        "Approximately 472 people received guidance and accompaniment relating to Valora and MiniPay wallet usage, digital-wallet understanding, P2P transfers, family transfers, digital payment practices, and local cash reception through participating community agents.",
        "This is approximate community guidance and accompaniment. These people should not be described as dApp users, completed blockchain-transaction participants, or customers.",
        "In the informal agent-assisted arrangement, recipients could receive digital funds and coordinate with participating agents to receive an agreed equivalent in local cash. This was not an official or guaranteed cash-out feature of Valora, MiniPay, or the CeloHT dApp. Availability depended on participating agents, liquidity, local conditions, and mutual agreement.",
      ],
    },
    {
      eyebrow: "8",
      title: "dApp Development and Technical Progress",
      paragraphs: [
        "The dApp is undergoing testing on Celo Sepolia Testnet. Network: Celo Sepolia. Chain ID: 11142220.",
        "A December 19, 2026 technical audit reported 141 automated tests passed, 14 browser end-to-end tests passed, lint checks passed, TypeScript checks passed, the custom-domain build passed, and the public dApp endpoint returned HTTP 200.",
        "Read-only checks confirmed the configured Celo Sepolia network and deployed contract code. Backend health returned HTTP 503 because the rate-limit store was unavailable.",
        "These results do not establish successful verification of real wallet-signing operations or state-changing blockchain transactions. They do not establish a fully operational mainnet product. The dApp remains in testnet development.",
      ],
    },
    {
      eyebrow: "9",
      title: "CeloHT Academy",
      paragraphs: [
        "CeloHT Academy development includes written lessons, exercises, assessments, and progression based on passing assessments. Five supported languages are Haitian Creole, English, Spanish, French, and Brazilian Portuguese.",
        "The published curriculum direction includes Web3 and blockchain fundamentals, digital assets and stable-value finance, financial market fundamentals, digital payments and financial inclusion, financial literacy and digital opportunities, and online-safety and scam prevention.",
        "The learning catalog structure should not be reported as completed or approved course volume. Course statistics are published only when supported by actual repository evidence.",
        "The community testing announcement was published on December 24, 2026. Technical development, course structures, community testing, linguistic review, and academic review and approval are separate stages.",
        "Community testing does not establish academic accreditation or completed academic validation.",
      ],
    },
    {
      eyebrow: "10",
      title: "Challenges and Lessons Learned",
      paragraphs: [
        "Difficult operating conditions, insecurity, and displacement affected community participation. Backend reliability and rate-limit infrastructure require attention before broader testing.",
        "The year reinforced the need to separate informal community accompaniment from formal financial or infrastructure operations, and to publish technical evidence without treating testnet checks as production readiness.",
      ],
    },
    {
      eyebrow: "11",
      title: "Transparency and Accountability",
      paragraphs: [
        "CeloHT reports completed activity, existing infrastructure, community engagement, technical testing, ongoing development, and future objectives separately. Public claims should identify evidence and status.",
        "The 472 community guidance contacts, 38 initial participants, 9 active contributors, nursery, testnet audit, and Academy testing announcement are documented activities; they are not evidence of unreported scale or independently measured impact.",
      ],
    },
    {
      eyebrow: "12",
      title: "2027 Strategic Priorities",
      paragraphs: [
        "Priorities include improving dApp reliability, resolving backend infrastructure issues, advancing testnet verification, improving Academy content quality, completing linguistic and academic reviews, and expanding responsible community testing.",
        "CeloHT will continue developing the Agent Network, support the Léogâne reforestation pilot, address irrigation and water access, seek institutional and financial partnerships, and improve transparency and impact measurement.",
      ],
    },
    {
      eyebrow: "13",
      title: "Partnerships and Opportunities",
      paragraphs: [
        "The reforestation pilot and Academy development may create opportunities for institutional, educational, technical, and financial partners. Participation will remain subject to review and mutual agreement.",
        "No partnership or funding should be inferred from a stated opportunity. Existing or future collaboration will be identified publicly only when documented.",
      ],
    },
    {
      eyebrow: "14",
      title: "Conclusion",
      paragraphs: [
        "CeloHT’s 2026 work established foundations across education, community support, environmental infrastructure, and testnet development. The project enters 2027 with meaningful work to complete and clear responsibilities for evidence, reliability, and transparency.",
        "The 2027 objective is not to imply immediate scale or operational maturity, but to improve the quality and verifiability of work while strengthening local trust and institutional partnerships.",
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
