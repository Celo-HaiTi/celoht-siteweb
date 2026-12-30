"use client";

import { usePathname } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { CTASection } from "@/components/CTASection";
import { CelohtAcademyImage } from "@/components/CelohtAcademyImage";
import { NurseryPhotoGallery } from "@/components/NurseryPhotoGallery";
import { getLocaleFromPathname, type Locale } from "@/lib/i18n";

const academyCatalog = [
  {
    category: "Trading Academy",
    courses: [
      "Market Foundations and Structure",
      "Technical Analysis",
      "Candlestick and Price Action",
      "Trading Risk and Position Sizing",
      "Trading Psychology and Decision Discipline",
      "Foreign Exchange Trading",
      "Indices and Commodities",
      "Fundamental Market Analysis",
      "System Backtesting and Validation",
      "Professional Trading Journal and Operations",
    ],
  },
  {
    category: "Cryptocurrency Academy",
    courses: [
      "Blockchain and Cryptocurrency Foundations",
      "Bitcoin: Protocol and Use",
      "Ethereum and Smart Contracts",
      "Celo Blockchain and Mobile Finance",
      "Altcoin and Token Analysis",
      "Stablecoins and Digital Money",
      "Token Standards and Digital Assets",
      "Crypto Exchanges and Market Infrastructure",
      "Blockchain Bridges and Interoperability",
      "Cryptocurrency Research and Due Diligence",
    ],
  },
  {
    category: "Digital Finance and FinTech Academy",
    courses: [
      "Digital Banking and Electronic Money",
      "Mobile Payments and Payment Rails",
      "Payment Processors and Acquiring",
      "FinTech API and Transaction Security",
      "Regulatory Technology and Compliance",
      "Digital Finance Product Architecture",
    ],
  },
  {
    category: "Virtual Cards and Digital Payments Academy",
    courses: [
      "Card Networks and Issuing Fundamentals",
      "Virtual Card Operations",
      "Payment Transaction Security",
      "Payment Reconciliation and Treasury",
    ],
  },
  {
    category: "Financial Fraud and Ponzi Prevention Academy",
    courses: [
      "Ponzi Schemes and Pyramid Models",
      "Fraudulent Platform Verification",
      "Rug Pulls and Fake Token Projects",
      "Phishing and Social Engineering",
      "Fraud Investigation and Evidence Review",
    ],
  },
  {
    category: "Online Income and Digital Entrepreneurship Academy",
    courses: [
      "Freelancing and Remote Professional Services",
      "Digital Commerce and E-Commerce",
      "Affiliate and Content Monetization",
      "Digital Products and Knowledge Businesses",
      "Online Business Planning and Sustainability",
    ],
  },
  {
    category: "Stock Market and Investment Academy",
    courses: [
      "Stock Market and Securities Fundamentals",
      "ETFs and Diversified Funds",
      "Bonds and Fixed-Income Investing",
      "Fundamental Valuation and Financial Statements",
      "Portfolio Construction and Long-Term Planning",
    ],
  },
  {
    category: "Crypto Security Academy",
    courses: [
      "Private Keys and Seed Phrases",
      "Wallet Security and Hardware Devices",
      "Smart Contract and dApp Risk",
      "Crypto Incident Response and Recovery",
    ],
  },
  {
    category: "Financial Literacy Academy",
    courses: [
      "Household Budget Design",
      "Debt, Credit, and Financial Health",
      "Family Financial Resilience",
    ],
  },
  {
    category: "DeFi and Blockchain Academy",
    courses: [
      "Decentralized Finance Foundations",
      "DeFi Lending and Borrowing",
      "DeFi Governance and DAO Operations",
      "DeFi Risk Engineering",
    ],
  },
  {
    category: "Financial Regulation and Compliance Academy",
    courses: [
      "Financial Regulation and Compliance Fundamentals",
      "Compliance Risk and Audit Programs",
    ],
  },
  {
    category: "Advanced Financial Analysis Academy",
    courses: [
      "Advanced Financial Statement Analysis",
      "Advanced Capital Markets and Risk Analysis",
    ],
  },
] as const;

type AcademyCourseTitle = (typeof academyCatalog)[number]["courses"][number];

const localizedCourseTitles = {
  fr: {
    "Market Foundations and Structure": "Fondamentaux et structure des marchés",
    "Technical Analysis": "Analyse technique",
    "Candlestick and Price Action": "Chandeliers japonais et action des prix",
    "Trading Risk and Position Sizing":
      "Gestion du risque et dimensionnement des positions",
    "Trading Psychology and Decision Discipline":
      "Psychologie du trading et discipline de décision",
    "Foreign Exchange Trading": "Trading sur le marché des changes",
    "Indices and Commodities": "Indices et matières premières",
    "Fundamental Market Analysis": "Analyse fondamentale des marchés",
    "System Backtesting and Validation": "Backtest et validation de stratégies",
    "Professional Trading Journal and Operations":
      "Journal professionnel de trading et gestion des opérations",
    "Blockchain and Cryptocurrency Foundations":
      "Fondamentaux de la blockchain et des cryptomonnaies",
    "Bitcoin: Protocol and Use": "Bitcoin : protocole et usages",
    "Ethereum and Smart Contracts": "Ethereum et contrats intelligents",
    "Celo Blockchain and Mobile Finance": "Blockchain Celo et finance mobile",
    "Altcoin and Token Analysis": "Analyse des altcoins et des jetons",
    "Stablecoins and Digital Money": "Stablecoins et monnaie numérique",
    "Token Standards and Digital Assets":
      "Normes de jetons et actifs numériques",
    "Crypto Exchanges and Market Infrastructure":
      "Plateformes d’échange crypto et infrastructure de marché",
    "Blockchain Bridges and Interoperability":
      "Ponts blockchain et interopérabilité",
    "Cryptocurrency Research and Due Diligence":
      "Recherche et diligence raisonnable en cryptomonnaies",
    "Digital Banking and Electronic Money":
      "Banque numérique et monnaie électronique",
    "Mobile Payments and Payment Rails":
      "Paiements mobiles et infrastructures de paiement",
    "Payment Processors and Acquiring":
      "Processeurs de paiement et acquisition",
    "FinTech API and Transaction Security":
      "API FinTech et sécurité des transactions",
    "Regulatory Technology and Compliance":
      "Technologies réglementaires et conformité",
    "Digital Finance Product Architecture":
      "Architecture des produits de finance numérique",
    "Card Networks and Issuing Fundamentals":
      "Réseaux de cartes et fondamentaux de l’émission",
    "Virtual Card Operations": "Gestion des cartes virtuelles",
    "Payment Transaction Security": "Sécurité des transactions de paiement",
    "Payment Reconciliation and Treasury":
      "Rapprochement des paiements et trésorerie",
    "Ponzi Schemes and Pyramid Models":
      "Systèmes de Ponzi et modèles pyramidaux",
    "Fraudulent Platform Verification":
      "Vérification des plateformes frauduleuses",
    "Rug Pulls and Fake Token Projects": "Rug pulls et faux projets de jetons",
    "Phishing and Social Engineering": "Hameçonnage et ingénierie sociale",
    "Fraud Investigation and Evidence Review":
      "Enquête sur les fraudes et examen des preuves",
    "Freelancing and Remote Professional Services":
      "Travail indépendant et services professionnels à distance",
    "Digital Commerce and E-Commerce":
      "Commerce numérique et commerce en ligne",
    "Affiliate and Content Monetization":
      "Affiliation et monétisation de contenu",
    "Digital Products and Knowledge Businesses":
      "Produits numériques et entreprises du savoir",
    "Online Business Planning and Sustainability":
      "Planification et pérennité des activités en ligne",
    "Stock Market and Securities Fundamentals":
      "Fondamentaux des marchés boursiers et des valeurs mobilières",
    "ETFs and Diversified Funds": "FNB et fonds diversifiés",
    "Bonds and Fixed-Income Investing":
      "Obligations et placements à revenu fixe",
    "Fundamental Valuation and Financial Statements":
      "Évaluation fondamentale et états financiers",
    "Portfolio Construction and Long-Term Planning":
      "Construction de portefeuille et planification à long terme",
    "Private Keys and Seed Phrases": "Clés privées et phrases de récupération",
    "Wallet Security and Hardware Devices":
      "Sécurité des portefeuilles et dispositifs matériels",
    "Smart Contract and dApp Risk":
      "Risques liés aux contrats intelligents et aux dApps",
    "Crypto Incident Response and Recovery":
      "Gestion et récupération après un incident crypto",
    "Household Budget Design": "Établissement d’un budget familial",
    "Debt, Credit, and Financial Health": "Dette, crédit et santé financière",
    "Family Financial Resilience": "Résilience financière des familles",
    "Decentralized Finance Foundations":
      "Fondamentaux de la finance décentralisée",
    "DeFi Lending and Borrowing": "Prêts et emprunts en DeFi",
    "DeFi Governance and DAO Operations":
      "Gouvernance DeFi et fonctionnement des DAO",
    "DeFi Risk Engineering": "Gestion technique des risques en DeFi",
    "Financial Regulation and Compliance Fundamentals":
      "Fondamentaux de la réglementation financière et de la conformité",
    "Compliance Risk and Audit Programs":
      "Gestion des risques de conformité et programmes d’audit",
    "Advanced Financial Statement Analysis":
      "Analyse avancée des états financiers",
    "Advanced Capital Markets and Risk Analysis":
      "Marchés des capitaux et analyse des risques : niveau avancé",
  },
  ht: {
    "Market Foundations and Structure": "Fondman ak estrikti mache finansye yo",
    "Technical Analysis": "Analiz teknik",
    "Candlestick and Price Action": "Bouji ak mouvman pri yo",
    "Trading Risk and Position Sizing":
      "Jesyon risk nan komès ak detèminasyon gwosè pozisyon",
    "Trading Psychology and Decision Discipline":
      "Sikoloji komès ak disiplin nan pran desizyon",
    "Foreign Exchange Trading": "Komès sou mache echanj lajan (forex)",
    "Indices and Commodities": "Endis ak matyè premyè",
    "Fundamental Market Analysis": "Analiz fondamantal mache finansye yo",
    "System Backtesting and Validation":
      "Tès estrateji ak verifikasyon sou done istorik",
    "Professional Trading Journal and Operations":
      "Jounal komès pwofesyonèl ak jesyon operasyon yo",
    "Blockchain and Cryptocurrency Foundations":
      "Fondman blockchain ak lajan kript",
    "Bitcoin: Protocol and Use": "Bitcoin: Pwotokòl ak itilizasyon",
    "Ethereum and Smart Contracts": "Ethereum ak kontra entelijan",
    "Celo Blockchain and Mobile Finance": "Blockchain Celo ak finans mobil",
    "Altcoin and Token Analysis": "Analiz altcoin ak token",
    "Stablecoins and Digital Money": "Stablecoin ak lajan dijital",
    "Token Standards and Digital Assets": "Nòm token ak byen dijital",
    "Crypto Exchanges and Market Infrastructure":
      "Platfòm echanj kripto ak enfrastrikti mache",
    "Blockchain Bridges and Interoperability":
      "Pon blockchain ak entèoperabilite",
    "Cryptocurrency Research and Due Diligence":
      "Rechèch ak verifikasyon sou lajan kript",
    "Digital Banking and Electronic Money": "Bank dijital ak lajan elektwonik",
    "Mobile Payments and Payment Rails": "Peman mobil ak rezo peman",
    "Payment Processors and Acquiring":
      "Konpayi ki trete peman ak sèvis akizisyon peman",
    "FinTech API and Transaction Security":
      "API fintech ak sekirite tranzaksyon yo",
    "Regulatory Technology and Compliance":
      "Teknoloji pou règleman ak konfòmite",
    "Digital Finance Product Architecture": "Achitekti pwodui finans dijital",
    "Card Networks and Issuing Fundamentals": "Rezo kat ak baz emisyon kat",
    "Virtual Card Operations": "Jesyon kat vityèl",
    "Payment Transaction Security": "Sekirite tranzaksyon peman",
    "Payment Reconciliation and Treasury":
      "Rekonsilyasyon peman ak jesyon trezò",
    "Ponzi Schemes and Pyramid Models": "Konplo Ponzi ak modèl piramid",
    "Fraudulent Platform Verification": "Verifikasyon platfòm fwod",
    "Rug Pulls and Fake Token Projects": "Rug pull ak fo pwojè token",
    "Phishing and Social Engineering": "Vòl enfòmasyon ak manipilasyon sosyal",
    "Fraud Investigation and Evidence Review": "Ankèt sou fwod ak egzamen prèv",
    "Freelancing and Remote Professional Services":
      "Travay endepandan ak sèvis pwofesyonèl a distans",
    "Digital Commerce and E-Commerce": "Komès dijital ak komès sou entènèt",
    "Affiliate and Content Monetization":
      "Maketing afilye ak fason pou fè revni ak kontni",
    "Digital Products and Knowledge Businesses":
      "Pwodui dijital ak biznis ki vann konesans",
    "Online Business Planning and Sustainability":
      "Planifikasyon ak dirabilite biznis sou entènèt",
    "Stock Market and Securities Fundamentals":
      "Baz mache aksyon ak tit finansye",
    "ETFs and Diversified Funds": "ETF ak fon divèsifye",
    "Bonds and Fixed-Income Investing":
      "Obligasyon ak envestisman ki bay revni fiks",
    "Fundamental Valuation and Financial Statements":
      "Evalyasyon fondamantal ak deklarasyon finansye",
    "Portfolio Construction and Long-Term Planning":
      "Konstwi pòtfolyo epi planifye pou lontèm",
    "Private Keys and Seed Phrases": "Kle prive ak fraz rekiperasyon",
    "Wallet Security and Hardware Devices":
      "Sekirite bous dijital ak aparèy fizik",
    "Smart Contract and dApp Risk":
      "Risk kontra entelijan ak aplikasyon desantralize (dApp)",
    "Crypto Incident Response and Recovery":
      "Repons ak rekiperasyon apre yon ensidan kripto",
    "Household Budget Design": "Planifikasyon bidjè fanmi",
    "Debt, Credit, and Financial Health": "Dèt, kredi ak sante finansye",
    "Family Financial Resilience": "Rezilyans finansye fanmi",
    "Decentralized Finance Foundations": "Baz finans desantralize",
    "DeFi Lending and Borrowing": "Prete ak prete lajan nan DeFi",
    "DeFi Governance and DAO Operations": "Gouvènans DeFi ak fonksyònman DAO",
    "DeFi Risk Engineering": "Jesyon teknik risk nan DeFi",
    "Financial Regulation and Compliance Fundamentals":
      "Baz règleman finansye ak konfòmite",
    "Compliance Risk and Audit Programs":
      "Jesyon risk konfòmite ak pwogram odit",
    "Advanced Financial Statement Analysis":
      "Analiz avanse deklarasyon finansye",
    "Advanced Capital Markets and Risk Analysis":
      "Mache kapital ak analiz risk nan nivo avanse",
  },
  es: {
    "Market Foundations and Structure":
      "Fundamentos y estructura de los mercados",
    "Technical Analysis": "Análisis técnico",
    "Candlestick and Price Action": "Velas japonesas y acción del precio",
    "Trading Risk and Position Sizing":
      "Gestión del riesgo y tamaño de las posiciones",
    "Trading Psychology and Decision Discipline":
      "Psicología del trading y disciplina en la toma de decisiones",
    "Foreign Exchange Trading": "Operaciones en el mercado de divisas",
    "Indices and Commodities": "Índices y materias primas",
    "Fundamental Market Analysis": "Análisis fundamental de los mercados",
    "System Backtesting and Validation":
      "Pruebas retrospectivas y validación de estrategias",
    "Professional Trading Journal and Operations":
      "Registro profesional de operaciones y gestión del trading",
    "Blockchain and Cryptocurrency Foundations":
      "Fundamentos de blockchain y criptomonedas",
    "Bitcoin: Protocol and Use": "Bitcoin: protocolo y usos",
    "Ethereum and Smart Contracts": "Ethereum y contratos inteligentes",
    "Celo Blockchain and Mobile Finance":
      "Blockchain de Celo y finanzas móviles",
    "Altcoin and Token Analysis": "Análisis de altcoins y tokens",
    "Stablecoins and Digital Money": "Stablecoins y dinero digital",
    "Token Standards and Digital Assets":
      "Estándares de tokens y activos digitales",
    "Crypto Exchanges and Market Infrastructure":
      "Plataformas de intercambio de criptomonedas e infraestructura de mercado",
    "Blockchain Bridges and Interoperability":
      "Puentes blockchain e interoperabilidad",
    "Cryptocurrency Research and Due Diligence":
      "Investigación y diligencia debida sobre criptomonedas",
    "Digital Banking and Electronic Money":
      "Banca digital y dinero electrónico",
    "Mobile Payments and Payment Rails":
      "Pagos móviles e infraestructuras de pago",
    "Payment Processors and Acquiring": "Procesadores de pago y adquisición",
    "FinTech API and Transaction Security":
      "API fintech y seguridad de las transacciones",
    "Regulatory Technology and Compliance":
      "Tecnología regulatoria y cumplimiento",
    "Digital Finance Product Architecture":
      "Arquitectura de productos de finanzas digitales",
    "Card Networks and Issuing Fundamentals":
      "Redes de tarjetas y fundamentos de emisión",
    "Virtual Card Operations": "Operaciones con tarjetas virtuales",
    "Payment Transaction Security": "Seguridad de las transacciones de pago",
    "Payment Reconciliation and Treasury": "Conciliación de pagos y tesorería",
    "Ponzi Schemes and Pyramid Models": "Esquemas Ponzi y modelos piramidales",
    "Fraudulent Platform Verification":
      "Verificación de plataformas fraudulentas",
    "Rug Pulls and Fake Token Projects":
      "Rug pulls y proyectos de tokens falsos",
    "Phishing and Social Engineering":
      "Suplantación de identidad e ingeniería social",
    "Fraud Investigation and Evidence Review":
      "Investigación de fraudes y revisión de pruebas",
    "Freelancing and Remote Professional Services":
      "Trabajo independiente y servicios profesionales a distancia",
    "Digital Commerce and E-Commerce":
      "Comercio digital y comercio electrónico",
    "Affiliate and Content Monetization":
      "Afiliación y monetización de contenidos",
    "Digital Products and Knowledge Businesses":
      "Productos digitales y negocios basados en el conocimiento",
    "Online Business Planning and Sustainability":
      "Planificación y sostenibilidad de negocios en línea",
    "Stock Market and Securities Fundamentals":
      "Fundamentos del mercado bursátil y los valores",
    "ETFs and Diversified Funds": "ETF y fondos diversificados",
    "Bonds and Fixed-Income Investing": "Bonos e inversión en renta fija",
    "Fundamental Valuation and Financial Statements":
      "Valoración fundamental y estados financieros",
    "Portfolio Construction and Long-Term Planning":
      "Construcción de carteras y planificación a largo plazo",
    "Private Keys and Seed Phrases": "Claves privadas y frases semilla",
    "Wallet Security and Hardware Devices":
      "Seguridad de billeteras y dispositivos físicos",
    "Smart Contract and dApp Risk":
      "Riesgos de los contratos inteligentes y las dApps",
    "Crypto Incident Response and Recovery":
      "Respuesta y recuperación ante incidentes cripto",
    "Household Budget Design": "Diseño del presupuesto familiar",
    "Debt, Credit, and Financial Health": "Deuda, crédito y salud financiera",
    "Family Financial Resilience": "Resiliencia financiera familiar",
    "Decentralized Finance Foundations":
      "Fundamentos de las finanzas descentralizadas",
    "DeFi Lending and Borrowing": "Préstamos y créditos en DeFi",
    "DeFi Governance and DAO Operations":
      "Gobernanza DeFi y operaciones de DAO",
    "DeFi Risk Engineering": "Gestión técnica de riesgos en DeFi",
    "Financial Regulation and Compliance Fundamentals":
      "Fundamentos de regulación financiera y cumplimiento",
    "Compliance Risk and Audit Programs":
      "Gestión de riesgos de cumplimiento y programas de auditoría",
    "Advanced Financial Statement Analysis":
      "Análisis avanzado de estados financieros",
    "Advanced Capital Markets and Risk Analysis":
      "Mercados de capitales y análisis de riesgos avanzados",
  },
  pt: {
    "Market Foundations and Structure": "Fundamentos e estrutura dos mercados",
    "Technical Analysis": "Análise técnica",
    "Candlestick and Price Action": "Candles e ação do preço",
    "Trading Risk and Position Sizing":
      "Gestão de risco e dimensionamento de posições",
    "Trading Psychology and Decision Discipline":
      "Psicologia do trading e disciplina na tomada de decisões",
    "Foreign Exchange Trading": "Operações no mercado de câmbio",
    "Indices and Commodities": "Índices e commodities",
    "Fundamental Market Analysis": "Análise fundamentalista de mercado",
    "System Backtesting and Validation":
      "Backtesting e validação de estratégias",
    "Professional Trading Journal and Operations":
      "Diário profissional de operações e gestão do trading",
    "Blockchain and Cryptocurrency Foundations":
      "Fundamentos de blockchain e criptomoedas",
    "Bitcoin: Protocol and Use": "Bitcoin: protocolo e uso",
    "Ethereum and Smart Contracts": "Ethereum e contratos inteligentes",
    "Celo Blockchain and Mobile Finance": "Blockchain Celo e finanças móveis",
    "Altcoin and Token Analysis": "Análise de altcoins e tokens",
    "Stablecoins and Digital Money": "Stablecoins e dinheiro digital",
    "Token Standards and Digital Assets": "Padrões de tokens e ativos digitais",
    "Crypto Exchanges and Market Infrastructure":
      "Corretoras de criptoativos e infraestrutura de mercado",
    "Blockchain Bridges and Interoperability":
      "Pontes blockchain e interoperabilidade",
    "Cryptocurrency Research and Due Diligence":
      "Pesquisa e diligência prévia em criptomoedas",
    "Digital Banking and Electronic Money":
      "Bancos digitais e dinheiro eletrônico",
    "Mobile Payments and Payment Rails":
      "Pagamentos móveis e infraestrutura de pagamentos",
    "Payment Processors and Acquiring":
      "Processadores de pagamento e adquirência",
    "FinTech API and Transaction Security":
      "APIs fintech e segurança de transações",
    "Regulatory Technology and Compliance":
      "Tecnologia regulatória e conformidade",
    "Digital Finance Product Architecture":
      "Arquitetura de produtos de finanças digitais",
    "Card Networks and Issuing Fundamentals":
      "Redes de cartões e fundamentos de emissão",
    "Virtual Card Operations": "Operações com cartões virtuais",
    "Payment Transaction Security": "Segurança de transações de pagamento",
    "Payment Reconciliation and Treasury":
      "Conciliação de pagamentos e tesouraria",
    "Ponzi Schemes and Pyramid Models": "Esquemas Ponzi e modelos de pirâmide",
    "Fraudulent Platform Verification":
      "Verificação de plataformas fraudulentas",
    "Rug Pulls and Fake Token Projects":
      "Rug pulls e projetos falsos de tokens",
    "Phishing and Social Engineering": "Phishing e engenharia social",
    "Fraud Investigation and Evidence Review":
      "Investigação de fraudes e análise de evidências",
    "Freelancing and Remote Professional Services":
      "Trabalho freelancer e serviços profissionais remotos",
    "Digital Commerce and E-Commerce": "Comércio digital e comércio eletrônico",
    "Affiliate and Content Monetization":
      "Marketing de afiliados e monetização de conteúdo",
    "Digital Products and Knowledge Businesses":
      "Produtos digitais e negócios baseados em conhecimento",
    "Online Business Planning and Sustainability":
      "Planejamento e sustentabilidade de negócios online",
    "Stock Market and Securities Fundamentals":
      "Fundamentos do mercado de ações e valores mobiliários",
    "ETFs and Diversified Funds": "ETFs e fundos diversificados",
    "Bonds and Fixed-Income Investing":
      "Títulos de dívida e investimentos em renda fixa",
    "Fundamental Valuation and Financial Statements":
      "Avaliação fundamentalista e demonstrações financeiras",
    "Portfolio Construction and Long-Term Planning":
      "Construção de carteiras e planejamento de longo prazo",
    "Private Keys and Seed Phrases": "Chaves privadas e frases-semente",
    "Wallet Security and Hardware Devices":
      "Segurança de carteiras e dispositivos físicos",
    "Smart Contract and dApp Risk": "Riscos de contratos inteligentes e dApps",
    "Crypto Incident Response and Recovery":
      "Resposta e recuperação após incidentes com criptoativos",
    "Household Budget Design": "Planejamento do orçamento familiar",
    "Debt, Credit, and Financial Health": "Dívidas, crédito e saúde financeira",
    "Family Financial Resilience": "Resiliência financeira familiar",
    "Decentralized Finance Foundations":
      "Fundamentos das finanças descentralizadas",
    "DeFi Lending and Borrowing": "Empréstimos e financiamentos em DeFi",
    "DeFi Governance and DAO Operations": "Governança DeFi e operações de DAOs",
    "DeFi Risk Engineering": "Gestão técnica de riscos em DeFi",
    "Financial Regulation and Compliance Fundamentals":
      "Fundamentos de regulação financeira e conformidade",
    "Compliance Risk and Audit Programs":
      "Gestão de riscos de conformidade e programas de auditoria",
    "Advanced Financial Statement Analysis":
      "Análise avançada de demonstrações financeiras",
    "Advanced Capital Markets and Risk Analysis":
      "Mercados de capitais e análise avançada de riscos",
  },
} satisfies Record<Exclude<Locale, "en">, Record<AcademyCourseTitle, string>>;

function localizedCourseTitle(course: AcademyCourseTitle, locale: Locale) {
  return locale === "en" ? course : localizedCourseTitles[locale][course];
}

const translations: Record<Locale, Record<string, string>> = {
  en: {},
  fr: {
    "In 2026, we assembled a 60-entry Academy catalog, offered guidance on digital financial tools to an estimated 472 people, advanced our primary dApp toward Celo Sepolia, and built on a tree nursery documented in Léogâne on June 11. Insecurity in Haiti and unfinished content and backend work shaped what we could deliver. In 2027, we intend to strengthen the Academy, support safer community activity, and seek resources for irrigation and planting in Palmiste-à-Vin.":
      "En 2026, nous avons constitué un catalogue de 60 cours, accompagné environ 472 personnes dans l’utilisation d’outils financiers numériques, orienté notre dApp principale vers Celo Sepolia et pris appui sur une pépinière documentée à Léogâne le 11 juin. L’insécurité en Haïti ainsi que le contenu inachevé et les limites du backend ont pesé sur ce que nous avons pu réaliser. En 2027, nous voulons renforcer l’Académie, soutenir des activités communautaires plus sûres et rechercher des ressources pour l’irrigation et les plantations à Palmiste-à-Vin.",
    "We follow a No Token Policy and do not issue a CeloHT token. CELO is the Celo network's native asset, used for network gas and Celo governance. That role does not make CELO a CeloHT asset or change our policy.":
      "Nous appliquons une politique sans jeton et n’émettons aucun jeton CeloHT. CELO est l’actif natif du réseau Celo, utilisé pour le gaz du réseau et la gouvernance de Celo. Ce rôle ne fait pas de CELO un actif de CeloHT et ne modifie pas notre politique.",
    "Education remained an entry point for our community work. We helped people build financial literacy, understand digital wallets and their security, and navigate transfers, family remittances, and digital payment tools.":
      "L’éducation est restée une porte d’entrée de notre action communautaire. Nous avons aidé des personnes à renforcer leurs connaissances financières, à comprendre les portefeuilles numériques et leur sécurité, ainsi qu’à utiliser les transferts, les envois familiaux et les outils de paiement numérique.",
    "Our Academy catalog is a broader educational foundation, not a finished program. Its course content still needs substantive development, professional language review, and academic review.":
      "Le catalogue de notre Académie constitue une base éducative plus large, et non un programme achevé. Le contenu des cours doit encore être développé et faire l’objet d’une révision linguistique professionnelle et d’un examen académique.",
    "The initial cohort and year-end active count describe different stages. Insecurity, violence, and displacement made travel and field coordination difficult and disrupted sustained contact with communities. These conditions limited our ability to support agents, expand coverage, and carry out planned in-person work. The nine year-end contributors show the initiative continued, but the network remained small; we intend to develop it further when conditions and practical resources allow.":
      "La cohorte initiale et le nombre de contributeurs actifs en fin d’année correspondent à des étapes différentes. L’insécurité, la violence et les déplacements ont compliqué les voyages et la coordination sur le terrain, et interrompu la continuité des échanges avec les communautés. Ces conditions ont limité notre capacité à soutenir les agents, à étendre la couverture et à mener les activités prévues en personne. Les neuf contributeurs recensés en fin d’année montrent que l’initiative s’est poursuivie, mais le réseau est resté de petite taille. Nous voulons le développer lorsque les conditions et les ressources pratiques le permettront.",
    "By June 11, 2026, we had established the Léogâne tree nursery and documented seedlings and prepared planting areas. These four photographs show the existing resource that gives our reforestation pilot a practical starting point, with local communities and agricultural stakeholders involved.":
      "Au 11 juin 2026, nous avions établi la pépinière de Léogâne et documenté ses plants ainsi que les zones préparées pour la plantation. Ces quatre photographies montrent cette ressource existante, qui donne un point de départ concret à notre projet pilote de reboisement avec la participation des communautés locales et des acteurs agricoles.",
    "Our pilot is in the Fifth Communal Section of Palmiste-à-Vin, Léogâne, Haiti. We see this as a locally rooted effort that connects environmental sustainability with community development.":
      "Notre projet pilote se déroule dans la cinquième section communale de Palmiste-à-Vin, à Léogâne, en Haïti. Il s’agit d’une démarche ancrée localement qui relie la durabilité environnementale au développement communautaire.",
    "Irrigation is one of the practical needs ahead. We are seeking financial support for a project that would help us plant and care for planted areas, improve water access, and support farmers in Palmiste-à-Vin. Linking reforestation with agriculture is central to the pilot, but no irrigation infrastructure has been installed or brought into operation.":
      "L’irrigation fait partie de nos besoins concrets. Nous recherchons un soutien financier pour un projet qui faciliterait les plantations et leur entretien, améliorerait l’accès à l’eau et soutiendrait les agriculteurs de Palmiste-à-Vin. Le lien entre reboisement et agriculture est au cœur du projet pilote, mais aucune infrastructure d’irrigation n’a été installée ni mise en service.",
    "We are planning a planting activity for April 12, 2027, and our objective is to continue planting throughout the year. These are plans for 2027, not work completed in 2026.":
      "Nous prévoyons une activité de plantation le 12 avril 2027 et souhaitons poursuivre les plantations tout au long de l’année. Il s’agit de projets pour 2027, et non de travaux réalisés en 2026.",
    "Our internal community reporting estimates that about 472 people received guidance or assistance with Valora and MiniPay, digital wallet use and security, peer-to-peer transfers, family remittances, and access to digital payments. This estimate describes community assistance, not unique dApp users, verified wallets, customers, or transactions.":
      "Nos données internes estiment qu’environ 472 personnes ont reçu des conseils ou une aide concernant Valora et MiniPay, l’utilisation et la sécurité des portefeuilles numériques, les transferts de pair à pair, les envois familiaux et l’accès aux paiements numériques. Ce chiffre décrit une aide communautaire, et non des utilisateurs uniques de la dApp, des portefeuilles vérifiés, des clients ou des transactions.",
    "Some cash-reception arrangements depended on participating community members and local circumstances. CeloHT did not operate an official or guaranteed cash-out service.":
      "Certaines modalités de réception d’espèces dépendaient des membres participants de la communauté et des conditions locales. CeloHT n’exploitait aucun service officiel ou garanti de retrait d’espèces.",
    "We directed the primary dApp toward Celo Sepolia Testnet, the only network configured in the application. On December 19, read-only checks returned Chain ID 11142220 and found bytecode for five configured contracts, while the public endpoint returned HTTP 200. These results confirm network selection, endpoint availability, and contract code, not wallet signing or transaction execution.":
      "Nous avons orienté la dApp principale vers Celo Sepolia Testnet, le seul réseau configuré dans l’application. Le 19 décembre, les vérifications en lecture seule ont retourné l’identifiant de chaîne 11142220 et détecté le bytecode de cinq contrats configurés, tandis que le point d’accès public a répondu HTTP 200. Ces résultats confirment la sélection du réseau, la disponibilité du point d’accès et la présence du code des contrats, mais pas la signature par un portefeuille ni l’exécution de transactions.",
    "The December 19 source validation passed 141 automated tests and 14 browser E2E tests, alongside lint, TypeScript, and custom-domain build checks. The separate December 20 Academy run passed 148 automated tests and 14 E2E tests and generated 93 static routes. These are results from two distinct runs, not a combined count.":
      "La validation du code source du 19 décembre a réussi 141 tests automatisés et 14 tests E2E dans un navigateur, ainsi que les vérifications de lint, TypeScript et de build sur le domaine personnalisé. La campagne distincte de l’Académie du 20 décembre a réussi 148 tests automatisés et 14 tests E2E, et généré 93 routes statiques. Il s’agit de deux exécutions distinctes, et non d’un total combiné.",
    "The backend health check returned HTTP 503 on December 19 because rateLimitStore was unavailable, blocking verification of backend-dependent flows. We have no verified mainnet deployment. Wallet signing, state-changing transactions, certificate issuance, and persistent student records were not independently verified in these audits.":
      "Le contrôle de santé du backend a retourné HTTP 503 le 19 décembre, car rateLimitStore était indisponible, ce qui a empêché de vérifier les parcours dépendant du backend. Aucun déploiement sur le réseau principal n’est vérifié. Ces audits n’ont pas vérifié indépendamment la signature par portefeuille, les transactions modifiant l’état, l’émission de certificats ni la persistance des dossiers étudiants.",
    "Our catalog lists 60 courses across 12 categories, from financial literacy and digital payments to trading, blockchain, security, and entrepreneurship. The linked Academy provides the official course titles and descriptions.":
      "Notre catalogue comprend 60 cours répartis en 12 catégories, de la littératie financière et des paiements numériques au trading, à la blockchain, à la sécurité et à l’entrepreneuriat. L’Académie liée présente les titres et descriptions officiels des cours.",
    "View CeloHT Academy": "Découvrir l’Académie CeloHT",
    "Course catalog: 60 entries in 12 categories":
      "Catalogue des cours : 60 cours répartis en 12 catégories",
    "We translate the course titles below for readers. The Academy's official source catalog remains in English; these translations do not mean the course content is complete, professionally reviewed, or academically approved.":
      "Nous traduisons ci-dessous les titres des cours pour faciliter la lecture. Les titres officiels du catalogue source de l’Académie restent en anglais. Ces traductions ne signifient pas que le contenu des cours est achevé, révisé professionnellement ou approuvé sur le plan académique.",
    "Trading Academy": "Académie de trading",
    "Cryptocurrency Academy": "Académie des cryptomonnaies",
    "Digital Finance and FinTech Academy":
      "Académie de la finance numérique et des technologies financières",
    "Virtual Cards and Digital Payments Academy":
      "Académie des cartes virtuelles et des paiements numériques",
    "Financial Fraud and Ponzi Prevention Academy":
      "Académie de prévention des fraudes financières et des systèmes Ponzi",
    "Online Income and Digital Entrepreneurship Academy":
      "Académie des revenus en ligne et de l’entrepreneuriat numérique",
    "Stock Market and Investment Academy":
      "Académie des marchés boursiers et de l’investissement",
    "Crypto Security Academy": "Académie de la sécurité crypto",
    "Financial Literacy Academy": "Académie de littératie financière",
    "DeFi and Blockchain Academy": "Académie DeFi et blockchain",
    "Financial Regulation and Compliance Academy":
      "Académie de la réglementation financière et de la conformité",
    "Advanced Financial Analysis Academy":
      "Académie d’analyse financière avancée",
    "The December 20 audit recorded 3,640 lesson positions in each of five interface languages, Haitian Creole, English, Spanish, French, and Brazilian Portuguese, or 18,200 language-specific positions. These are catalog positions, not completed lessons. No course passed the complete content publication audit; no course declared complete professional translation or professional review; and no lesson page was academically approved and published. Generated or fallback content was also present.":
      "L’audit du 20 décembre a recensé 3 640 emplacements de leçons dans chacune des cinq langues de l’interface, le créole haïtien, l’anglais, l’espagnol, le français et le portugais brésilien, soit 18 200 emplacements liés aux langues. Il s’agit d’emplacements du catalogue, et non de leçons achevées. Aucun cours n’a satisfait l’audit complet de publication du contenu; aucun n’a déclaré une traduction professionnelle complète ou une révision professionnelle; aucune page de leçon n’a été approuvée sur le plan académique et publiée. Du contenu généré ou de remplacement était également présent.",
    "Our educational vision is a structured pathway through beginner, intermediate, advanced, and professional levels, supported by practical lessons, exercises, and assessments. We intend certificate eligibility to follow completion of all required levels. This is not yet a live credential: the catalog marks courses in_review and not_reviewed, marks certificates ineligible, and the audit did not verify end-to-end eligibility or issuance. Human content review and professional translation remain essential work.":
      "Notre ambition éducative est de proposer un parcours structuré à travers les niveaux débutant, intermédiaire, avancé et professionnel, avec des leçons pratiques, des exercices et des évaluations. Nous prévoyons que l’admissibilité à un certificat dépendra de l’achèvement de tous les niveaux requis. Ce dispositif n’est pas encore opérationnel : le catalogue indique que les cours sont en_review et not_reviewed, que les certificats ne sont pas admissibles, et l’audit n’a pas vérifié l’admissibilité de bout en bout ni l’émission. La révision humaine du contenu et la traduction professionnelle restent indispensables.",
    "Insecurity, violence, and displacement in Haiti affected our ability to work consistently on the ground. We also learned that an accessible interface and passing automated checks cannot replace safe field operations, reliable backend services, or human review of educational content.":
      "L’insécurité, la violence et les déplacements en Haïti ont affecté notre capacité à travailler régulièrement sur le terrain. Nous avons également appris qu’une interface accessible et des tests automatisés réussis ne remplacent ni des opérations de terrain sûres, ni des services backend fiables, ni une révision humaine du contenu éducatif.",
    "We distinguish what exists, what we tested, what remains in development, and what we plan to do. Our claims draw on public sources and identified internal records.":
      "Nous distinguons ce qui existe, ce que nous avons testé, ce qui reste en développement et ce que nous prévoyons. Nos affirmations s’appuient sur des sources publiques et des dossiers internes identifiés.",
    "Our governance framework separates proposals from collective decisions. Johnny Dubic is recognized as Founder, a historical and institutional role that does not confer ownership or unilateral authority. We do not present a Governance Council as formally constituted without a public record confirming it.":
      "Notre cadre de gouvernance distingue les propositions des décisions collectives. Johnny Dubic est reconnu comme Fondateur, un rôle historique et institutionnel qui ne confère ni propriété ni autorité unilatérale. Nous ne présentons pas un Conseil de gouvernance comme officiellement constitué sans document public qui le confirme.",
    "We publish this report in English, French, Haitian Creole, Spanish, and Brazilian Portuguese. We translate Academy course titles here for readers; the official source catalog remains in English.":
      "Nous publions ce rapport en anglais, français, créole haïtien, espagnol et portugais brésilien. Nous traduisons ici les titres des cours pour faciliter la lecture; le catalogue source officiel reste en anglais.",
    "In 2027, we intend to improve dApp reliability, verify backend status, and advance Celo Sepolia checks. For the Academy, we plan to strengthen content and complete professional language and academic review before treating lessons as ready.":
      "En 2027, nous voulons améliorer la fiabilité de la dApp, vérifier l’état du backend et poursuivre les contrôles sur Celo Sepolia. Pour l’Académie, nous prévoyons de renforcer le contenu et d’achever les révisions linguistique professionnelle et académique avant de considérer les leçons comme prêtes.",
    "We also plan to support safer Agent Network activity, seek irrigation funding for the Palmiste-à-Vin pilot, and continue planting activity, beginning with the planned April 12 milestone. These priorities depend on security conditions and practical resources.":
      "Nous prévoyons également de soutenir des activités plus sûres du Réseau d’agents, de rechercher un financement pour l’irrigation du projet pilote de Palmiste-à-Vin et de poursuivre les plantations, à commencer par l’étape prévue le 12 avril. Ces priorités dépendent des conditions de sécurité et des ressources disponibles.",
    "FreClean is the only organization identified in this report as a Strategic Collaborator (Prospective). We see potential for practical work around digital access, technology, entrepreneurship, and community initiatives, while respecting FreClean's independent identity, operations, and roadmap. It is not part of CeloHT.":
      "FreClean est la seule organisation identifiée dans ce rapport comme collaborateur stratégique potentiel. Nous voyons des possibilités de travail concret autour de l’accès numérique, de la technologie, de l’entrepreneuriat et des initiatives communautaires, tout en respectant l’identité, les activités et la feuille de route indépendantes de FreClean. FreClean ne fait pas partie de CeloHT.",
    "The prospective classification does not mean an agreement has been signed. We have no executed agreement or committed funding to report.":
      "Cette classification prospective ne signifie pas qu’un accord a été signé. Nous n’avons aucun accord exécuté ni financement engagé à signaler.",
    "In 2026, we built foundations: a 60-course catalog, a small but continuing Agent Network, a dApp directed toward testnet, and a Léogâne nursery that gives our reforestation pilot a starting point. Insecurity, unfinished Academy review, and backend constraints limited what we could put into operation.":
      "En 2026, nous avons posé des bases : un catalogue de 60 cours, un Réseau d’agents encore modeste mais actif, une dApp orientée vers le testnet et une pépinière à Léogâne qui donne un point de départ à notre projet pilote de reboisement. L’insécurité, les révisions inachevées de l’Académie et les limites du backend ont restreint ce que nous avons pu mettre en service.",
    "Our next steps are to improve the quality and reliability of our work, continue community activity when it is safe, and seek the resources needed for irrigation and planting. We will report progress against evidence, not anticipated outcomes.":
      "Nos prochaines étapes consistent à améliorer la qualité et la fiabilité de notre travail, à poursuivre les activités communautaires lorsque cela est sûr et à rechercher les ressources nécessaires à l’irrigation et aux plantations. Nous rendrons compte des progrès étayés par des preuves, et non de résultats anticipés.",
    "The entries below connect key statements to public documentation, repository records, completed workflow runs, or internal records. Each entry identifies its source, date when available, and evidence status as of December 28, 2026.":
      "Les entrées ci-dessous relient les principales affirmations à des documents publics, aux dépôts, à des exécutions de workflows achevées ou à des dossiers internes. Chaque entrée précise sa source, sa date lorsqu’elle est disponible et son statut de preuve au 28 décembre 2026.",
    "The nursery was documented on June 11, 2026. The four original photographs show seedlings and prepared planting areas and appear directly below the Tree Nursery subsection.":
      "La pépinière a été documentée le 11 juin 2026. Les quatre photographies originales montrent des plants et des zones préparées pour la plantation; elles figurent juste après la sous-section consacrée à la pépinière.",
    "Our pilot is in the Fifth Communal Section of Palmiste-à-Vin. We are seeking financial support for irrigation intended to facilitate planting, water access, and support for local farmers.":
      "Notre projet pilote se déroule dans la cinquième section communale de Palmiste-à-Vin. Nous recherchons un soutien financier pour l’irrigation afin de faciliter les plantations, l’accès à l’eau et le soutien aux agriculteurs locaux.",
    "01. Celo-HaiTi identity and No Token Policy":
      "01. Identité de Celo-HaiTi et politique sans jeton",
    "02. Governance and Founder role": "02. Gouvernance et rôle du Fondateur",
    "03. Official Celo-HaiTi repositories":
      "03. Dépôts officiels de Celo-HaiTi",
    "04. dApp source and website records":
      "04. Sources de la dApp et du site web",
    "05. December 19 technical validation":
      "05. Validation technique du 19 décembre",
    "06. December 20 Academy build and test run":
      "06. Build et tests de l’Académie du 20 décembre",
    "07. Celo Sepolia network configuration":
      "07. Configuration du réseau Celo Sepolia",
    "08. December 19 read-only network checks":
      "08. Vérifications réseau en lecture seule du 19 décembre",
    "09. Community assistance estimate":
      "09. Estimation de l’aide communautaire",
    "10. Agent Network cohort and year-end activity":
      "10. Cohorte du Réseau d’agents et activité de fin d’année",
    "11. Léogâne nursery and original photographs":
      "11. Pépinière de Léogâne et photographies originales",
    "12. Palmiste-à-Vin pilot and irrigation needs":
      "12. Projet pilote de Palmiste-à-Vin et besoins d’irrigation",
    "13. Planned April 2027 planting activity":
      "13. Plantation prévue en avril 2027",
    "14. Academy catalog and lesson-position counts":
      "14. Catalogue de l’Académie et nombre d’emplacements de leçons",
    "15. Academy academic and translation review":
      "15. Révision académique et traduction de l’Académie",
    "16. FreClean prospective collaboration status":
      "16. Statut de collaboration prospective avec FreClean",
    "17. FreClean business profile and founding date":
      "17. Profil et date de fondation de FreClean",
    "18. CeloHT future priorities": "18. Priorités futures de CeloHT",
    "December 19 automated workflow run":
      "Exécution automatisée du 19 décembre",
    "December 19 source commit": "Commit source du 19 décembre",
    "December 19 platform audit": "Audit de la plateforme du 19 décembre",
    "December 20 automated workflow run":
      "Exécution automatisée du 20 décembre",
    "December 20 source commit": "Commit source du 20 décembre",
    "Academy completion report": "Rapport d’achèvement de l’Académie",
    "dApp source repository": "Dépôt source de la dApp",
    "Audit source commit": "Commit source de l’audit",
    "Automated workflow run": "Exécution automatisée du workflow",
    "Commit adding the four original photographs":
      "Commit ajoutant les quatre photographies originales",
    "CeloHT reforestation documentation":
      "Documentation de reboisement de CeloHT",
    "CeloHT 2027 roadmap": "Feuille de route 2027 de CeloHT",
    "December 20 Academy completion report":
      "Rapport d’achèvement de l’Académie du 20 décembre",
    "December 20 Academy audit": "Audit de l’Académie du 20 décembre",
    "Academy audit source commit": "Commit source de l’audit de l’Académie",
    "Academy automated workflow run":
      "Exécution automatisée du workflow de l’Académie",
    "Internal community reporting through December 28, 2026":
      "Données internes de la communauté jusqu’au 28 décembre 2026",
    "June 11, 2026": "11 juin 2026",
    "End of 2026": "Fin 2026",
    "Planned for April 12, 2027": "Prévu le 12 avril 2027",
    "The official Celo-HaiTi GitHub organization links the website and dApp repositories; the dApp repository is the source for application and wallet functionality.":
      "L’organisation officielle Celo-HaiTi sur GitHub référence les dépôts du site web et de la dApp; le dépôt de la dApp constitue la source pour les fonctionnalités de l’application et du portefeuille.",
    "Repository available as of December 28, 2026":
      "Dépôt disponible au 28 décembre 2026",
    "December 19, 2026": "19 décembre 2026",
    "December 20, 2026": "20 décembre 2026",
    "December 20 Academy run: 148 automated tests and 14 E2E tests passed; lint and TypeScript passed; custom-domain build passed; 93 static routes generated.":
      "Campagne de l’Académie du 20 décembre : 148 tests automatisés et 14 tests E2E réussis; lint et TypeScript réussis; build sur domaine personnalisé réussi; 93 routes statiques générées.",
    "Our internal project records place the pilot in Palmiste-à-Vin and identify irrigation as a need. Public pillar documentation describes the reforestation program as being in the design and pilot phase.":
      "Nos dossiers internes situent le projet pilote à Palmiste-à-Vin et identifient l’irrigation comme un besoin. La documentation publique du pilier indique que le programme de reboisement est en phase de conception et de projet pilote.",
    "FreClean's official website describes its cleaning and household-care business and its roots in Léogâne. The April 16, 2025 founding date comes from CeloHT's internal record.":
      "Le site officiel de FreClean présente ses activités de nettoyage et de produits ménagers, ainsi que ses racines à Léogâne. La date de fondation du 16 avril 2025 provient d’un dossier interne de CeloHT.",
    "April 16, 2025": "16 avril 2025",
    "CeloHT website repository": "Dépôt du site web CeloHT",
    "Official No Token Policy": "Politique officielle sans jeton",
    "2026 Report": "Rapport 2026",
    "CeloHT 2026 Year-End Report: Building Digital Access, Education and Environmental Resilience from Haiti":
      "Rapport de fin d’année 2026 de CeloHT : renforcer l’accès numérique, l’éducation et la résilience environnementale depuis Haïti",
    "A dated account of documented community activity, technical testing, Academy development, and the work remaining before CeloHT can describe itself as operational at larger scale.":
      "Une présentation datée des activités communautaires documentées, des essais techniques, du développement de l’Academy et du travail restant avant que CeloHT puisse être présenté comme opérationnel à grande échelle.",
    "Report contents": "Sommaire du rapport",
    Contents: "Sommaire",
    Date: "Date",
    "Evidence status": "Statut des preuves",
    "Continue with the 2027 roadmap": "Continuer avec la feuille de route 2027",
    "See completed work, ongoing development, objectives, and conditional plans.":
      "Voir les activités terminées, les développements en cours, les objectifs et les plans conditionnels.",
    "View roadmap": "Voir la feuille de route",
    "Review transparency": "Examiner la transparence",
    "View source": "Voir la source",
    "Verified public evidence": "Preuve publique vérifiée",
    "Verified repository evidence": "Preuve vérifiée du dépôt",
    "Self-reported / internal record":
      "Déclaration personnelle / dossier interne",
    "1. Official organizational documentation":
      "1. Documentation organisationnelle officielle",
    "2. GitHub repositories and source-code records":
      "2. Dépôts GitHub et sources du code",
    "3. Technical test and build results":
      "3. Résultats des tests techniques et des builds",
    "4. dApp and blockchain verification":
      "4. Vérification de la dApp et de la blockchain",
    "5. Community engagement documentation":
      "5. Documentation de l’engagement communautaire",
    "6. Agent Network records": "6. Données du Réseau d’agents",
    "7. Reforestation documentation": "7. Documentation du reboisement",
    "8. Academy content and academic-review status":
      "8. Contenu de l’Académie et état de la revue académique",
    "9. Partnership documentation": "9. Documentation des partenariats",
    "10. Planned activities and future milestones":
      "10. Activités prévues et jalons futurs",
    "Executive Summary": "Résumé exécutif",
    "About CeloHT": "À propos de CeloHT",
    "Mission and Strategic Priorities": "Mission et priorités stratégiques",
    Education: "Éducation",
    "Agent Network": "Réseau d’agents",
    Reforestation: "Reboisement",
    "Community Engagement and Digital Financial Access":
      "Engagement communautaire et accès financier numérique",
    "dApp Development and Technical Progress":
      "Développement de la dApp et progrès techniques",
    "CeloHT Academy": "Académie CeloHT",
    "Challenges and Lessons Learned": "Défis et enseignements",
    "Transparency and Accountability": "Transparence et responsabilité",
    "2027 Strategic Priorities": "Priorités stratégiques pour 2027",
    "Partnerships and Opportunities": "Partenariats et opportunités",
    Conclusion: "Conclusion",
    "Evidence and Verification Register":
      "Registre des preuves et de la vérification",
    "Reporting cutoff: December 28, 2026. This report separates completed and documented activities from ongoing development, technical testing, proposals, and future plans.":
      "Date limite du rapport : 28 décembre 2026. Ce rapport distingue les activités terminées et documentées du développement en cours, des tests techniques, des propositions et des projets futurs.",
    "CeloHT documented community guidance and Agent Network participation, maintained its Léogâne reforestation foundation, developed CeloHT Academy, and advanced dApp work toward Celo Sepolia Testnet. These activities do not establish fully established operations, a mainnet product, or independently measured impact.":
      "CeloHT a documenté l’accompagnement communautaire et la participation au Réseau d’agents, maintenu sa base de reboisement à Léogâne, développé l’Académie CeloHT et fait progresser la dApp vers Celo Sepolia Testnet. Ces activités n’établissent pas des opérations pleinement installées, un produit sur le réseau principal ni un impact mesuré indépendamment.",
    "The pillars of Education, Agent Network, and Reforestation continue to guide the work. Quantitative claims are limited to figures with a documented source or identified internal record.":
      "Les piliers Éducation, Réseau d’agents et Reboisement continuent de guider le travail. Les affirmations quantitatives sont limitées aux chiffres disposant d’une source documentée ou d’un dossier interne identifié.",
    "Celo-HaiTi is the official organization name and CeloHT is the project name. CeloHT is an open-source, Haiti-rooted initiative within the Celo ecosystem.":
      "Celo-HaiTi est le nom officiel de l’organisation et CeloHT celui du projet. CeloHT est une initiative open source enracinée en Haïti au sein de l’écosystème Celo.",
    "CeloHT is not an investment platform, token project, or speculative financial product. It follows the official No Token Policy.":
      "CeloHT n’est ni une plateforme d’investissement, ni un projet de jeton, ni un produit financier spéculatif. Il respecte la politique officielle No Token.",
    "Its focus includes blockchain education and digital literacy, financial inclusion and digital payment access, Community and Agent Network development, entrepreneurship and practical technology adoption, and environmental sustainability and reforestation.":
      "Son champ d’action comprend l’éducation à la blockchain et la littératie numérique, l’inclusion financière et l’accès aux paiements numériques, le développement communautaire et du Réseau d’agents, l’entrepreneuriat et l’adoption pratique de la technologie, ainsi que la durabilité environnementale et le reboisement.",
    "Official links: Website https://celoht.com/; dApp https://app.celoht.com/; GitHub https://github.com/Celo-HaiTi; Medium https://medium.com/@celoht3/; Contact hello@celoht.com.":
      "Liens officiels : Site web https://celoht.com/ ; dApp https://app.celoht.com/ ; GitHub https://github.com/Celo-HaiTi ; Medium https://medium.com/@celoht3/ ; Contact hello@celoht.com.",
    "CeloHT prioritizes practical, community-centered access to financial knowledge and digital tools while preserving clear boundaries between education, participation, testing, and verified impact.":
      "CeloHT privilégie un accès pratique et communautaire aux connaissances financières et aux outils numériques, tout en maintenant une distinction claire entre l’éducation, la participation, les tests et l’impact vérifié.",
    "Strategic priorities include responsible community education and digital-literacy support, development of a voluntary community support network, a credible Léogâne reforestation pilot, transparent technical testing, and evidence-based reporting.":
      "Les priorités stratégiques comprennent une éducation communautaire responsable, un soutien à la littératie numérique, le développement d’un réseau communautaire bénévole, un pilote crédible de reboisement à Léogâne, des tests techniques transparents et des rapports fondés sur les preuves.",
    "Education remained the entry point to CeloHT’s community work. Guidance covered financial literacy, digital-wallet understanding, wallet security, peer-to-peer transfers, family remittance practices, and responsible use of digital payment tools.":
      "L’éducation est restée le point d’entrée du travail communautaire de CeloHT. Les conseils ont porté sur la littératie financière, la compréhension des portefeuilles numériques, leur sécurité, les transferts pair-à-pair, les pratiques de transfert familial et l’usage responsable des outils de paiement numériques.",
    "The education program is community-oriented and distinct from academic accreditation. Course structures and learning materials may continue to improve through professional linguistic and academic review.":
      "Le programme éducatif est orienté vers la communauté et distinct de toute accréditation académique. Les structures de cours et les supports peuvent continuer à être améliorés par des examens linguistiques professionnels et académiques.",
    "The initial Agent Network cohort included 38 participants: 23 in Haiti and 15 in the diaspora. Year-end internal participation tracking identified 9 active contributors: 1 in Haiti, 1 in Brazil, 3 in Chile, and 4 in the United States.":
      "La première cohorte du Réseau d’agents comptait 38 participants : 23 en Haïti et 15 dans la diaspora. Le suivi interne de fin d’année a identifié 9 contributeurs actifs : 1 en Haïti, 1 au Brésil, 3 au Chili et 4 aux États-Unis.",
    "Initial participation and year-end active contribution are separate measures. The initial cohort is not the year-end active group. Insecurity, violence, and displacement in Haiti significantly constrained our planned activities and consistent community engagement. Risks associated with movement limited safe travel, field coordination, agent coverage, and our ability to recruit and support contributors. These external conditions slowed progress but did not mean we abandoned the initiative.":
      "La participation initiale et la contribution active en fin d’année correspondent à des périodes différentes : la cohorte initiale n’est pas le groupe actif de fin d’année. L’insécurité, la violence et les déplacements en Haïti ont fortement limité nos activités prévues et la continuité de nos échanges avec les communautés. Les risques liés aux déplacements ont restreint les voyages sûrs, la coordination sur le terrain, la couverture des agents ainsi que le recrutement et l’accompagnement des contributeurs. Ces facteurs externes ont ralenti nos progrès sans signifier l’abandon de l’initiative.",
    "This community engagement should not be mistaken for nationwide coverage or an operationally scaled Agent Network. We intend to keep developing the network when safer conditions and practical resources allow.":
      "Cet engagement communautaire ne signifie ni une couverture nationale ni un Réseau d’agents déployé à grande échelle. Nous voulons continuer à développer le réseau lorsque des conditions plus sûres et des ressources pratiques le permettront.",
    "Our nursery in Léogâne was already established and documented in June 2026. The photographs show seedlings and prepared planting areas. It provides an existing foundation for our reforestation pilot, which involves local communities and agricultural stakeholders.":
      "Notre pépinière de Léogâne était déjà établie et documentée en juin 2026. Les photographies montrent des plants et des zones préparées pour la plantation. Elle constitue une base existante pour notre pilote de reboisement, auquel participent les communautés locales et les acteurs agricoles.",
    "The nursery already exists and is a foundation for the pilot. The report does not estimate trees planted, seedlings, species, hectares restored, survival rates, or environmental impact because those records were not provided.":
      "La pépinière constitue une fondation et une ressource existantes pour le pilote, et pas seulement un projet futur. Le rapport n’estime ni arbres plantés, ni plants, ni espèces, ni hectares restaurés, ni taux de survie, ni impact environnemental, faute de données vérifiables.",
    "Irrigation and water access remain practical constraints. A planting activity is planned for April 12, 2027; it is a future planned activity and was not completed in 2026.":
      "L’irrigation et l’accès à l’eau restent des contraintes pratiques. Une activité de plantation est prévue le 12 avril 2027 ; il s’agit d’une activité future, non réalisée en 2026.",
    "Approximately 472 people received guidance or assistance related to Valora and MiniPay, digital wallets, peer-to-peer transfers, family remittances, digital payment access, and informal local cash-reception practices.":
      "Environ 472 personnes ont reçu des conseils ou une assistance concernant Valora et MiniPay, les portefeuilles numériques, les transferts pair-à-pair, les transferts familiaux, l’accès aux paiements numériques et les pratiques informelles locales de réception d’espèces.",
    "This approximate figure represents educational support and practical guidance. It does not represent CeloHT dApp users, verified wallet holders, customers, or blockchain transactions.":
      "Ce chiffre approximatif représente un soutien éducatif et des conseils pratiques. Il ne représente ni les utilisateurs de la dApp CeloHT, ni les détenteurs de portefeuille vérifiés, ni les clients, ni les transactions blockchain.",
    "Informal cash reception was an arrangement involving participating community members and local conditions. It was not an official cash-out service operated by CeloHT, Valora, or MiniPay. It should not be described as guaranteed, institutionally operated, or independently verified.":
      "La réception informelle d’espèces était une pratique impliquant des membres participants de la communauté et les conditions locales. Il ne s’agissait pas d’un service officiel de retrait géré par CeloHT, Valora ou MiniPay. Cette pratique ne doit pas être présentée comme garantie, gérée institutionnellement ou vérifiée indépendamment.",
    "We moved our primary dApp development directly toward Celo Sepolia Testnet, the only network currently configured in the application. Our public dApp is https://app.celoht.com/; the configured network is Celo Sepolia Testnet, Chain ID 11142220. A reachable interface and network selection do not establish that every user workflow is operational.":
      "Nous avons orienté directement le développement de notre dApp principale vers Celo Sepolia Testnet, le seul réseau actuellement configuré dans l’application. Notre dApp publique est accessible à l’adresse https://app.celoht.com/ ; le réseau configuré est Celo Sepolia Testnet, Chain ID 11142220. La disponibilité de l’interface et la sélection du réseau ne prouvent pas que tous les parcours utilisateurs sont opérationnels.",
    "The official dApp is https://app.celoht.com/. The target network is Celo Sepolia Testnet, Chain ID 11142220.":
      "La dApp officielle est https://app.celoht.com/. Le réseau cible est Celo Sepolia Testnet, ID de chaîne 11142220.",
    "CeloHT Academy supports five language options: Haitian Creole, English, Spanish, French, and Brazilian Portuguese. Language-selector availability does not establish professional translation or academic approval.":
      "CeloHT Academy prend en charge cinq langues : créole haïtien, anglais, espagnol, français et portugais brésilien. La disponibilité d’un sélecteur de langue ne prouve ni une traduction professionnelle ni une approbation académique.",
    "Difficult operating conditions, insecurity, and displacement affected community participation. Backend reliability and the reported unavailable rateLimitStore require evidence-based follow-up before broader testing.":
      "Les conditions difficiles d’exercice, l’insécurité et les déplacements ont affecté la participation communautaire. La fiabilité du backend et le rateLimitStore signalé comme indisponible doivent faire l’objet d’un suivi fondé sur des preuves avant toute expansion des tests.",
    "Planned priorities include improving dApp reliability, determining the current backend infrastructure status, advancing Sepolia verification, improving CeloHT Academy content quality, completing professional linguistic review and academic review, and expanding responsible community testing.":
      "Les priorités prévues comprennent l’amélioration de la fiabilité de la dApp, la vérification de l’état actuel du backend, l’avancement des contrôles sur Sepolia, l’amélioration du contenu de CeloHT Academy, les examens professionnels linguistiques et académiques, et l’expansion responsable des tests communautaires.",
    "The December 19, 2026 technical audit separately recorded 141 automated tests passed, 14 browser E2E tests passed, lint and TypeScript checks passed, a custom-domain build passed, the dApp endpoint returned HTTP 200, Celo Sepolia Chain ID verification, and deployed contract bytecode checks.":
      "L’audit technique du 19 décembre 2026 a enregistré séparément 141 tests automatisés réussis, 14 tests E2E navigateur réussis, les contrôles lint et TypeScript réussis, un build de domaine personnalisé réussi, une réponse HTTP 200 de la dApp, la vérification de l’ID de chaîne Celo Sepolia et des contrôles du bytecode des contrats déployés.",
    "The December 20, 2026 Academy completion record separately recorded 148 automated tests passed, lint and TypeScript checks passed, a custom-domain build passed, and 93 static routes generated. The 141 and 148-test records are not one combined suite.":
      "Le dossier d’avancement de l’Académie du 20 décembre 2026 a enregistré séparément 148 tests automatisés réussis, les contrôles lint et TypeScript réussis, un build de domaine personnalisé réussi et 93 routes statiques générées. Les dossiers de 141 et 148 tests ne constituent pas une seule suite combinée.",
    "These checks establish interface availability and selected build, test, network-read, or bytecode results only. They do not independently prove wallet signing, state-changing transactions, live database persistence, complete RLS verification, backend reliability, certificate issuance, or mainnet readiness. CeloHT has no verified Mainnet deployment; any future deployment depends on verified deployment metadata, security review, and required operational approvals.":
      "Ces contrôles établissent uniquement la disponibilité de l’interface et certains résultats de build, de tests, de lecture réseau ou de bytecode. Ils ne prouvent pas la signature par portefeuille, les transactions modifiant l’état, la persistance des données, la fiabilité complète du backend ou l’émission de certificats. Aucun déploiement Mainnet de CeloHT n’est vérifié ; tout déploiement futur dépendra de métadonnées vérifiées, d’un examen de sécurité et des approbations opérationnelles requises.",
    "The audit found 0 of 60 courses passing the complete content publication audit, 0 courses declaring complete professional translation, 0 courses declaring professional review, and 0 academically approved and published lesson pages. Generated or fallback content was present; all course records remain in_review and not_reviewed.":
      "L’audit a constaté que 0 cours sur 60 satisfaisaient à l’audit complet de publication, que 0 cours déclaraient une traduction professionnelle complète ou une revue professionnelle et qu’aucune page de leçon n’était à la fois approuvée académiquement et publiée. Du contenu généré ou de remplacement était présent ; tous les dossiers de cours restent in_review et not_reviewed.",
    "Technical development and academic/content readiness are separate dimensions. Draft lesson outlines and generated or fallback material are not completed academic content. Content validation, professional translation, and academic review remain ahead; we do not claim certificate issuance or an operational certificate system.":
      "Le développement technique et la préparation académique ou éditoriale sont deux aspects distincts. Les plans de leçons à l’état de brouillon et le contenu généré ou de remplacement ne constituent pas des contenus académiques achevés. La validation du contenu, la traduction professionnelle et la revue académique restent à faire ; nous ne prétendons pas délivrer des certificats ni disposer d’un système de certification opérationnel.",
    "Backend/API HTTP 503 was reported on December 19 due to an unavailable rateLimitStore. This report does not claim that the issue remains unresolved or was fixed on December 28 without current live-service or repository evidence.":
      "Une réponse Backend/API HTTP 503 a été signalée le 19 décembre en raison d’un rateLimitStore indisponible. Ce rapport ne prétend pas que le problème demeure non résolu ou qu’il a été corrigé le 28 décembre sans preuve actuelle du service en ligne ou du dépôt.",
    "The December 20 audit recorded 60 courses, 12 categories, 3,640 lesson positions per language, and 18,200 language-position entries across five languages. These are course and lesson positions, not 18,200 completed, reviewed, or published lessons.":
      "L’audit du 20 décembre a enregistré 60 cours, 12 catégories, 3 640 positions de leçons par langue et 18 200 entrées langue-position sur cinq langues. Il s’agit de positions de cours et de leçons, pas de 18 200 leçons terminées, relues ou publiées.",
    "The audit found 0 of 60 courses passing the complete content publication audit, 0 courses declaring complete professional translation, 0 courses declaring professional review, and 0 academically approved and published lesson pages. Generated or fallback content was present.":
      "L’audit a constaté que 0 cours sur 60 réussissaient l’audit complet de publication, 0 cours ne déclaraient une traduction professionnelle complète, 0 cours ne déclarait une revue professionnelle, et 0 page de leçon académiquement approuvée et publiée n’était enregistrée. Du contenu généré ou de secours était présent.",
    "Technical development and academic/content readiness are separate dimensions. Draft or generated lesson positions should not be marketed as completed academic content. No certificate issuance or operational certificate system is claimed.":
      "Le développement technique et la préparation académique ou éditoriale sont deux dimensions distinctes. Les positions de leçons brouillon ou générées ne doivent pas être commercialisées comme du contenu académique terminé. Aucun système opérationnel de délivrance de certificats n’est revendiqué.",
    "Technical records show 148 automated tests passed and 93 static routes generated on December 20. This is separate from the December 19 dApp verification record.":
      "Les dossiers techniques indiquent 148 tests automatisés réussis et 93 routes statiques générées le 20 décembre. Cette vérification est distincte du dossier de vérification de la dApp du 19 décembre.",
    "Canonical identity, mission, pillars, No Token Policy, founder role, governance hierarchy, and the distinction between planned and operational status.":
      "Identité canonique, mission, piliers, politique No Token, rôle du fondateur, hiérarchie de gouvernance et distinction entre statuts prévu et opérationnel.",
    "Published governance model: collective decision-making, proposal and decision distinction, and Founder status without unilateral authority.":
      "Modèle de gouvernance publié : décision collective, distinction entre proposition et décision, et statut de Fondateur sans autorité unilatérale.",
    "Official Celo-HaiTi organization, flagship repository, website repository, dApp repository, and smart-contract repository references.":
      "Références de l’organisation officielle Celo-HaiTi, du dépôt phare, du site web, de la dApp et des contrats intelligents.",
    "The website source proves static-export implementation and public documentation, while the external dApp repository is the evidence source for dApp and wallet functionality.":
      "Le code du site démontre une exportation statique et une documentation publique, tandis que le dépôt externe de la dApp constitue la source de preuves pour ses fonctionnalités de portefeuille.",
    "December 19 record: 141 automated tests and 14 browser E2E tests passed; lint and TypeScript passed; custom-domain build passed.":
      "Dossier du 19 décembre : 141 tests automatisés et 14 tests E2E navigateur réussis ; lint et TypeScript réussis ; build du domaine personnalisé réussi.",
    "December 20 Academy completion record: 148 automated tests passed; lint and TypeScript passed; custom-domain build passed; 93 static routes generated.":
      "Dossier d’avancement de l’Académie du 20 décembre : 148 tests automatisés réussis ; lint et TypeScript réussis ; build du domaine personnalisé réussi ; 93 routes statiques générées.",
    "Public dApp interface endpoint and Celo Sepolia Testnet configuration; Chain ID 11142220.":
      "Point d’accès public de la dApp et configuration de Celo Sepolia Testnet ; ID de chaîne 11142220.",
    "December 19 read-only network and contract bytecode checks. These do not establish wallet signing or state-changing transactions.":
      "Contrôles en lecture du réseau et du bytecode des contrats effectués le 19 décembre. Ils ne prouvent ni la signature de portefeuille ni les transactions modifiant l’état.",
    "The 472 guidance/accompaniment figure is a community reporting estimate. It excludes dApp users, verified wallet holders, customers, and transactions.":
      "Le chiffre de 472 personnes accompagnées ou conseillées est une estimation communautaire. Il exclut les utilisateurs de la dApp, les détenteurs de portefeuille vérifiés, les clients et les transactions.",
    "Initial cohort: 38 participants (23 Haiti, 15 diaspora). Year-end active contributors: 9 (1 Haiti, 1 Brazil, 3 Chile, 4 United States). Participation was voluntary and unpaid.":
      "Cohorte initiale : 38 participants (23 Haïti, 15 diaspora). Contributeurs actifs en fin d’année : 9 (1 Haïti, 1 Brésil, 3 Chili, 4 États-Unis). Participation volontaire et non rémunérée.",
    "April 12, 2027 planting activity is a future planned milestone, not a completed 2026 activity.":
      "L’activité de plantation du 12 avril 2027 est un jalon futur prévu, pas une activité réalisée en 2026.",
    "December 20 audit: 60 courses, 12 categories, 3,640 lesson positions per language, and 18,200 language-position entries. None of the 60 courses passed the complete publication audit.":
      "Audit du 20 décembre : 60 cours, 12 catégories, 3 640 positions de leçons par langue et 18 200 entrées langue-position. Aucun des 60 cours n’a passé l’audit complet de publication.",
    "Five language options are recorded as supported, but the audit recorded no course declaring complete professional translation or professional review and no academically approved and published lesson pages.":
      "Cinq options linguistiques sont enregistrées comme prises en charge, mais aucun cours ne déclare une traduction professionnelle complète ou une revue professionnelle, et aucune page de leçon approuvée académiquement et publiée n’est enregistrée.",
    "FreClean is identified as Strategic Collaborator (Prospective) in the applicable partnership classification. No public Partnership Registry change is represented as evidence of an upgrade, and we report no executed agreement or committed funding.":
      "FreClean est classée comme collaboratrice stratégique prospective. Aucun changement du Registre public des partenariats ne confirme une évolution de ce statut ; nous ne déclarons ni accord signé ni financement engagé.",
    "FreClean is an independent Haiti-based cleaning services and household-care products business founded in Léogâne on April 16, 2025.":
      "FreClean est une entreprise indépendante haïtienne de services de nettoyage et de produits d’entretien ménager, fondée à Léogâne le 16 avril 2025.",
    "The 2027 roadmap remains conditional: dApp reliability, backend follow-up, Sepolia verification, Academy review, responsible Agent Network development, and Léogâne reforestation work.":
      "La feuille de route 2027 reste conditionnelle : fiabilité de la dApp, suivi du backend, vérification sur Sepolia, revue de l’Académie, développement responsable du Réseau d’agents et travaux de reboisement à Léogâne.",
    "The report body is available in English, French, Haitian Creole, Spanish, and Brazilian Portuguese. Technical terms and official names are preserved consistently across the supported languages.":
      "Le corps du rapport est disponible en anglais, français, créole haïtien, espagnol et portugais brésilien. Les termes techniques et les noms officiels sont conservés de manière cohérente dans toutes les langues prises en charge.",
    "The year reinforced the need to distinguish informal community accompaniment from formal financial or infrastructure operations, and to avoid treating testnet interface checks or automated tests as proof of database persistence, signing, transactions, or mainnet readiness.":
      "Cette année a confirmé la nécessité de distinguer l’accompagnement communautaire informel des opérations financières ou infrastructurelles formelles, et de ne pas considérer les contrôles d’interface du testnet ou les tests automatisés comme preuve de persistance en base, de signature, de transactions ou de préparation au réseau principal.",
    "CeloHT reports completed activity, existing infrastructure, community engagement, technical testing, ongoing development, and future objectives separately. Public claims identify evidence and status.":
      "CeloHT présente séparément les activités terminées, les infrastructures existantes, l’engagement communautaire, les tests techniques, le développement en cours et les objectifs futurs. Les affirmations publiques indiquent les preuves et le statut.",
    "The published governance framework distinguishes proposal, public review, collective decision, documented outcome, and implementation. Johnny Dubic is permanently recognized as Founder, not CEO. Founder recognition does not create ownership, voting rights, a Governance Council seat, veto power, or unilateral authority.":
      "Le cadre de gouvernance publié distingue la proposition, la consultation publique, la décision collective, le résultat documenté et la mise en œuvre. Johnny Dubic est reconnu comme Fondateur, et non comme directeur général. Cette reconnaissance ne crée ni propriété, ni droit de vote, ni siège au Conseil de gouvernance, ni droit de veto, ni autorité unilatérale.",
    "The Governance Council is not assumed to be formally constituted from this report alone. Any council or other governance authority must derive from the published collective process.":
      "Le Conseil de gouvernance n’est pas présumé formellement constitué sur la seule base de ce rapport. Toute instance ou autorité doit découler du processus collectif publié.",
    "CeloHT plans to continue developing the Agent Network, supporting the Léogâne reforestation pilot, addressing irrigation and water access, seeking institutional and financial partnerships, and improving transparency and impact measurement.":
      "CeloHT prévoit de continuer à développer le Réseau d’agents, soutenir le pilote de reboisement de Léogâne, améliorer l’irrigation et l’accès à l’eau, rechercher des partenariats institutionnels et financiers, et renforcer la transparence et la mesure d’impact.",
    "These priorities are planned activities, not completed 2026 achievements.":
      "Ces priorités sont des activités prévues, pas des réalisations de 2026 déjà achevées.",
    "The relationship between CeloHT and FreClean represents an opportunity to connect open-source digital infrastructure with practical commercial activity, including digital payment access, technology integration, and entrepreneurship. FreClean maintains its own business identity, operations, and roadmap; it is not our subsidiary or department.":
      "Nous étudions une possibilité de relier des infrastructures numériques open source à une activité commerciale concrète, notamment l’accès aux paiements numériques, l’intégration technologique et l’entrepreneuriat. Cette piste reste à l’étude ; FreClean demeure une entreprise indépendante avec sa propre identité, ses activités et sa feuille de route, et n’est ni notre filiale ni notre département.",
    "No partnership or funding is inferred from an opportunity. Existing or future collaboration is identified only where supported by documented approval and public registry evidence.":
      "Aucun partenariat ni financement n’est déduit d’une simple opportunité. Toute collaboration existante ou future est identifiée uniquement lorsqu’elle est appuyée par une approbation documentée et des preuves du registre public.",
    "In 2026, we expanded our course catalog, maintained our Léogâne reforestation foundation, supported community access to digital tools, and advanced dApp development toward Sepolia. We enter 2027 with the work ahead clearly in view.":
      "En 2026, nous avons élargi notre catalogue de cours, poursuivi notre base de reboisement à Léogâne, accompagné l’accès communautaire aux outils numériques et fait avancer le développement de la dApp vers Sepolia. Nous abordons 2027 avec une vision claire du travail restant.",
    "The 2027 objective is to improve the quality and verifiability of our work while strengthening local trust and institutional relationships, not to imply immediate scale or operational maturity.":
      "En 2027, nous voulons améliorer la qualité et la vérifiabilité de notre travail et renforcer la confiance locale ainsi que les relations institutionnelles, sans laisser entendre que nous avons déjà atteint une grande échelle ou une pleine maturité opérationnelle.",
    "This register identifies the public or repository evidence available for the report as of December 28, 2026. “Verified public evidence” means a public source can support the statement; “verified repository evidence” means it is supported by this repository or its cited source; “self-reported / internal record” means the report is based on a statement or record that has not been independently published through a public audit source.":
      "Ce registre identifie les preuves publiques ou celles du dépôt disponibles pour le rapport au 28 décembre 2026. « Preuve publique vérifiée » signifie qu’une source publique peut appuyer l’affirmation ; « preuve vérifiée du dépôt » signifie qu’elle est appuyée par ce dépôt ou sa source citée ; « déclaration personnelle / dossier interne » signifie que le rapport repose sur une déclaration ou un dossier non publié indépendamment dans une source d’audit publique.",
    "Absence from this register does not prove that an activity or capability does not exist. It means the report does not claim it as independently verified.":
      "L’absence d’un élément de ce registre ne prouve pas que l’activité ou la capacité n’existe pas. Cela signifie simplement que le rapport ne la présente pas comme vérifiée indépendamment.",
    "As of December 28, 2026, we are reporting completed and documented activities separately from work in progress, technical testing, and future plans.":
      "Au 28 décembre 2026, nous présentons séparément les activités achevées et documentées, le travail en cours, les tests techniques et les projets futurs.",
    "In 2026, we worked across our three pillars: Education, Agent Network, and Reforestation. We developed our Academy catalog, provided community guidance, maintained our existing tree nursery in Léogâne, and continued dApp development and testing. This work does not establish fully scaled operations or independently measured impact.":
      "En 2026, nous avons travaillé autour de nos trois piliers : l’éducation, le Réseau d’agents et le reboisement. Nous avons développé le catalogue de notre Académie, accompagné la communauté, entretenu notre pépinière existante à Léogâne et poursuivi le développement et les tests de la dApp. Ces activités ne signifient ni que nos opérations ont atteint une grande échelle ni que leur impact a été mesuré indépendamment.",
    "Our three pillars, Education, Agent Network, and Reforestation, continue to guide our work. We distinguish documented results from ongoing work and future objectives.":
      "Nos trois piliers, l’éducation, le Réseau d’agents et le reboisement, continuent de guider notre travail. Nous distinguons les résultats documentés du travail en cours et des objectifs futurs.",
    "Celo-HaiTi is our official organization name, and CeloHT is our project. We are an open-source, Haiti-rooted initiative in the Celo ecosystem.":
      "Celo-HaiTi est le nom officiel de notre organisation et CeloHT est notre projet. Nous sommes une initiative open source enracinée en Haïti au sein de l’écosystème Celo.",
    "Our work brings together blockchain education and digital literacy, financial inclusion and digital payment access, community support through our Agent Network, entrepreneurship, and environmental sustainability and reforestation.":
      "Notre travail associe l’éducation à la blockchain et la littératie numérique, l’inclusion financière et l’accès aux paiements numériques, le soutien communautaire par notre Réseau d’agents, l’entrepreneuriat, ainsi que la durabilité environnementale et le reboisement.",
    "Official links: Website https://celoht.com/; dApp https://app.celoht.com/; GitHub https://github.com/Celo-HaiTi; Medium article https://medium.com/@celoht3/celoht-2026-year-end-report-7dd1a3c8a4e3; Contact hello@celoht.com.":
      "Liens officiels : site https://celoht.com/ ; dApp https://app.celoht.com/ ; GitHub https://github.com/Celo-HaiTi ; article Medium https://medium.com/@celoht3/celoht-2026-year-end-report-7dd1a3c8a4e3 ; contact hello@celoht.com.",
    "We prioritize practical, community-centered access to financial knowledge and digital tools. We distinguish education, participation, testing, and verified outcomes.":
      "Nous privilégions un accès concret et centré sur les communautés aux connaissances financières et aux outils numériques. Nous distinguons l’éducation, la participation, les tests et les résultats vérifiés.",
    "We focus on responsible community education, digital-literacy support, a voluntary community support network, a Léogâne reforestation pilot, transparent technical testing, and evidence-based reporting.":
      "Nous nous concentrons sur une éducation communautaire responsable, le soutien à la littératie numérique, un réseau volontaire de soutien communautaire, un projet pilote de reboisement à Léogâne, des tests techniques transparents et des rapports fondés sur des preuves.",
    "We used education as an entry point for community support. Our guidance covered financial literacy, digital wallets and their security, peer-to-peer transfers, family remittances, and responsible use of digital payment tools.":
      "Nous avons fait de l’éducation un point de départ pour soutenir les communautés. Nos conseils ont porté sur la littératie financière, les portefeuilles numériques et leur sécurité, les transferts de pair à pair, les transferts familiaux et l’utilisation responsable des outils de paiement numérique.",
    "Our community education is not academic accreditation. We have developed the Academy catalog, while course content, professional translation, and academic review still require substantial work.":
      "Notre éducation communautaire ne constitue pas une accréditation académique. Nous avons développé le catalogue de l’Académie, mais le contenu des cours, la traduction professionnelle et la revue académique nécessitent encore un travail important.",
    "Tree Nursery": "Pépinière",
    "Palmiste-à-Vin Pilot Project": "Projet pilote de Palmiste-à-Vin",
    "Our reforestation pilot is located in the Fifth Section of Palmiste-à-Vin, Léogâne, Haiti. Through this pilot, we are working toward environmental sustainability and local community development; we do not claim that the entire area has been restored.":
      "Notre projet pilote de reboisement se situe dans la Cinquième Section de Palmiste-à-Vin, à Léogâne, en Haïti. Par ce projet, nous œuvrons en faveur de la durabilité environnementale et du développement communautaire local ; nous ne prétendons pas que toute la zone a été restaurée.",
    "Irrigation and Support for Local Farmers":
      "Irrigation et soutien aux agriculteurs locaux",
    "We are seeking financial support to develop an irrigation project connected to our reforestation initiative. We intend for it to facilitate planting, help maintain planted areas, improve water access, and support local farmers in Palmiste-à-Vin, linking reforestation, agriculture, and community development. Irrigation infrastructure is not yet installed or operational.":
      "Nous recherchons un soutien financier pour développer un projet d’irrigation lié à notre initiative de reboisement. Nous voulons qu’il facilite les plantations, contribue à l’entretien des zones plantées, améliore l’accès à l’eau et soutienne les agriculteurs locaux de Palmiste-à-Vin, en reliant reboisement, agriculture et développement communautaire. L’infrastructure d’irrigation n’est pas encore installée ni opérationnelle.",
    "2027 Planting Plans": "Plans de plantation pour 2027",
    "We plan a planting activity for April 12, 2027. Our objective throughout 2027 is to continue planting activities; these are plans, not completed achievements.":
      "Nous prévoyons une activité de plantation le 12 avril 2027. Notre objectif est de poursuivre les plantations tout au long de 2027 ; il s’agit de projets et non de réalisations déjà accomplies.",
    "We will report environmental totals and outcomes when records are available to support them.":
      "Nous communiquerons des données et des résultats environnementaux lorsque des dossiers permettront de les étayer.",
    "In our community reporting, we estimate that approximately 472 people received guidance or assistance related to Valora and MiniPay, digital wallets, peer-to-peer transfers, family remittances, digital payment access, and informal local cash-reception practices.":
      "Dans nos rapports communautaires, nous estimons qu’environ 472 personnes ont reçu des conseils ou une assistance concernant Valora et MiniPay, les portefeuilles numériques, les transferts de pair à pair, les transferts familiaux, l’accès aux paiements numériques et les pratiques locales informelles de réception d’espèces.",
    "We use this approximate figure to describe educational support and practical guidance, not CeloHT dApp users, verified wallet holders, customers, or blockchain transactions.":
      "Nous utilisons cette estimation pour décrire le soutien éducatif et les conseils pratiques, et non le nombre d’utilisateurs de la dApp CeloHT, de détenteurs de portefeuilles vérifiés, de clients ou de transactions blockchain.",
    "Informal cash reception involved participating community members and local conditions. We did not operate it as an official cash-out service, and we do not describe it as guaranteed or independently verified.":
      "La réception informelle d’espèces dépendait des membres participants de la communauté et des conditions locales. Nous ne l’exploitions pas comme un service officiel de retrait et ne la présentons ni comme garantie ni comme vérifiée indépendamment.",
    "We faced difficult operating conditions and insecurity in Haiti, which constrained safe in-person support and participation. We also identified backend reliability and a reported unavailable rateLimitStore as items requiring evidence-based follow-up before broader testing.":
      "Nous avons fait face à des conditions opérationnelles difficiles et à l’insécurité en Haïti, qui limitaient le soutien et la participation en personne en toute sécurité. Nous avons également relevé la fiabilité du backend et l’indisponibilité signalée de rateLimitStore comme des points à vérifier avant d’élargir les tests.",
    "We learned to distinguish informal community support from formal financial or infrastructure operations, and not to treat testnet interface checks or automated tests as proof of database persistence, signing, transactions, or mainnet readiness.":
      "Nous avons appris à distinguer le soutien communautaire informel des opérations financières ou d’infrastructure formelles, et à ne pas considérer les contrôles d’interface sur testnet ni les tests automatisés comme des preuves de persistance en base de données, de signature, de transactions ou de préparation au mainnet.",
    "We report completed activities, existing resources, community engagement, technical testing, ongoing development, and future objectives separately. We identify the evidence and status behind our public claims.":
      "Nous présentons séparément les activités achevées, les ressources existantes, l’engagement communautaire, les tests techniques, le développement en cours et les objectifs futurs. Nous précisons les preuves et le statut qui étayent nos déclarations publiques.",
    "We follow our published governance framework, which distinguishes proposals, public review, collective decisions, documented outcomes, and implementation. Johnny Dubic is recognized as our Founder; this recognition does not create ownership, voting rights, a Governance Council seat, veto power, or unilateral authority.":
      "Nous suivons notre cadre de gouvernance publié, qui distingue les propositions, l’examen public, les décisions collectives, les résultats documentés et leur mise en œuvre. Johnny Dubic est reconnu comme notre Fondateur ; cette reconnaissance ne lui confère ni propriété, ni droit de vote, ni siège au Conseil de gouvernance, ni droit de veto, ni autorité unilatérale.",
    "We do not treat this report alone as proof that a Governance Council has been formally constituted. Any governance authority must follow the published collective process.":
      "Nous ne considérons pas ce rapport, à lui seul, comme la preuve qu’un Conseil de gouvernance a été officiellement constitué. Toute autorité de gouvernance doit découler du processus collectif publié.",
    "We provide this report in English, French, Haitian Creole, Spanish, and Brazilian Portuguese. The course titles in our catalog remain in English pending professional translation review.":
      "Nous publions ce rapport en anglais, français, créole haïtien, espagnol et portugais brésilien. Les titres des cours de notre catalogue restent en anglais dans l’attente d’une révision professionnelle de leur traduction.",
    "We plan to improve dApp reliability, verify current backend status, advance Sepolia checks, improve Academy content quality, complete professional linguistic and academic review, and expand responsible community testing.":
      "Nous prévoyons d’améliorer la fiabilité de la dApp, de vérifier l’état actuel du backend, de poursuivre les contrôles sur Sepolia, d’améliorer la qualité du contenu de l’Académie, d’achever les revues linguistiques professionnelles et académiques et d’élargir les tests communautaires de manière responsable.",
    "We plan to continue developing the Agent Network when security conditions and practical resources allow, support the Palmiste-à-Vin reforestation pilot, seek financial support for irrigation and local farmers, and improve transparency and impact measurement.":
      "Nous prévoyons de poursuivre le développement du Réseau d’agents lorsque la sécurité et les ressources pratiques le permettront, de soutenir le projet pilote de reboisement de Palmiste-à-Vin, de rechercher un financement pour l’irrigation et les agriculteurs locaux, et d’améliorer la transparence et la mesure de l’impact.",
    "These are our planned activities, not achievements completed in 2026.":
      "Il s’agit de nos projets, et non de réalisations accomplies en 2026.",
    "We use this register to identify public and repository evidence available as of December 28, 2026. We distinguish verifiable public sources, evidence in this repository or cited sources, and internal records that have not been independently published.":
      "Nous utilisons ce registre pour recenser les preuves publiques et celles des dépôts disponibles au 28 décembre 2026. Nous distinguons les sources publiques vérifiables, les éléments présents dans ce dépôt ou les sources citées, et les dossiers internes qui n’ont pas été publiés de façon indépendante.",
    "If an item is absent from this register, we are not claiming it as independently verified; that absence does not prove that the activity or capability does not exist.":
      "Si un élément ne figure pas dans ce registre, nous ne le présentons pas comme vérifié indépendamment ; cette absence ne prouve pas que l’activité ou la capacité n’existe pas.",
    "CANONICAL_TRUTH.md": "CANONICAL_TRUTH.md",
    "Official Celo-HaiTi governance policy":
      "Politique officielle de gouvernance de Celo-HaiTi",
    "Celo-HaiTi GitHub organization": "Organisation Celo-HaiTi sur GitHub",
    "celoht-dapp": "celoht-dapp",
    "Official dApp": "dApp officielle",
    "Our nursery was established and documented in June 2026. The original photographs show seedlings and prepared planting areas and are presented directly below the Tree Nursery subsection.":
      "Notre pépinière a été établie et documentée en juin 2026. Les photographies originales montrent des plants et des zones préparées pour la plantation ; elles figurent juste sous la sous-section consacrée à la pépinière.",
    "Our pilot is in the Fifth Section of Palmiste-à-Vin. We are seeking financial support for irrigation intended to facilitate planting, water access, and support for local farmers.":
      "Notre projet pilote se déroule dans la Cinquième Section de Palmiste-à-Vin. Nous recherchons un soutien financier pour l’irrigation afin de faciliter les plantations, l’accès à l’eau et le soutien aux agriculteurs locaux.",
    "We plan a planting activity on April 12, 2027 and aim to continue planting throughout 2027; these plans are not completed 2026 activities.":
      "Nous prévoyons une activité de plantation le 12 avril 2027 et souhaitons poursuivre les plantations toute l’année 2027 ; ces projets ne sont pas des activités accomplies en 2026.",
    "Our source catalog contains 60 course entries across 12 categories. The audit recorded 3,640 lesson positions per language and 18,200 language-position entries across five languages; no course passed the complete content publication audit.":
      "Notre catalogue source comprend 60 cours répartis en 12 catégories. L’audit a relevé 3 640 positions de leçons par langue et 18 200 entrées langue-position pour cinq langues ; aucun cours n’a satisfait à l’audit complet de publication du contenu.",
    "Academy course catalog source":
      "Source du catalogue des cours de l’Académie",
    "All 60 catalog entries are in_review and not_reviewed. The audit recorded no complete professional translations, professional reviews, or academically approved and published lesson pages.":
      "Les 60 entrées du catalogue sont marquées in_review et not_reviewed. L’audit n’a relevé aucune traduction professionnelle complète, aucune revue professionnelle et aucune page de leçon approuvée académiquement et publiée.",
    "FreClean is an independent business and a prospective strategic collaborator. We claim no executed partnership agreement or committed funding.":
      "FreClean est une entreprise indépendante et un collaborateur stratégique potentiel. Nous ne déclarons ni accord de partenariat signé ni financement engagé.",
    "CeloHT partnerships policy": "Politique de partenariat de CeloHT",
    "FreClean official website": "Site officiel de FreClean",
    "CeloHT roadmap": "Feuille de route de CeloHT",
  },
  ht: {
    "CeloHT 2026 Year-End Report: Building Digital Access, Education and Environmental Resilience from Haiti":
      "Rapò CeloHT pou Fen Ane 2026: Devlopman Aksè Dijital, Edikasyon ak Rezilyans Anviwònmantal ann Ayiti",
    "Our 2026 account of the work we carried forward across education, community support, digital access, and reforestation, including the constraints we faced and the work ahead.":
      "Men travay nou te mennen an 2026 nan edikasyon, sipò kominotè, aksè dijital ak rebwazman, ansanm ak difikilte nou te rankontre ak sa ki rete pou fèt.",
    "As of December 28, 2026, we are reporting completed and documented activities separately from work in progress, technical testing, and future plans.":
      "Nan dat 28 desanm 2026, n ap prezante aktivite ki fini epi dokimante yo apa ak travay k ap kontinye, tès teknik yo ak plan pou lavni.",
    "In 2026, we worked across our three pillars: Education, Agent Network, and Reforestation. We developed our Academy catalog, provided community guidance, maintained our existing tree nursery in Léogâne, and continued dApp development and testing. This work does not establish fully scaled operations or independently measured impact.":
      "An 2026, nou te travay sou twa poto mitan nou yo: Edikasyon, Rezo Ajan ak Rebwazman. Nou te devlope katalòg Akademi nou an, bay kominote a konsèy, etabli epi dokimante pepinyè nou an nan Leyogàn, epi kontinye devlope ak teste dApp la. Sa pa vle di nou te deja rive opere sou gwo echèl oswa nou te mezire enpak la endepandamman.",
    "Our three pillars, Education, Agent Network, and Reforestation, continue to guide our work. We distinguish documented results from ongoing work and future objectives.":
      "Twa poto mitan nou yo, Edikasyon, Rezo Ajan ak Rebwazman, kontinye gide travay nou. Nou fè diferans ant rezilta ki dokimante, travay k ap kontinye ak objektif pou lavni.",
    "Celo-HaiTi is our official organization name, and CeloHT is our project. We are an open-source, Haiti-rooted initiative in the Celo ecosystem.":
      "Celo-HaiTi se non òganizasyon ofisyèl nou an, epi CeloHT se pwojè nou an. Nou se yon inisyativ sous louvri ki anrasinen an Ayiti, nan ekosistèm Celo a.",
    "Our work brings together blockchain education and digital literacy, financial inclusion and digital payment access, community support through our Agent Network, entrepreneurship, and environmental sustainability and reforestation.":
      "Travay nou rasanble edikasyon blockchain ak alfabetizasyon dijital, enklizyon finansye ak aksè peman dijital, sipò kominotè atravè Rezo Ajan nou an, antreprenarya, ansanm ak dirabilite anviwònman ak rebwazman.",
    "Official links: Website https://celoht.com/; dApp https://app.celoht.com/; GitHub https://github.com/Celo-HaiTi; Medium article https://medium.com/@celoht3/celoht-2026-year-end-report-7dd1a3c8a4e3; Contact hello@celoht.com.":
      "Lyen ofisyèl: Sitwèb https://celoht.com/; dApp https://app.celoht.com/; GitHub https://github.com/Celo-HaiTi; Atik Medium https://medium.com/@celoht3/celoht-2026-year-end-report-7dd1a3c8a4e3; Kontak hello@celoht.com.",
    "We prioritize practical, community-centered access to financial knowledge and digital tools. We distinguish education, participation, testing, and verified outcomes.":
      "Nou bay priyorite aksè pratik ak santre sou kominote a nan konesans finansye ak zouti dijital. Nou fè diferans ant edikasyon, patisipasyon, tès ak rezilta verifye.",
    "We focus on responsible community education, digital-literacy support, a voluntary community support network, a Léogâne reforestation pilot, transparent technical testing, and evidence-based reporting.":
      "Nou konsantre sou edikasyon kominotè responsab, sipò alfabetizasyon dijital, yon rezo sipò kominotè volontè, yon pwojè pilòt rebwazman nan Leyogàn, tès teknik transparan ak rapò ki baze sou prèv.",
    "We used education as an entry point for community support. Our guidance covered financial literacy, digital wallets and their security, peer-to-peer transfers, family remittances, and responsible use of digital payment tools.":
      "Nou te sèvi ak edikasyon kòm yon premye etap pou sipòte kominote a. Konsèy nou yo te kouvri alfabetizasyon finansye, bous dijital ak sekirite yo, transfè moun-an-moun, transfè lajan pou fanmi, ak itilizasyon responsab zouti peman dijital.",
    "Our community education is not academic accreditation. We have developed the Academy catalog, while course content, professional translation, and academic review still require substantial work.":
      "Edikasyon kominotè nou an pa yon akreditasyon akademik. Nou te devlope katalòg Akademi an, men kontni kou yo, tradiksyon pwofesyonèl ak revizyon akademik toujou mande anpil travay.",
    "Initial participation and year-end active contribution are separate measures. The initial cohort is not the year-end active group. Insecurity, violence, and displacement in Haiti significantly constrained our planned activities and consistent community engagement. Risks associated with movement limited safe travel, field coordination, agent coverage, and our ability to recruit and support contributors. These external conditions slowed progress but did not mean we abandoned the initiative.":
      "Patisipasyon nan premye gwoup la ak kontribisyon aktif nan fen ane a dekri de sitiyasyon diferan. Premye gwoup la pa menm ak gwoup ki te aktif nan fen ane a. Ensekirite, vyolans ak deplasman an Ayiti te limite anpil aktivite nou te planifye ak kontak regilye nou ak kominote yo. Risk ki genyen lè moun ap deplase te limite vwayaj an sekirite, kowòdinasyon sou teren, kouvèti ajan yo ak kapasite nou pou rekrite epi sipòte kontribitè yo. Kondisyon sa yo te ralanti pwogrè nou, men yo pa t vle di nou te abandone inisyativ la.",
    "This community engagement should not be mistaken for nationwide coverage or an operationally scaled Agent Network. We intend to keep developing the network when safer conditions and practical resources allow.":
      "Angajman sa a pa vle di nou gen kouvèti nan tout peyi a oswa yon Rezo Ajan ki fonksyone sou gwo echèl. Nou gen entansyon kontinye devlope rezo a lè kondisyon yo pi an sekirite epi resous pratik yo pèmèt sa.",
    "Tree Nursery": "Pepinyè Pye Bwa",
    "Our nursery in Léogâne was already established and documented in June 2026. The photographs show seedlings and prepared planting areas. It provides an existing foundation for our reforestation pilot, which involves local communities and agricultural stakeholders.":
      "Nou te deja mete pepinyè nou an nan Leyogàn kanpe epi dokimante li nan mwa jen 2026. Foto yo montre jèn plant ak zòn ki te prepare pou plante. Pepinyè sa a se baz pwojè pilòt rebwazman nou an, kote kominote lokal yo ak moun k ap travay nan agrikilti patisipe.",
    "Palmiste-à-Vin Pilot Project": "Pwojè Pilòt Palmiste-à-Vin",
    "Our reforestation pilot is located in the Fifth Section of Palmiste-à-Vin, Léogâne, Haiti. Through this pilot, we are working toward environmental sustainability and local community development; we do not claim that the entire area has been restored.":
      "Pwojè pilòt rebwazman nou an nan Senkyèm Seksyon Kominal Palmiste-à-Vin, Leyogàn, Ayiti. Atravè pwojè sa a, n ap travay pou pwoteje anviwònman an epi soutni devlopman kominote lokal la. Nou pa deklare tout zòn nan deja retabli.",
    "Irrigation and Support for Local Farmers":
      "Irigasyon ak Sipò pou Kiltivatè Lokal",
    "We are seeking financial support to develop an irrigation project connected to our reforestation initiative. We intend for it to facilitate planting, help maintain planted areas, improve water access, and support local farmers in Palmiste-à-Vin, linking reforestation, agriculture, and community development. Irrigation infrastructure is not yet installed or operational.":
      "N ap chèche sipò finansye pou devlope yon pwojè irigasyon ki konekte ak inisyativ rebwazman nou an. Nou vle pwojè sa a fasilite plantasyon, ede kenbe zòn ki plante yo, amelyore aksè ak dlo, epi sipòte kiltivatè lokal yo nan Palmiste-à-Vin, pou konekte rebwazman, agrikilti ak devlopman kominotè. Enfrastrikti irigasyon an poko enstale ni fonksyone.",
    "2027 Planting Plans": "Plan Plantasyon pou 2027",
    "We plan a planting activity for April 12, 2027. Our objective throughout 2027 is to continue planting activities; these are plans, not completed achievements.":
      "Nou planifye yon aktivite plantasyon pou 12 avril 2027. Nou vle kontinye plante pandan tout ane 2027 la. Sa yo se plan pou lavni, se pa aktivite nou te deja reyalize.",
    "We will report environmental totals and outcomes when records are available to support them.":
      "N ap rapòte total ak rezilta anviwònmantal lè gen dosye ki ka sipòte yo.",
    "In our community reporting, we estimate that approximately 472 people received guidance or assistance related to Valora and MiniPay, digital wallets, peer-to-peer transfers, family remittances, digital payment access, and informal local cash-reception practices.":
      "Nan rapò kominotè nou an, nou estime anviwon 472 moun te resevwa konsèy oswa asistans sou Valora ak MiniPay, bous dijital, transfè moun-an-moun, transfè lajan pou fanmi, aksè peman dijital, ak pratik enfòmèl resepsyon lajan kach lokal.",
    "We use this approximate figure to describe educational support and practical guidance, not CeloHT dApp users, verified wallet holders, customers, or blockchain transactions.":
      "Chif apwoksimatif sa a montre konbyen moun nou te ede oswa konseye. Li pa reprezante itilizatè dApp CeloHT, moun ki gen bous verifye, kliyan oswa tranzaksyon blockchain.",
    "Informal cash reception involved participating community members and local conditions. We did not operate it as an official cash-out service, and we do not describe it as guaranteed or independently verified.":
      "Resepsyon lajan kach enfòmèl la te depann de manm kominote ki te patisipe yo ak kondisyon lokal yo. Nou pa t opere li kòm yon sèvis retrè ofisyèl, epi nou pa dekri li kòm yon sèvis garanti oswa verifye endepandamman.",
    "We moved our primary dApp development directly toward Celo Sepolia Testnet, the only network currently configured in the application. Our public dApp is https://app.celoht.com/; the configured network is Celo Sepolia Testnet, Chain ID 11142220. A reachable interface and network selection do not establish that every user workflow is operational.":
      "Nou te oryante devlopman dApp prensipal nou an dirèkteman sou Celo Sepolia Testnet, sèl rezo ki konfigire kounye a nan aplikasyon an. dApp piblik nou an se https://app.celoht.com/; rezo ki konfigire a se Celo Sepolia Testnet, Chain ID 11142220. Lefèt ke entèfas la aksesib epi rezo a chwazi pa pwouve tout fonksyon itilizatè yo operasyonèl.",
    "Our December 19, 2026 technical audit recorded 141 automated tests and 14 browser E2E tests passed, lint and TypeScript checks passed, a custom-domain build passed, an HTTP 200 response from the dApp endpoint, Celo Sepolia Chain ID verification, and deployed contract bytecode checks.":
      "Odit teknik nou te fè 19 desanm 2026 la te anrejistre 141 tès otomatik ak 14 tès E2E navigatè ki pase, kontwòl lint ak TypeScript ki pase, yon build domèn pèsonalize ki pase, yon repons HTTP 200 nan pwen aksè dApp la, verifikasyon Chain ID Celo Sepolia, ak kontwòl bytecode kontra ki deplwaye yo.",
    "Our separate December 20, 2026 Academy completion record recorded 148 automated tests passed, lint and TypeScript checks passed, a custom-domain build passed, and 93 static routes generated. The 141- and 148-test records are separate, not one combined suite.":
      "Dosye avansman Akademi nou an nan dat 20 desanm 2026 te anrejistre 148 tès otomatik ki reyisi, verifikasyon lint ak TypeScript ki reyisi, yon konstriksyon pou domèn pèsonalize ki reyisi, ak 93 paj estatik ki te pwodwi. Dosye 141 ak 148 tès yo separe; yo pa fòme yon sèl seri tès.",
    "These checks establish interface availability and selected build, test, network-read, or bytecode results only. They do not independently prove wallet signing, state-changing transactions, live database persistence, complete RLS verification, backend reliability, certificate issuance, or mainnet readiness. CeloHT has no verified Mainnet deployment; any future deployment depends on verified deployment metadata, security review, and required operational approvals.":
      "Kontwòl sa yo montre sèlman si entèfas la disponib ak kèk rezilta konstriksyon, tès, lekti rezo oswa verifikasyon bytecode. Yo pa pwouve itilizatè yo siyen tranzaksyon ak bous yo, tranzaksyon yo chanje done sou rezo a, done yo rete anrejistre, backend la fyab nèt oswa sistèm nan bay sètifika. Pa gen prèv ki verifye yon deplwaman CeloHT sou Mainnet. Nenpòt deplwaman alavni ap bezwen metadone deplwaman verifye, revizyon sekirite ak apwobasyon operasyonèl ki nesesè yo.",
    "A Backend/API HTTP 503 was recorded on December 19 because rateLimitStore was unavailable. Without current live-service or repository evidence, we do not claim that the issue remains unresolved or was fixed by December 28.":
      "Yo te anrejistre yon Backend/API HTTP 503 nan dat 19 desanm paske rateLimitStore pa t disponib. San prèv aktyèl ki soti nan sèvis la oswa depo a, nou pa deklare pwoblèm nan toujou pa rezoud oswa li te repare anvan 28 desanm.",
    "Our Academy interface offers five language options: Haitian Creole, English, Spanish, French, and Brazilian Portuguese. Interface language availability does not mean that course content has been professionally translated.":
      "Entèfas Akademi nou an ofri senk opsyon lang: kreyòl ayisyen, anglè, panyòl, franse ak pòtigè brezilyen. Lefèt ke lang sa yo parèt nan entèfas la pa vle di yo tradui kontni kou yo pwofesyonèlman.",
    "Our catalog contains 60 course entries across 12 educational categories. The audit recorded 3,640 lesson positions per language and 18,200 language-position entries across five languages; these are positions, not completed lessons.":
      "Katalòg nou an gen 60 kou nan 12 kategori edikatif. Odit la te konte 3,640 espas leson pou chak lang, sa vle di 18,200 espas lè nou konte senk lang yo. Sa yo se plas ki rezève nan katalòg la, se pa leson ki fini.",
    "The audit found 0 of 60 courses passing the complete content publication audit, 0 courses declaring complete professional translation, 0 courses declaring professional review, and 0 academically approved and published lesson pages. Generated or fallback content was present; all course records remain in_review and not_reviewed.":
      "Okenn nan 60 kou yo pa te pase tout etap odit ki nesesè pou pibliye kontni. Okenn kou pa te make kòm gen tradiksyon pwofesyonèl konplè oswa revizyon pwofesyonèl, epi pa t gen okenn paj leson ki te apwouve akademikman epi pibliye. Gen kèk kontni ki te pwodwi otomatikman oswa ki te sèvi kòm ranplasman. Tout dosye kou yo toujou make in_review ak not_reviewed.",
    "Technical development and academic/content readiness are separate dimensions. Draft lesson outlines and generated or fallback material are not completed academic content. Content validation, professional translation, and academic review remain ahead; we do not claim certificate issuance or an operational certificate system.":
      "Devlopman teknik ak preparasyon kontni pou etid se de bagay diferan. Plan leson an bouyon ak kontni ki pwodui otomatikman oswa ki sèvi kòm ranplasman pa kontni akademik ki fini. Nou poko valide kontni an nèt, ni fini tradiksyon pwofesyonèl ak revizyon akademik la. Nou pa deklare n ap bay sètifika oswa sistèm sètifika nou an deja fonksyone.",
    "View CeloHT Academy": "Vizite Akademi CeloHT",
    "Course catalog: 60 entries in 12 categories":
      "Katalòg kou: 60 kou nan 12 kategori",
    "We translate the course titles below for readers. The Academy's official source catalog remains in English; these translations do not mean the course content is complete, professionally reviewed, or academically approved.":
      "Nou tradui tit kou ki anba yo pou ede moun k ap li rapò a. Nan katalòg ofisyèl Akademi an, tit yo rete an anglè. Tradiksyon sa yo pa vle di kontni kou yo fini, yo pase nan revizyon pwofesyonèl oswa yo apwouve akademikman.",
    "Trading Academy": "Akademi Komès",
    "Cryptocurrency Academy": "Akademi Kriptomonnen",
    "Digital Finance and FinTech Academy": "Akademi Finans Dijital ak FinTech",
    "Virtual Cards and Digital Payments Academy":
      "Akademi Kat Vityèl ak Peman Dijital",
    "Financial Fraud and Ponzi Prevention Academy":
      "Akademi Fwod Finansye ak Prevansyon Ponzi",
    "Online Income and Digital Entrepreneurship Academy":
      "Akademi Revni sou Entènèt ak Antreprenarya Dijital",
    "Stock Market and Investment Academy":
      "Akademi Mache Aksyon ak Envestisman",
    "Crypto Security Academy": "Akademi Sekirite Kripto",
    "Financial Literacy Academy": "Akademi Alfabetizasyon Finansye",
    "DeFi and Blockchain Academy": "Akademi DeFi ak Blockchain",
    "Financial Regulation and Compliance Academy":
      "Akademi Règleman Finansye ak Konfòmite",
    "Advanced Financial Analysis Academy": "Akademi Analiz Finansye Avanse",
    "We faced difficult operating conditions and insecurity in Haiti, which constrained safe in-person support and participation. We also identified backend reliability and a reported unavailable rateLimitStore as items requiring evidence-based follow-up before broader testing.":
      "Nou te fè fas ak kondisyon operasyon ki difisil ak ensekirite an Ayiti, sa ki te limite sipò fas-a-fas ak patisipasyon ki fèt an sekirite. Nou te idantifye tou fyab backend ak yon rateLimitStore yo te rapòte kòm pa disponib kòm sijè ki bezwen swivi ki baze sou prèv anvan nou elaji tès yo.",
    "We learned to distinguish informal community support from formal financial or infrastructure operations, and not to treat testnet interface checks or automated tests as proof of database persistence, signing, transactions, or mainnet readiness.":
      "Nou te aprann fè diferans ant sipò kominotè enfòmèl ak operasyon finansye oswa enfrastrikti fòmèl, epi pa konsidere tès entèfas testnet oswa tès otomatik kòm prèv pèsistans baz done, siyati, tranzaksyon, oswa preparasyon mainnet.",
    "We report completed activities, existing resources, community engagement, technical testing, ongoing development, and future objectives separately. We identify the evidence and status behind our public claims.":
      "Nou rapòte aktivite ki fini, resous ki egziste, angajman kominotè, tès teknik, devlopman k ap kontinye ak objektif pou lavni separeman. Nou idantifye prèv ak estati ki dèyè deklarasyon piblik nou yo.",
    "We follow our published governance framework, which distinguishes proposals, public review, collective decisions, documented outcomes, and implementation. Johnny Dubic is recognized as our Founder; this recognition does not create ownership, voting rights, a Governance Council seat, veto power, or unilateral authority.":
      "Nou suiv kad gouvènans nou pibliye a, ki fè diferans ant pwopozisyon, revizyon piblik, desizyon kolektif, rezilta dokimante ak aplikasyon. Nou rekonèt Johnny Dubic kòm Fondatè nou; rekonesans sa a pa bay dwa pwopriyete, dwa vòt, yon plas nan Konsèy Gouvènans lan, dwa veto, oswa otorite inilateral.",
    "We do not treat this report alone as proof that a Governance Council has been formally constituted. Any governance authority must follow the published collective process.":
      "Nou pa konsidere rapò sa a poukont li kòm prèv yo te fòme yon Konsèy Gouvènans fòmèlman. Nenpòt otorite gouvènans dwe soti nan pwosesis kolektif nou pibliye a.",
    "We provide this report in English, French, Haitian Creole, Spanish, and Brazilian Portuguese. The course titles in our catalog remain in English pending professional translation review.":
      "Nou bay rapò sa a an angle, franse, kreyòl ayisyen, panyòl ak pòtigè brezilyen. Tit kou nan katalòg nou an rete an angle pandan n ap tann revizyon tradiksyon pwofesyonèl.",
    "We plan to improve dApp reliability, verify current backend status, advance Sepolia checks, improve Academy content quality, complete professional linguistic and academic review, and expand responsible community testing.":
      "Nou planifye amelyore fyab dApp la, verifye eta aktyèl backend la, avanse kontwòl Sepolia yo, amelyore kalite kontni Akademi an, fè revizyon lengwistik ak akademik pwofesyonèl, epi elaji tès kominotè yo yon fason responsab.",
    "We plan to continue developing the Agent Network when security conditions and practical resources allow, support the Palmiste-à-Vin reforestation pilot, seek financial support for irrigation and local farmers, and improve transparency and impact measurement.":
      "Nou planifye kontinye devlope Rezo Ajan an lè kondisyon sekirite ak resous pratik yo pèmèt sa, sipòte pwojè pilòt rebwazman Palmiste-à-Vin nan, chèche sipò finansye pou irigasyon ak kiltivatè lokal yo, epi amelyore transparans ak mezi enpak.",
    "These are our planned activities, not achievements completed in 2026.":
      "Sa yo se aktivite nou planifye, se pa reyalizasyon nou te fini an 2026.",
    "We identify FreClean as an independent Haiti-based cleaning services and household-care products business founded in Léogâne on April 16, 2025. Its activities include professional cleaning services, cleaning essentials, room fragrances, household-care products, and local entrepreneurship opportunities.":
      "Nou idantifye FreClean kòm yon biznis endepandan ki baze an Ayiti, ki bay sèvis netwayaj ak pwodui pou swen kay, epi ki te fonde nan Leyogàn nan dat 16 avril 2025. Aktivite li yo gen ladan sèvis netwayaj pwofesyonèl, pwodui netwayaj esansyèl, parfen pou chanm, pwodui pou kay, ak opòtinite antreprenarya lokal.",
    "We see a potential opportunity to connect open-source digital infrastructure with practical commercial activity, including digital payment access, technology integration, and entrepreneurship. FreClean maintains its own business identity, operations, and roadmap; it is not our subsidiary or department.":
      "Nou wè yon opòtinite potansyèl pou konekte enfrastrikti dijital sous louvri ak aktivite komèsyal pratik, tankou aksè peman dijital, entegrasyon teknoloji ak antreprenarya. FreClean kenbe pwòp idantite biznis li, operasyon li ak plan devlopman li; li pa yon filyal oswa depatman pa nou.",
    "We do not infer a partnership or funding from an opportunity. We identify a collaboration only when documented approval and public registry evidence support it.":
      "Nou pa dedwi yon patenarya oswa finansman nan yon opòtinite. Nou idantifye yon kolaborasyon sèlman lè gen apwobasyon dokimante ak prèv nan rejis piblik la.",
    "In 2026, we established foundations across education, community support, our existing nursery, and technical development. We enter 2027 with important work still ahead and a responsibility to report our progress transparently.":
      "An 2026, nou te etabli fondasyon nan edikasyon, sipò kominotè, pepinyè nou deja genyen an, ak devlopman teknik. Nou antre nan 2027 ak travay enpòtan ki rete pou fèt ak responsablite pou rapòte pwogrè nou yon fason transparan.",
    "In 2027, we aim to improve the quality and verifiability of our work while strengthening local trust and institutional relationships, without implying immediate scale or operational maturity.":
      "An 2027, nou vize amelyore kalite ak posiblite pou verifye travay nou pandan n ap ranfòse konfyans lokal ak relasyon enstitisyonèl, san nou pa fè konprann n ap grandi imedyatman oswa nou deja gen matirite operasyonèl.",
    "We use this register to identify public and repository evidence available as of December 28, 2026. We distinguish verifiable public sources, evidence in this repository or cited sources, and internal records that have not been independently published.":
      "Nou sèvi ak rejis sa a pou idantifye prèv piblik ak prèv nan depo a ki te disponib nan dat 28 desanm 2026. Nou fè diferans ant sous piblik ki ka verifye, prèv nan depo sa a oswa sous li site, ak dosye entèn ki poko pibliye endepandamman.",
    "If an item is absent from this register, we are not claiming it as independently verified; that absence does not prove that the activity or capability does not exist.":
      "Si yon bagay pa nan rejis sa a, nou pa deklare li verifye endepandamman; absans li pa pwouve aktivite oswa kapasite a pa egziste.",
    "Our December 20 technical record lists 148 automated tests passed and 93 static routes generated. This is separate from our December 19 dApp verification record.":
      "Dosye teknik nou nan dat 20 desanm lan montre 148 tès otomatik ki reyisi ak 93 paj estatik ki te pwodwi. Sa pa menm ak dosye verifikasyon dApp nou nan dat 19 desanm lan.",
    "FreClean is identified as Strategic Collaborator (Prospective) in the applicable partnership classification. No public Partnership Registry change is represented as evidence of an upgrade, and we report no executed agreement or committed funding.":
      "FreClean klase kòm yon kolaboratè estratejik potansyèl. Pa gen okenn chanjman nan Rejis Piblik Patenarya a ki montre estati a chanje, epi nou pa deklare okenn akò ki siyen oswa finansman ki angaje.",
    "Our existing Léogâne nursery and original photographs of nursery beds, seedlings, and prepared planting areas.":
      "Pepinyè nou deja genyen nan Leyogàn ak foto orijinal pepinyè a ki montre kabann plant, ti plant ak zòn ki prepare pou plantasyon.",
    "Our pilot is in the Fifth Section of Palmiste-à-Vin. We are seeking financial support for irrigation intended to facilitate planting, water access, and support for local farmers.":
      "Pwojè pilòt nou an nan Senkyèm Seksyon Palmiste-à-Vin. N ap chèche sipò finansye pou irigasyon ki gen objektif fasilite plantasyon, aksè ak dlo, ak sipò pou kiltivatè lokal yo.",
    "We plan a planting activity on April 12, 2027 and aim to continue planting throughout 2027; these plans are not completed 2026 activities.":
      "Nou planifye yon aktivite plantasyon nan dat 12 avril 2027 epi nou vize kontinye plante pandan tout ane 2027 la; plan sa yo pa aktivite ki te fini an 2026.",
    "Our source catalog contains 60 course entries across 12 categories. The audit recorded 3,640 lesson positions per language and 18,200 language-position entries across five languages; no course passed the complete content publication audit.":
      "Katalòg sous nou an gen 60 kou nan 12 kategori. Odit la te konte 3,640 espas leson pou chak lang ak 18,200 espas leson pou senk lang yo ansanm. Okenn kou pa pase tout etap odit ki nesesè pou pibliye kontni.",
    "All 60 catalog entries are in_review and not_reviewed. The audit recorded no complete professional translations, professional reviews, or academically approved and published lesson pages.":
      "Tout 60 antre katalòg yo nan estati in_review ak not_reviewed. Odit la pa anrejistre okenn tradiksyon pwofesyonèl konplè, revizyon pwofesyonèl, oswa paj leson apwouve akademikman epi pibliye.",
    "In 2026, we assembled a 60-entry Academy catalog, offered guidance on digital financial tools to an estimated 472 people, advanced our primary dApp toward Celo Sepolia, and built on a tree nursery documented in Léogâne on June 11. Insecurity in Haiti and unfinished content and backend work shaped what we could deliver. In 2027, we intend to strengthen the Academy, support safer community activity, and seek resources for irrigation and planting in Palmiste-à-Vin.":
      "An 2026, nou te rasanble yon katalòg Akademi ki gen 60 kou, nou te bay anviwon 472 moun konsèy sou zouti finansye dijital, nou te fè dApp prensipal nou an avanse nan direksyon Celo Sepolia, epi nou te pran pepinyè ki te dokimante nan Leyogàn 11 jen an kòm baz. Ensekirite ann Ayiti, kontni ki poko fini ak travay backend ki rete te limite sa nou te ka reyalize. An 2027, nou vle ranfòse Akademi an, soutni aktivite kominotè ki pi an sekirite, epi chèche resous pou irigasyon ak plantasyon nan Palmiste-à-Vin.",
    "We follow a No Token Policy and do not issue a CeloHT token. CELO is the Celo network's native asset, used for network gas and Celo governance. That role does not make CELO a CeloHT asset or change our policy.":
      "Nou suiv yon politik ki pa bay token, epi CeloHT pa emèt token pa li. CELO se byen natif rezo Celo a, yo itilize li pou frè gaz rezo a ak gouvènans Celo. Wòl sa a pa fè CELO tounen yon byen CeloHT epi li pa chanje politik nou.",
    "Education remained an entry point for our community work. We helped people build financial literacy, understand digital wallets and their security, and navigate transfers, family remittances, and digital payment tools.":
      "Edikasyon te rete yon pòt antre pou travay nou nan kominote a. Nou te ede moun devlope konesans finansye, konprann bous dijital ak sekirite yo, epi sèvi ak transfè, lajan fanmi voye ak zouti peman dijital.",
    "Our Academy catalog is a broader educational foundation, not a finished program. Its course content still needs substantive development, professional language review, and academic review.":
      "Katalòg Akademi nou an se yon baz edikatif ki pi laj, se pa yon pwogram ki fini. Kontni kou yo bezwen plis devlopman, revizyon lengwistik pwofesyonèl ak revizyon akademik.",
    "The initial cohort and year-end active count describe different stages. Insecurity, violence, and displacement made travel and field coordination difficult and disrupted sustained contact with communities. These conditions limited our ability to support agents, expand coverage, and carry out planned in-person work. The nine year-end contributors show the initiative continued, but the network remained small; we intend to develop it further when conditions and practical resources allow.":
      "Premye gwoup la ak kantite kontribitè aktif nan fen ane a reprezante de etap diferan. Ensekirite, vyolans ak deplasman te rann vwayaj ak kowòdinasyon sou teren difisil, epi yo te deranje kontak regilye ak kominote yo. Sitiyasyon sa a te limite kapasite nou pou soutni ajan yo, elaji kouvèti a ak fè aktivite fas-a-fas nou te planifye yo. Nèf kontribitè ki te aktif nan fen ane a montre inisyativ la te kontinye, men rezo a te rete piti. Nou vle devlope li plis lè kondisyon yo ak resous pratik yo pèmèt.",
    "By June 11, 2026, we had established the Léogâne tree nursery and documented seedlings and prepared planting areas. These four photographs show the existing resource that gives our reforestation pilot a practical starting point, with local communities and agricultural stakeholders involved.":
      "Nan dat 11 jen 2026, pepinyè Leyogàn nan te deja etabli, epi nou te dokimante plant yo ak zòn ki te prepare pou plante. Kat foto sa yo montre resous ki deja egziste a, ki bay pwojè pilòt rebwazman nou an yon pwen depa konkrè, avèk patisipasyon kominote lokal yo ak aktè agrikòl yo.",
    "Our pilot is in the Fifth Communal Section of Palmiste-à-Vin, Léogâne, Haiti. We see this as a locally rooted effort that connects environmental sustainability with community development.":
      "Pwojè pilòt nou an nan Senkyèm Seksyon Kominal Palmiste-à-Vin, Leyogàn, Ayiti. Nou konsidere li kòm yon travay ki chita nan kominote a, ki konekte dirabilite anviwònman ak devlopman kominotè.",
    "Irrigation is one of the practical needs ahead. We are seeking financial support for a project that would help us plant and care for planted areas, improve water access, and support farmers in Palmiste-à-Vin. Linking reforestation with agriculture is central to the pilot, but no irrigation infrastructure has been installed or brought into operation.":
      "Irigasyon se youn nan bezwen pratik ki devan nou. N ap chèche sipò finansye pou yon pwojè ki ta ede nou plante epi pran swen zòn plante yo, amelyore aksè ak dlo epi soutni kiltivatè nan Palmiste-à-Vin. Koneksyon ant rebwazman ak agrikilti enpòtan pou pwojè pilòt la, men poko gen enfrastrikti irigasyon ki enstale oswa ki fonksyone.",
    "We are planning a planting activity for April 12, 2027, and our objective is to continue planting throughout the year. These are plans for 2027, not work completed in 2026.":
      "Nou prevwa fè yon aktivite plantasyon nan dat 12 avril 2027, epi objektif nou se kontinye plante pandan tout ane a. Sa yo se plan pou 2027, se pa travay nou te fini an 2026.",
    "Our internal community reporting estimates that about 472 people received guidance or assistance with Valora and MiniPay, digital wallet use and security, peer-to-peer transfers, family remittances, and access to digital payments. This estimate describes community assistance, not unique dApp users, verified wallets, customers, or transactions.":
      "Dapre rapò entèn nou sou kominote a, anviwon 472 moun te resevwa konsèy oswa asistans sou Valora ak MiniPay, itilizasyon ak sekirite bous dijital, transfè ant moun, lajan fanmi voye ak aksè ak peman dijital. Estimasyon sa a dekri asistans nan kominote a, li pa vle di itilizatè inik dApp, bous verifye, kliyan oswa tranzaksyon.",
    "Some cash-reception arrangements depended on participating community members and local circumstances. CeloHT did not operate an official or guaranteed cash-out service.":
      "Gen kèk fason moun te resevwa lajan kach ki te depann de manm kominote ki te patisipe yo ak kondisyon lokal yo. CeloHT pa t opere okenn sèvis ofisyèl oswa garanti pou pran lajan kach.",
    "We directed the primary dApp toward Celo Sepolia Testnet, the only network configured in the application. On December 19, read-only checks returned Chain ID 11142220 and found bytecode for five configured contracts, while the public endpoint returned HTTP 200. These results confirm network selection, endpoint availability, and contract code, not wallet signing or transaction execution.":
      "Nou te oryante dApp prensipal la sou Celo Sepolia Testnet, sèl rezo ki konfigire nan aplikasyon an. Nan dat 19 desanm, verifikasyon lekti sèlman yo te retounen Chain ID 11142220 epi jwenn bytecode pou senk kontra ki konfigire yo; pwen aksè piblik la te reponn HTTP 200. Rezilta sa yo konfime seleksyon rezo a, disponiblite pwen aksè a ak kòd kontra yo, men yo pa konfime siyati bous oswa egzekisyon tranzaksyon.",
    "The December 19 source validation passed 141 automated tests and 14 browser E2E tests, alongside lint, TypeScript, and custom-domain build checks. The separate December 20 Academy run passed 148 automated tests and 14 E2E tests and generated 93 static routes. These are results from two distinct runs, not a combined count.":
      "Validasyon kòd sous 19 desanm nan te reyisi 141 tès otomatik ak 14 tès E2E nan navigatè, ansanm ak verifikasyon lint, TypeScript ak konstriksyon pou domèn pèsonalize. Tès Akademi 20 desanm nan te reyisi 148 tès otomatik ak 14 tès E2E epi li te pwodui 93 paj estatik. Se rezilta de tès apa, se pa yon sèl total konbine.",
    "The backend health check returned HTTP 503 on December 19 because rateLimitStore was unavailable, blocking verification of backend-dependent flows. We have no verified mainnet deployment. Wallet signing, state-changing transactions, certificate issuance, and persistent student records were not independently verified in these audits.":
      "Tès sante backend lan te retounen HTTP 503 nan dat 19 desanm paske rateLimitStore pa t disponib; sa te anpeche verifikasyon fonksyon ki depann de backend lan. Nou pa gen okenn deplwaman mainnet ki verifye. Odit sa yo pa t verifye endepandamman siyati bous, tranzaksyon ki chanje eta, emisyon sètifika oswa dosye etidyan ki konsève.",
    "Our catalog lists 60 courses across 12 categories, from financial literacy and digital payments to trading, blockchain, security, and entrepreneurship. The linked Academy provides the official course titles and descriptions.":
      "Katalòg nou an gen 60 kou nan 12 kategori, soti nan konesans finansye ak peman dijital rive nan komès, blockchain, sekirite ak antreprenarya. Paj Akademi an prezante tit ak deskripsyon ofisyèl kou yo.",
    "The December 20 audit recorded 3,640 lesson positions in each of five interface languages, Haitian Creole, English, Spanish, French, and Brazilian Portuguese, or 18,200 language-specific positions. These are catalog positions, not completed lessons. No course passed the complete content publication audit; no course declared complete professional translation or professional review; and no lesson page was academically approved and published. Generated or fallback content was also present.":
      "Odit 20 desanm nan te konte 3,640 espas leson pou chak nan senk lang koòdone yo: kreyòl ayisyen, anglè, panyòl, franse ak pòtigè brezilyen. Sa bay 18,200 espas leson pou senk lang yo ansanm. Sa yo se plas nan katalòg la, se pa leson ki fini. Okenn kou pa t pase tout etap odit ki nesesè pou pibliye kontni. Okenn kou pa t make kòm gen tradiksyon pwofesyonèl konplè oswa revizyon pwofesyonèl, epi okenn paj leson pa t apwouve akademikman epi pibliye. Gen kèk kontni ki te pwodwi otomatikman oswa ki te sèvi kòm ranplasman.",
    "Our educational vision is a structured pathway through beginner, intermediate, advanced, and professional levels, supported by practical lessons, exercises, and assessments. We intend certificate eligibility to follow completion of all required levels. This is not yet a live credential: the catalog marks courses in_review and not_reviewed, marks certificates ineligible, and the audit did not verify end-to-end eligibility or issuance. Human content review and professional translation remain essential work.":
      "Vizyon edikatif nou se yon chemen estriktire atravè nivo debutan, entèmedyè, avanse ak pwofesyonèl, avèk leson pratik, egzèsis ak evalyasyon. Nou prevwa elijiblite pou sètifika apre moun fin konplete tout nivo ki obligatwa yo. Sètifika sa a poko fonksyone: katalòg la make kou yo in_review ak not_reviewed, li make sètifika yo kòm pa elijib, epi odit la pa t verifye elijiblite depi nan kòmansman rive nan fen ni emisyon sètifika. Revizyon kontni pa moun ak tradiksyon pwofesyonèl rete travay esansyèl.",
    "Insecurity, violence, and displacement in Haiti affected our ability to work consistently on the ground. We also learned that an accessible interface and passing automated checks cannot replace safe field operations, reliable backend services, or human review of educational content.":
      "Ensekirite, vyolans ak deplasman ann Ayiti te afekte kapasite nou pou travay regilyèman sou teren. Nou te aprann tou yon koòdone aksesib ak tès otomatik ki pase pa ka ranplase operasyon teren ki an sekirite, sèvis backend ki fyab oswa revizyon kontni edikatif pa moun.",
    "We distinguish what exists, what we tested, what remains in development, and what we plan to do. Our claims draw on public sources and identified internal records.":
      "Nou fè diferans ant sa ki egziste, sa nou te teste, sa ki toujou ap devlope ak sa nou prevwa fè. Afimasyon nou yo chita sou sous piblik ak dosye entèn nou idantifye.",
    "Our governance framework separates proposals from collective decisions. Johnny Dubic is recognized as Founder, a historical and institutional role that does not confer ownership or unilateral authority. We do not present a Governance Council as formally constituted without a public record confirming it.":
      "Kad gouvènans nou an fè diferans ant pwopozisyon ak desizyon kolektif. Nou rekonèt Johnny Dubic kòm Fondatè, yon wòl istorik ak enstitisyonèl ki pa bay dwa pwopriyetè oswa otorite pou deside poukont li. Nou pa prezante yon Konsèy Gouvènans kòm fòme ofisyèlman san yon dokiman piblik ki konfime sa.",
    "We publish this report in English, French, Haitian Creole, Spanish, and Brazilian Portuguese. We translate Academy course titles here for readers; the official source catalog remains in English.":
      "Nou pibliye rapò sa a an anglè, franse, kreyòl ayisyen, panyòl ak pòtigè brezilyen. Nou tradui tit kou Akademi an nan rapò sa a pou ede moun k ap li l; nan katalòg ofisyèl la, tit yo rete an anglè.",
    "In 2027, we intend to improve dApp reliability, verify backend status, and advance Celo Sepolia checks. For the Academy, we plan to strengthen content and complete professional language and academic review before treating lessons as ready.":
      "An 2027, nou vle amelyore fyabilite dApp la, verifye eta backend lan epi kontinye verifikasyon Celo Sepolia. Pou Akademi an, nou planifye ranfòse kontni an epi fini revizyon lengwistik pwofesyonèl ak revizyon akademik anvan nou konsidere leson yo pare.",
    "We also plan to support safer Agent Network activity, seek irrigation funding for the Palmiste-à-Vin pilot, and continue planting activity, beginning with the planned April 12 milestone. These priorities depend on security conditions and practical resources.":
      "Nou planifye tou soutni aktivite Rezo Ajan ki pi an sekirite, chèche finansman pou irigasyon nan pwojè pilòt Palmiste-à-Vin nan, epi kontinye plante, kòmanse ak etap ki planifye pou 12 avril la. Priyorite sa yo depann de kondisyon sekirite ak resous pratik.",
    "FreClean is the only organization identified in this report as a Strategic Collaborator (Prospective). We see potential for practical work around digital access, technology, entrepreneurship, and community initiatives, while respecting FreClean's independent identity, operations, and roadmap. It is not part of CeloHT.":
      "FreClean se sèl òganizasyon rapò sa a idantifye kòm Kolaboratè Estratejik (Potansyèl). Nou wè posiblite pou travay pratik sou aksè dijital, teknoloji, antreprenarya ak inisyativ kominotè, pandan n ap respekte idantite, operasyon ak plan endepandan FreClean. Li pa fè pati CeloHT.",
    "The prospective classification does not mean an agreement has been signed. We have no executed agreement or committed funding to report.":
      "Estati potansyèl la pa vle di gen yon akò ki siyen. Nou pa gen akò ki egzekite oswa finansman ki angaje pou rapòte.",
    "In 2026, we built foundations: a 60-course catalog, a small but continuing Agent Network, a dApp directed toward testnet, and a Léogâne nursery that gives our reforestation pilot a starting point. Insecurity, unfinished Academy review, and backend constraints limited what we could put into operation.":
      "An 2026, nou te poze fondasyon: yon katalòg 60 kou, yon Rezo Ajan ki piti men ki kontinye, yon dApp ki vize testnet, ak yon pepinyè nan Leyogàn ki bay pwojè pilòt rebwazman nou an yon pwen depa. Ensekirite, revizyon Akademi ki poko fini ak limit backend te anpeche nou mete plis bagay an operasyon.",
    "Our next steps are to improve the quality and reliability of our work, continue community activity when it is safe, and seek the resources needed for irrigation and planting. We will report progress against evidence, not anticipated outcomes.":
      "Pwochen etap nou yo se amelyore kalite ak fyabilite travay nou, kontinye aktivite kominotè lè li an sekirite, epi chèche resous ki nesesè pou irigasyon ak plantasyon. N ap rapòte pwogrè ki gen prèv, se pa rezilta nou espere sèlman.",
    "The entries below connect key statements to public documentation, repository records, completed workflow runs, or internal records. Each entry identifies its source, date when available, and evidence status as of December 28, 2026.":
      "Antre ki anba yo konekte afimasyon enpòtan ak dokiman piblik, dosye depo, tès workflow ki fini oswa dosye entèn. Chak antre idantifye sous li, dat li lè sa disponib, ak estati prèv li nan dat 28 desanm 2026.",
    "The nursery was documented on June 11, 2026. The four original photographs show seedlings and prepared planting areas and appear directly below the Tree Nursery subsection.":
      "Yo te dokimante pepinyè a nan dat 11 jen 2026. Kat foto orijinal yo montre plant ak zòn ki te prepare pou plante, epi yo parèt tousuit anba sou-seksyon pepinyè a.",
    "Our pilot is in the Fifth Communal Section of Palmiste-à-Vin. We are seeking financial support for irrigation intended to facilitate planting, water access, and support for local farmers.":
      "Pwojè pilòt nou an nan Senkyèm Seksyon Kominal Palmiste-à-Vin. N ap chèche sipò finansye pou irigasyon ki gen pou objektif fasilite plantasyon, aksè ak dlo ak sipò pou kiltivatè lokal yo.",
    "01. Celo-HaiTi identity and No Token Policy":
      "01. Idantite Celo-HaiTi ak politik san token",
    "02. Governance and Founder role": "02. Gouvènans ak wòl Fondatè a",
    "03. Official Celo-HaiTi repositories": "03. Depo ofisyèl Celo-HaiTi yo",
    "04. dApp source and website records": "04. Sous dApp ak dosye sit entènèt",
    "05. December 19 technical validation": "05. Validasyon teknik 19 desanm",
    "06. December 20 Academy build and test run":
      "06. Build ak tès Akademi 20 desanm",
    "07. Celo Sepolia network configuration":
      "07. Konfigirasyon rezo Celo Sepolia",
    "08. December 19 read-only network checks":
      "08. Verifikasyon rezo lekti sèlman 19 desanm",
    "09. Community assistance estimate": "09. Estimasyon asistans kominote",
    "10. Agent Network cohort and year-end activity":
      "10. Premye gwoup Rezo Ajan ak aktivite fen ane",
    "11. Léogâne nursery and original photographs":
      "11. Pepinyè Leyogàn ak foto orijinal yo",
    "12. Palmiste-à-Vin pilot and irrigation needs":
      "12. Pwojè pilòt Palmiste-à-Vin ak bezwen irigasyon",
    "13. Planned April 2027 planting activity":
      "13. Aktivite plantasyon ki planifye pou avril 2027",
    "14. Academy catalog and lesson-position counts":
      "14. Katalòg Akademi ak kantite pozisyon leson",
    "15. Academy academic and translation review":
      "15. Revizyon akademik ak tradiksyon Akademi",
    "16. FreClean prospective collaboration status":
      "16. Estati kolaborasyon potansyèl FreClean",
    "17. FreClean business profile and founding date":
      "17. Pwofil biznis FreClean ak dat fondasyon li",
    "18. CeloHT future priorities": "18. Priyorite CeloHT pou lavni",
    "December 19 automated workflow run": "Tès workflow otomatik 19 desanm",
    "December 19 source commit": "Commit kòd sous 19 desanm",
    "December 19 platform audit": "Odit platfòm 19 desanm",
    "December 20 automated workflow run": "Tès workflow otomatik 20 desanm",
    "December 20 source commit": "Commit kòd sous 20 desanm",
    "Academy completion report": "Rapò sou fini travay Akademi",
    "dApp source repository": "Depo kòd sous dApp",
    "Audit source commit": "Commit kòd sous odit la",
    "Automated workflow run": "Tès workflow otomatik",
    "Commit adding the four original photographs":
      "Commit ki ajoute kat foto orijinal yo",
    "CeloHT reforestation documentation": "Dokimantasyon rebwazman CeloHT",
    "CeloHT 2027 roadmap": "Plan CeloHT pou 2027",
    "December 20 Academy completion report": "Rapò Akademi 20 desanm",
    "December 20 Academy audit": "Odit Akademi 20 desanm",
    "Academy audit source commit": "Commit kòd sous odit Akademi an",
    "Academy automated workflow run": "Tès workflow otomatik Akademi an",
    "Internal community reporting through December 28, 2026":
      "Rapò entèn sou kominote jiska 28 desanm 2026",
    "Year-end 2026 internal participation record":
      "Dosye entèn patisipasyon fen ane 2026",
    "June 11, 2026": "11 jen 2026",
    "Planned for April 12, 2027": "Planifye pou 12 avril 2027",
    "End of 2026": "Fen ane 2026",
    "The official Celo-HaiTi GitHub organization links the website and dApp repositories; the dApp repository is the source for application and wallet functionality.":
      "Òganizasyon ofisyèl Celo-HaiTi sou GitHub montre depo sit entènèt la ak dApp la; depo dApp la se sous pou fonksyon aplikasyon ak bous yo.",
    "Repository available as of December 28, 2026":
      "Depo a te disponib nan dat 28 desanm 2026",
    "December 19, 2026": "19 desanm 2026",
    "December 20, 2026": "20 desanm 2026",
    "December 20 Academy run: 148 automated tests and 14 E2E tests passed; lint and TypeScript passed; custom-domain build passed; 93 static routes generated.":
      "Tès Akademi 20 desanm nan: 148 tès otomatik ak 14 tès E2E reyisi; verifikasyon lint ak TypeScript yo reyisi; konstriksyon pou domèn pèsonalize a reyisi; 93 paj estatik te pwodwi.",
    "Our internal project records place the pilot in Palmiste-à-Vin and identify irrigation as a need. Public pillar documentation describes the reforestation program as being in the design and pilot phase.":
      "Dosye entèn pwojè nou an mete pwojè pilòt la nan Palmiste-à-Vin epi idantifye irigasyon kòm yon bezwen. Dokimantasyon piblik la dekri pwogram rebwazman an kòm yon pwogram ki nan faz konsepsyon ak faz pilòt.",
    "FreClean's official website describes its cleaning and household-care business and its roots in Léogâne. The April 16, 2025 founding date comes from CeloHT's internal record.":
      "Sit ofisyèl FreClean an prezante sèvis netwayaj li ak pwodui pou kay, epi li montre rasin biznis la nan Leyogàn. Dat fondasyon 16 avril 2025 la soti nan dosye entèn CeloHT.",
    "April 16, 2025": "16 avril 2025",
    "CeloHT website repository": "Depo sit entènèt CeloHT",
    "Official No Token Policy": "Politik ofisyèl san token",
    "2026 Report": "Rapò 2026",
    "A dated account of documented community activity, technical testing, Academy development, and the work remaining before CeloHT can describe itself as operational at larger scale.":
      "Yon kont ki gen dat sou angajman kominotè, tès teknik, devlopman Academy ak travay ki rete.",
    "Report contents": "Kontni rapò a",
    Contents: "Kontni",
    Date: "Dat",
    "Evidence status": "Estati prèv",
    "Continue with the 2027 roadmap": "Kontinye ak plan devlopman 2027 la",
    "See completed work, ongoing development, objectives, and conditional plans.":
      "Wè travay ki fini, devlopman k ap kontinye, objektif ak plan kondisyonèl.",
    "View roadmap": "Gade plan devlopman an",
    "Review transparency": "Revize transparans",
    "View source": "Gade sous la",
    "Verified public evidence": "Prèv piblik verifye",
    "Verified repository evidence": "Prèv ki verifye nan depo a",
    "Self-reported / internal record": "Rapò entèn / dosye entèn",
    "1. Official organizational documentation":
      "1. Dokimantasyon òganizasyonèl ofisyèl",
    "2. GitHub repositories and source-code records":
      "2. Depo GitHub ak dosye kòd sous",
    "3. Technical test and build results": "3. Rezilta tès teknik ak build",
    "4. dApp and blockchain verification": "4. Verifikasyon dApp ak blockchain",
    "5. Community engagement documentation":
      "5. Dokimantasyon angajman kominote",
    "6. Agent Network records": "6. Dosye Rezo Ajan",
    "7. Reforestation documentation": "7. Dokimantasyon rebwazman",
    "8. Academy content and academic-review status":
      "8. Kontni Akademi ak sitiyasyon revizyon akademik",
    "9. Partnership documentation": "9. Dokimantasyon patenarya",
    "10. Planned activities and future milestones":
      "10. Aktivite planifye ak etap pwochen",
    "Executive Summary": "Rezime Egzekitif",
    "About CeloHT": "Sou CeloHT",
    "Mission and Strategic Priorities": "Misyon ak Priyorite Estratejik",
    Education: "Edikasyon",
    "Agent Network": "Rezo Ajan",
    Reforestation: "Rebwazman",
    "Community Engagement and Digital Financial Access":
      "Angajman Kominotè ak Aksè Finansye Dijital",
    "dApp Development and Technical Progress":
      "Devlopman dApp ak Pwogrè Teknik",
    "CeloHT Academy": "Akademi CeloHT",
    "Challenges and Lessons Learned": "Defi ak Leson Yo Aprann",
    "Transparency and Accountability": "Transparans ak Responsablite",
    "2027 Strategic Priorities": "Priyorite Estratejik 2027",
    "Partnerships and Opportunities": "Patènarya ak Opòtinite",
    Conclusion: "Konklizyon",
    "Evidence and Verification Register": "Rejis Prèv ak Verifikasyon",
    "Reporting cutoff: December 28, 2026. This report separates completed and documented activities from ongoing development, technical testing, proposals, and future plans.":
      "Dat limit rapò a: 28 desanm 2026. Rapò sa a separe aktivite ki fini epi ki dokimante yo ak devlopman k ap kontinye, tès teknik yo, pwopozisyon yo ak plan pwochen yo.",
    "CeloHT documented community guidance and Agent Network participation, maintained its Léogâne reforestation foundation, developed CeloHT Academy, and advanced dApp work toward Celo Sepolia Testnet. These activities do not establish fully established operations, a mainnet product, or independently measured impact.":
      "CeloHT te dokimante konsèy kominotè ak patisipasyon nan Rezo Ajan an, kenbe fondasyon rebwazman Leyogàn nan, devlope Akademi CeloHT, epi avanse travay dApp la nan direksyon Celo Sepolia Testnet. Aktivite sa yo pa pwouve operasyon konplètman etabli, yon pwodwi mainnet, oswa yon enpak ki mezire endepandamman.",
    "The pillars of Education, Agent Network, and Reforestation continue to guide the work. Quantitative claims are limited to figures with a documented source or identified internal record.":
      "Twa poto mitan yo, Edikasyon, Rezo Ajan ak Rebwazman, kontinye gide travay nou. Nou bay chif sèlman lè gen yon sous dokimante oswa yon dosye entèn ki idantifye yo.",
    "Celo-HaiTi is the official organization name and CeloHT is the project name. CeloHT is an open-source, Haiti-rooted initiative within the Celo ecosystem.":
      "Celo-HaiTi se non òganizasyon ofisyèl la epi CeloHT se non pwojè a. CeloHT se yon inisyativ sous louvri ki anrasinen an Ayiti, nan ekosistèm Celo.",
    "Its focus includes blockchain education and digital literacy, financial inclusion and digital payment access, Community and Agent Network development, entrepreneurship and practical technology adoption, and environmental sustainability and reforestation.":
      "Travay la konsantre sou edikasyon blockchain ak alfabetizasyon dijital, enklizyon finansye ak aksè peman dijital, devlopman kominote ak Rezo Ajan, antreprenarya ak itilizasyon teknoloji pratik, ansanm ak dirabilite anviwònman ak rebwazman.",
    "CeloHT is not an investment platform, token project, or speculative financial product. It follows the official No Token Policy.":
      "CeloHT pa yon platfòm envestisman, yon pwojè token oswa yon pwodui finansye espekilatif. Nou suiv Politik ofisyèl San Token an.",
    "Official links: Website https://celoht.com/; dApp https://app.celoht.com/; GitHub https://github.com/Celo-HaiTi; Medium https://medium.com/@celoht3/; Contact hello@celoht.com.":
      "Lyen ofisyèl: Sitwèb https://celoht.com/ ; dApp https://app.celoht.com/ ; GitHub https://github.com/Celo-HaiTi ; Medium https://medium.com/@celoht3/ ; Kontak hello@celoht.com.",
    "CeloHT prioritizes practical, community-centered access to financial knowledge and digital tools while preserving clear boundaries between education, participation, testing, and verified impact.":
      "CeloHT bay priyorite aksè pratik ak santre sou kominote a nan konesans finansye ak zouti dijital, pandan l kenbe yon limit klè ant edikasyon, patisipasyon, tès ak enpak verifye.",
    "Strategic priorities include responsible community education and digital-literacy support, development of a voluntary community support network, a credible Léogâne reforestation pilot, transparent technical testing, and evidence-based reporting.":
      "Priyorite estratejik yo gen ladan edikasyon kominote responsab, sipò alfabetizasyon dijital, devlopman yon rezo sipò kominotè volontè, yon pwojè pilòt rebwazman serye nan Leyogàn, tès teknik transparan, ak rapò ki baze sou prèv.",
    "Education remained the entry point to CeloHT’s community work. Guidance covered financial literacy, digital-wallet understanding, wallet security, peer-to-peer transfers, family remittance practices, and responsible use of digital payment tools.":
      "Edikasyon te rete yon premye etap nan travay nou ak kominote a. Nou te bay konsèy sou konesans finansye, itilizasyon ak sekirite bous dijital, transfè moun bay moun, transfè lajan pou fanmi ak itilizasyon responsab zouti peman dijital.",
    "The education program is community-oriented and distinct from academic accreditation. Course structures and learning materials may continue to improve through professional linguistic and academic review.":
      "Pwogram edikasyon an oryante pou kominote a epi li diferan ak akreditasyon akademik. Estrikti kou yo ak materyèl aprantisaj yo ka kontinye amelyore atravè revizyon lengwistik ak akademik pwofesyonèl.",
    "The initial Agent Network cohort included 38 participants: 23 in Haiti and 15 in the diaspora. Year-end internal participation tracking identified 9 active contributors: 1 in Haiti, 1 in Brazil, 3 in Chile, and 4 in the United States.":
      "Premye gwoup Rezo Ajan an te gen 38 patisipan: 23 an Ayiti ak 15 nan dyaspora. Swivi entèn nan fen ane a te idantifye 9 kontribitè aktif: 1 an Ayiti, 1 nan Brezil, 3 nan Chili ak 4 nan Etazini.",
    "Initial participation and year-end active contribution are separate measures. Participation was voluntary and unpaid. Insecurity, violence, displacement, and difficult operating conditions in Haiti affected participation.":
      "Patisipasyon inisyal ak kontribisyon aktif nan fen ane a se de mezi diferan. Patisipasyon an te volontè epi san peman. Ensekirite, vyolans, deplasman ak kondisyon operasyon ki difisil an Ayiti te afekte patisipasyon an.",
    "This community engagement should not be described as a fully operational or commercially mature Agent Network. Development and responsible expansion remain ongoing.":
      "Pa dwe dekri angajman kominote sa a kòm yon Rezo Ajan ki konplètman operasyonèl oswa ki gen maturite komèsyal. Devlopman ak ekspansyon responsab toujou ap kontinye.",
    "The nursery already exists and is a foundation for the pilot. The report does not estimate trees planted, seedlings, species, hectares restored, survival rates, or environmental impact because those records were not provided.":
      "Pepinyè a se yon fondasyon ak yon resous ki deja egziste pou pilòt la, pa sèlman yon plan pou lavni. Rapò a pa estime pyebwa plante, plant, espès, èkta ki retabli, to siviv oswa enpak anviwonmantal paske dosye sa yo pa te bay.",
    "Irrigation and water access remain practical constraints. A planting activity is planned for April 12, 2027; it is a future planned activity and was not completed in 2026.":
      "Irigasyon ak aksè dlo rete kontrent pratik. Yo planifye yon aktivite plantasyon pou 12 avril 2027; se yon aktivite pou lavni epi li pa t fini an 2026.",
    "Approximately 472 people received guidance or assistance related to Valora and MiniPay, digital wallets, peer-to-peer transfers, family remittances, digital payment access, and informal local cash-reception practices.":
      "Anviwon 472 moun te resevwa konsèy oswa asistans sou Valora ak MiniPay, bous dijital, transfè moun-an-moun, transfè fanmi, aksè peman dijital, ak pratik enfòmèl resepsyon lajan kach lokal.",
    "This approximate figure represents educational support and practical guidance. It does not represent CeloHT dApp users, verified wallet holders, customers, or blockchain transactions.":
      "Chif apwoksimat sa a reprezante sipò edikatif ak konsèy pratik. Li pa reprezante itilizatè dApp CeloHT, moun ki gen bous verifye, kliyan, oswa tranzaksyon blockchain.",
    "Informal cash reception was an arrangement involving participating community members and local conditions. It was not an official cash-out service operated by CeloHT, Valora, or MiniPay. It should not be described as guaranteed, institutionally operated, or independently verified.":
      "Resepsyon lajan kach enfòmèl la te depann de manm kominote ki te patisipe yo ak kondisyon lokal yo. CeloHT, Valora ak MiniPay pa t opere yon sèvis ofisyèl pou resevwa lajan kach. Nou pa prezante aranjman sa a kòm yon sèvis garanti oswa kòm yon bagay ki te verifye endepandamman.",
    "The official dApp is https://app.celoht.com/. The target network is Celo Sepolia Testnet, Chain ID 11142220.":
      "dApp ofisyèl la se https://app.celoht.com/. Rezo sib la se Celo Sepolia Testnet, Chain ID 11142220.",
    "CeloHT Academy supports five language options: Haitian Creole, English, Spanish, French, and Brazilian Portuguese. Language-selector availability does not establish professional translation or academic approval.":
      "Akademi CeloHT sipòte senk opsyon lang: kreyòl ayisyen, anglè, panyòl, franse ak pòtigè brezilyen. Lefèt ke lang sa yo parèt nan meni an pa pwouve yo fin revize tradiksyon yo pwofesyonèlman oswa apwouve kontni an akademikman.",
    "Difficult operating conditions, insecurity, and displacement affected community participation. Backend reliability and the reported unavailable rateLimitStore require evidence-based follow-up before broader testing.":
      "Kondisyon operasyon ki difisil, ensekirite ak deplasman te afekte patisipasyon kominote a. Fyab backend la ak rateLimitStore yo te rapòte kòm pa disponib mande yon swivi ki baze sou prèv anvan pi gwo tès.",
    "The report body is available in English, French, Haitian Creole, Spanish, and Brazilian Portuguese. Technical terms and official names are preserved consistently across the supported languages.":
      "Tèks rapò a disponib an anglè, franse, kreyòl ayisyen, panyòl ak pòtigè brezilyen. Nou konsève tèm teknik yo ak non ofisyèl yo menm jan nan tout lang yo.",
    "Canonical identity, mission, pillars, No Token Policy, founder role, governance hierarchy, and the distinction between planned and operational status.":
      "Idantite ofisyèl, misyon, poto mitan yo, politik san token, wòl Fondatè, estrikti gouvènans ak distenksyon ant plan ak aktivite ki deja an fonksyon.",
    "Published governance model: collective decision-making, proposal and decision distinction, and Founder status without unilateral authority.":
      "Modèl gouvènans piblik: desizyon kolektif, distenksyon ant pwopozisyon ak desizyon, ak estati Fondatè san otorite inilateral.",
    "Official Celo-HaiTi organization, flagship repository, website repository, dApp repository, and smart-contract repository references.":
      "Referans òganizasyon ofisyèl Celo-HaiTi, depo prensipal, depo sitwèb, depo dApp ak depo kontra entèlijan.",
    "The website source proves static-export implementation and public documentation, while the external dApp repository is the evidence source for dApp and wallet functionality.":
      "Kòd sitwèb la pwouve aplikasyon ekspòtasyon estatik ak dokimantasyon piblik, pandan depo dApp ekstèn lan se sous prèv pou fonksyon dApp ak bous dijital.",
    "December 19 record: 141 automated tests and 14 browser E2E tests passed; lint and TypeScript passed; custom-domain build passed.":
      "Dosye 19 desanm: 141 tès otomatik ak 14 tès E2E navigatè te pase; lint ak TypeScript te pase; build domèn pèsonalize a te pase.",
    "December 20 Academy completion record: 148 automated tests passed; lint and TypeScript passed; custom-domain build passed; 93 static routes generated.":
      "Dosye avansman Akademi 20 desanm: 148 tès otomatik te reyisi; verifikasyon lint ak TypeScript yo te reyisi; konstriksyon pou domèn pèsonalize a te reyisi; 93 paj estatik te pwodwi.",
    "Public dApp interface endpoint and Celo Sepolia Testnet configuration; Chain ID 11142220.":
      "Pwen aksè entèfas dApp piblik ak konfigirasyon Celo Sepolia Testnet; Chain ID 11142220.",
    "December 19 read-only network and contract bytecode checks. These do not establish wallet signing or state-changing transactions.":
      "Kontwòl lekti rezo ak bytecode kontra yo sou 19 desanm. Yo pa pwouve siyati bous oswa tranzaksyon ki chanje eta.",
    "The 472 guidance/accompaniment figure is a community reporting estimate. It excludes dApp users, verified wallet holders, customers, and transactions.":
      "Chif 472 konsèy/asistans la se yon estimasyon rapò kominote. Li pa gen ladan itilizatè dApp, detantè bous verifye, kliyan oswa tranzaksyon.",
    "Initial cohort: 38 participants (23 Haiti, 15 diaspora). Year-end active contributors: 9 (1 Haiti, 1 Brazil, 3 Chile, 4 United States). Participation was voluntary and unpaid.":
      "Gwoup inisyal: 38 patisipan (23 Ayiti, 15 dyaspora). Kontribitè aktif nan fen ane: 9 (1 Ayiti, 1 Brezil, 3 Chili, 4 Etazini). Patisipasyon te volontè epi san peman.",
    "April 12, 2027 planting activity is a future planned milestone, not a completed 2026 activity.":
      "Aktivite plantasyon 12 avril 2027 la se yon etap pwochen planifye, pa yon aktivite ki te fini an 2026.",
    "December 20 audit: 60 courses, 12 categories, 3,640 lesson positions per language, and 18,200 language-position entries. None of the 60 courses passed the complete publication audit.":
      "Odit 20 desanm: 60 kou, 12 kategori, 3,640 espas leson pou chak lang ak 18,200 espas leson pou senk lang yo ansanm. Okenn nan 60 kou yo pa pase tout etap odit ki nesesè pou pibliye kontni.",
    "Five language options are recorded as supported, but the audit recorded no course declaring complete professional translation or professional review and no academically approved and published lesson pages.":
      "Yo anrejistre senk lang kòm sipòte, men odit la pa anrejistre okenn kou ki deklare tradiksyon pwofesyonèl konplè oswa revizyon pwofesyonèl, ni paj leson apwouve akademikman ak pibliye.",
    "FreClean is identified as Strategic Collaborator (Prospective) in the applicable partnership classification. No public Partnership Registry change is represented as evidence of an upgrade.":
      "Nou klase FreClean kòm Kolaboratè Estratejik (Potansyèl). Okenn chanjman nan rejis patenarya piblik la pa konfime estati sa a chanje.",
    "FreClean is an independent Haiti-based cleaning services and household-care products business founded in Léogâne on April 16, 2025.":
      "FreClean se yon biznis ayisyen endepandan ki bay sèvis netwayaj ak pwodui pou antretyen kay. Li te fonde nan Leyogàn nan dat 16 avril 2025.",
    "The 2027 roadmap remains conditional: dApp reliability, backend follow-up, Sepolia verification, Academy review, responsible Agent Network development, and Léogâne reforestation work.":
      "Plan devlopman 2027 la depann de kondisyon ki nesesè yo: amelyore fyab dApp la, suiv travay backend lan, verifye Sepolia, revize Akademi an, devlope Rezo Ajan an yon fason responsab epi kontinye travay rebwazman nan Leyogàn.",
    "The December 19, 2026 technical audit separately recorded 141 automated tests passed, 14 browser E2E tests passed, lint and TypeScript checks passed, a custom-domain build passed, the dApp endpoint returned HTTP 200, Celo Sepolia Chain ID verification, and deployed contract bytecode checks.":
      "Odit teknik 19 desanm 2026 la te anrejistre separeman 141 tès otomatik ki pase, 14 tès E2E navigatè ki pase, kontwòl lint ak TypeScript ki pase, yon build domèn pèsonalize ki pase, dApp la te retounen HTTP 200, verifikasyon Chain ID Celo Sepolia ak kontwòl bytecode kontra yo.",
    "The December 20, 2026 Academy completion record separately recorded 148 automated tests passed, lint and TypeScript checks passed, a custom-domain build passed, and 93 static routes generated. The 141 and 148-test records are not one combined suite.":
      "Dosye avansman Akademi 20 desanm 2026 la te anrejistre separeman 148 tès otomatik ki reyisi, verifikasyon lint ak TypeScript ki reyisi, yon konstriksyon pou domèn pèsonalize ki reyisi ak 93 paj estatik ki te pwodwi. Dosye 141 ak 148 tès yo pa fè yon sèl seri tès.",
    "Backend/API HTTP 503 was reported on December 19 due to an unavailable rateLimitStore. This report does not claim that the issue remains unresolved or was fixed on December 28 without current live-service or repository evidence.":
      "Yo te rapòte Backend/API HTTP 503 nan dat 19 desanm paske rateLimitStore la pa te disponib. Rapò sa a pa deklare pwoblèm nan rete pa rezoud oswa li te repare nan 28 desanm san prèv aktyèl sèvis ap viv oswa depo.",
    "The December 20 audit recorded 60 courses, 12 categories, 3,640 lesson positions per language, and 18,200 language-position entries across five languages. These are course and lesson positions, not 18,200 completed, reviewed, or published lessons.":
      "Odit 20 desanm nan te anrejistre 60 kou, 12 kategori, 3,640 espas leson pou chak lang ak 18,200 espas leson pou senk lang yo ansanm. Sa yo se espas ki prevwa nan katalòg la, se pa 18,200 leson ki fini, revize oswa pibliye.",
    "The audit found 0 of 60 courses passing the complete content publication audit, 0 courses declaring complete professional translation, 0 courses declaring professional review, and 0 academically approved and published lesson pages. Generated or fallback content was present.":
      "Odit la te jwenn 0 sou 60 kou ki pase odit piblikasyon kontni konplè a, 0 kou ki deklare tradiksyon pwofesyonèl konplè, 0 kou ki deklare revizyon pwofesyonèl, ak 0 paj leson apwouve akademikman ak pibliye. Kontni pwodui oswa kontni pwoteksyon te prezan.",
    "Technical development and academic/content readiness are separate dimensions. Draft or generated lesson positions should not be marketed as completed academic content. No certificate issuance or operational certificate system is claimed.":
      "Devlopman teknik ak preparasyon akademik oswa kontni yo se de domèn diferan. Yo pa dwe vann pozisyon leson bouyon oswa pwodwi kòm kontni akademik fini. Nou pa reklame okenn sistèm emisyon oswa operasyonèl pou sètifika.",
    "Technical records show 148 automated tests passed and 93 static routes generated on December 20. This is separate from the December 19 dApp verification record.":
      "Dosye teknik yo montre 148 tès otomatik ki reyisi ak 93 paj estatik ki te pwodwi nan dat 20 desanm. Sa pa menm ak dosye verifikasyon dApp 19 desanm lan.",
    "The year reinforced the need to distinguish informal community accompaniment from formal financial or infrastructure operations, and to avoid treating testnet interface checks or automated tests as proof of database persistence, signing, transactions, or mainnet readiness.":
      "Ane a te konfime nesesite pou separe akonpayman kominote enfòmèl ak operasyon finansye oswa enfrastrikti fòmèl, epi evite trete kontwòl entèfas testnet oswa tès otomatik kòm prèv pou pèsistans baz done, siyati, tranzaksyon oswa preparasyon mainnet.",
    "CeloHT reports completed activity, existing infrastructure, community engagement, technical testing, ongoing development, and future objectives separately. Public claims identify evidence and status.":
      "CeloHT prezante aktivite fini, enfrastrikti ki egziste, angajman kominote, tès teknik, devlopman k ap kontinye ak objektif pwochen yo separeman. Afimasyon piblik yo bay prèv ak estati.",
    "The published governance framework distinguishes proposal, public review, collective decision, documented outcome, and implementation. Johnny Dubic is permanently recognized as Founder, not CEO. Founder recognition does not create ownership, voting rights, a Governance Council seat, veto power, or unilateral authority.":
      "Kad gouvènans piblik la separe pwopozisyon, revizyon piblik, desizyon kolektif, rezilta dokimante ak aplikasyon. Yo rekonèt Johnny Dubic kòm Fondatè, pa kòm CEO. Tit Fondatè pa kreye pwopriyetè, dwa vote, plas nan Konsèy Gouvènans, dwa veto oswa otorite inilateral.",
    "The Governance Council is not assumed to be formally constituted from this report alone. Any council or other governance authority must derive from the published collective process.":
      "Yo pa sipoze Konsèy Gouvènans la deja konstitye fòmèlman sèlman ak rapò sa a. Nenpòt konsèy oswa otorite dwe soti nan pwosesis kolektif piblik la.",
    "CeloHT plans to continue developing the Agent Network, supporting the Léogâne reforestation pilot, addressing irrigation and water access, seeking institutional and financial partnerships, and improving transparency and impact measurement.":
      "Nou prevwa kontinye devlope Rezo Ajan an lè kondisyon yo pèmèt sa, soutni pwojè pilòt rebwazman nan Leyogàn, chèche resous pou irigasyon ak aksè ak dlo, epi amelyore transparans ak fason nou mezire enpak la.",
    "These priorities are planned activities, not completed 2026 achievements.":
      "Priyorite sa yo se aktivite planifye, pa reyalizasyon 2026 ki deja fini.",
    "No partnership or funding is inferred from an opportunity. Existing or future collaboration is identified only where supported by documented approval and public registry evidence.":
      "Nou pa konsidere yon opòtinite kòm patenarya oswa finansman ki angaje. Nou idantifye kolaborasyon kòm ofisyèl sèlman lè gen apwobasyon dokimante ak prèv nan rejis piblik la.",
    "The relationship between CeloHT and FreClean represents an opportunity to connect open-source digital infrastructure with practical commercial activity, including digital payment access, technology integration, and entrepreneurship. FreClean maintains its own business identity, operations, and roadmap; it is not our subsidiary or department.":
      "N ap egzamine yon posibilite pou konekte enfrastrikti dijital sous louvri ak aktivite komèsyal pratik, tankou aksè peman dijital, entegrasyon teknoloji ak antreprenarya. Posiblite sa a toujou sou etid; FreClean rete yon biznis endepandan ki gen pwòp idantite, operasyon ak plan devlopman li. Li pa filyal ni depatman nou.",
    "In 2026, we expanded our course catalog, maintained our Léogâne reforestation foundation, supported community access to digital tools, and advanced dApp development toward Sepolia. We enter 2027 with the work ahead clearly in view.":
      "An 2026, nou te elaji katalòg kou nou an, kontinye baz rebwazman nou an nan Leyogàn, sipòte aksè kominote a nan zouti dijital, epi fè pwogrè nan devlopman dApp la sou direksyon Sepolia. Nou antre nan 2027 ak travay ki rete yo byen klè devan nou.",
    "The 2027 objective is to improve the quality and verifiability of our work while strengthening local trust and institutional relationships, not to imply immediate scale or operational maturity.":
      "Objektif nou pou 2027 se amelyore kalite ak posiblite pou verifye travay nou, pandan n ap ranfòse konfyans lokal ak relasyon enstitisyonèl; se pa fè konprann nou deja rive nan gwo echèl oswa matirite operasyonèl.",
    "This register identifies the public or repository evidence available for the report as of December 28, 2026. “Verified public evidence” means a public source can support the statement; “verified repository evidence” means it is supported by this repository or its cited source; “self-reported / internal record” means the report is based on a statement or record that has not been independently published through a public audit source.":
      "Rejis sa a idantifye prèv piblik oswa prèv ki nan depo a ki disponib pou rapò a nan dat 28 desanm 2026. “Prèv piblik verifye” vle di yon sous piblik kapab sipòte deklarasyon an; “prèv ki verifye nan depo a” vle di repozitwa sa a oswa sous li site a sipòte deklarasyon an; “rapò entèn / dosye entèn” vle di rapò a baze sou yon deklarasyon oswa dosye ki poko pibliye nan yon sous odit piblik endepandan.",
    "Absence from this register does not prove that an activity or capability does not exist. It means the report does not claim it as independently verified.":
      "Absans yon bagay nan rejis sa a pa pwouve aktivite oswa kapasite a pa egziste. Sa vle di rapò a pa deklare li kòm verifye endepandamman.",
    "CANONICAL_TRUTH.md": "CANONICAL_TRUTH.md",
    "Official Celo-HaiTi governance policy":
      "Politik ofisyèl gouvènans Celo-HaiTi",
    "Celo-HaiTi GitHub organization": "Òganizasyon Celo-HaiTi sou GitHub",
    "celoht-dapp": "celoht-dapp",
    "Official dApp": "dApp ofisyèl la",
    "Our nursery was established and documented in June 2026. The original photographs show seedlings and prepared planting areas and are presented directly below the Tree Nursery subsection.":
      "Pepinyè nou an te etabli epi dokimante nan mwa jen 2026. Foto orijinal yo montre plant ak zòn ki te pare pou plante; yo parèt tousuit anba sou-seksyon sou pepinyè a.",
    "Academy course catalog source": "Sous katalòg kou Akademi an",
    "FreClean is an independent business and a prospective strategic collaborator. We claim no executed partnership agreement or committed funding.":
      "FreClean se yon biznis endepandan ak yon kolaboratè estratejik potansyèl. Nou pa deklare okenn akò patenarya ki siyen ni finansman ki angaje.",
    "CeloHT partnerships policy": "Règleman patenarya CeloHT",
    "FreClean official website": "Sit ofisyèl FreClean",
    "CeloHT roadmap": "Plan devlopman CeloHT",
  },
  es: {
    "In 2026, we assembled a 60-entry Academy catalog, offered guidance on digital financial tools to an estimated 472 people, advanced our primary dApp toward Celo Sepolia, and built on a tree nursery documented in Léogâne on June 11. Insecurity in Haiti and unfinished content and backend work shaped what we could deliver. In 2027, we intend to strengthen the Academy, support safer community activity, and seek resources for irrigation and planting in Palmiste-à-Vin.":
      "En 2026 reunimos un catálogo de 60 cursos, orientamos a unas 472 personas sobre herramientas financieras digitales, avanzamos nuestra dApp principal hacia Celo Sepolia y nos apoyamos en un vivero documentado en Léogâne el 11 de junio. La inseguridad en Haití y el trabajo pendiente de contenido y backend condicionaron lo que pudimos realizar. En 2027 queremos fortalecer la Academia, apoyar actividades comunitarias más seguras y buscar recursos para riego y plantación en Palmiste-à-Vin.",
    "We follow a No Token Policy and do not issue a CeloHT token. CELO is the Celo network's native asset, used for network gas and Celo governance. That role does not make CELO a CeloHT asset or change our policy.":
      "Seguimos una política de no emitir tokens y CeloHT no emite un token propio. CELO es el activo nativo de la red Celo, utilizado para el gas de la red y la gobernanza de Celo. Esa función no convierte a CELO en un activo de CeloHT ni cambia nuestra política.",
    "Education remained an entry point for our community work. We helped people build financial literacy, understand digital wallets and their security, and navigate transfers, family remittances, and digital payment tools.":
      "La educación siguió siendo una puerta de entrada a nuestro trabajo comunitario. Ayudamos a las personas a fortalecer sus conocimientos financieros, comprender las billeteras digitales y su seguridad, y utilizar transferencias, remesas familiares y herramientas de pago digital.",
    "Our Academy catalog is a broader educational foundation, not a finished program. Its course content still needs substantive development, professional language review, and academic review.":
      "El catálogo de nuestra Academia es una base educativa más amplia, no un programa terminado. El contenido de los cursos aún requiere desarrollo sustancial, revisión lingüística profesional y revisión académica.",
    "The initial cohort and year-end active count describe different stages. Insecurity, violence, and displacement made travel and field coordination difficult and disrupted sustained contact with communities. These conditions limited our ability to support agents, expand coverage, and carry out planned in-person work. The nine year-end contributors show the initiative continued, but the network remained small; we intend to develop it further when conditions and practical resources allow.":
      "La cohorte inicial y el número de colaboradores activos al cierre del año corresponden a etapas distintas. La inseguridad, la violencia y los desplazamientos dificultaron los viajes y la coordinación en el terreno, e interrumpieron el contacto sostenido con las comunidades. Estas condiciones limitaron nuestra capacidad para apoyar a los agentes, ampliar la cobertura y realizar actividades presenciales previstas. Los nueve colaboradores activos al cierre muestran que la iniciativa continuó, aunque la red siguió siendo pequeña. Queremos desarrollarla cuando las condiciones y los recursos prácticos lo permitan.",
    "By June 11, 2026, we had established the Léogâne tree nursery and documented seedlings and prepared planting areas. These four photographs show the existing resource that gives our reforestation pilot a practical starting point, with local communities and agricultural stakeholders involved.":
      "Para el 11 de junio de 2026, ya habíamos establecido el vivero de Léogâne y documentado las plántulas y las áreas preparadas para la plantación. Estas cuatro fotografías muestran el recurso existente que ofrece un punto de partida práctico para nuestro proyecto piloto de reforestación, con la participación de comunidades locales y actores agrícolas.",
    "Our pilot is in the Fifth Communal Section of Palmiste-à-Vin, Léogâne, Haiti. We see this as a locally rooted effort that connects environmental sustainability with community development.":
      "Nuestro proyecto piloto se encuentra en la Quinta Sección Comunal de Palmiste-à-Vin, Léogâne, Haití. Es una iniciativa arraigada localmente que vincula la sostenibilidad ambiental con el desarrollo comunitario.",
    "Irrigation is one of the practical needs ahead. We are seeking financial support for a project that would help us plant and care for planted areas, improve water access, and support farmers in Palmiste-à-Vin. Linking reforestation with agriculture is central to the pilot, but no irrigation infrastructure has been installed or brought into operation.":
      "El riego es una de nuestras necesidades prácticas. Buscamos apoyo financiero para un proyecto que facilitaría la plantación y el cuidado de las áreas plantadas, mejoraría el acceso al agua y apoyaría a agricultores de Palmiste-à-Vin. Vincular la reforestación con la agricultura es central para el proyecto piloto, pero aún no se ha instalado ni puesto en funcionamiento infraestructura de riego.",
    "We are planning a planting activity for April 12, 2027, and our objective is to continue planting throughout the year. These are plans for 2027, not work completed in 2026.":
      "Estamos planificando una actividad de plantación para el 12 de abril de 2027 y nuestro objetivo es continuar plantando durante el año. Son planes para 2027, no trabajo realizado en 2026.",
    "Our internal community reporting estimates that about 472 people received guidance or assistance with Valora and MiniPay, digital wallet use and security, peer-to-peer transfers, family remittances, and access to digital payments. This estimate describes community assistance, not unique dApp users, verified wallets, customers, or transactions.":
      "Nuestros registros comunitarios internos estiman que unas 472 personas recibieron orientación o asistencia sobre Valora y MiniPay, el uso y la seguridad de billeteras digitales, transferencias entre pares, remesas familiares y acceso a pagos digitales. Esta estimación describe asistencia comunitaria, no usuarios únicos de la dApp, billeteras verificadas, clientes ni transacciones.",
    "Some cash-reception arrangements depended on participating community members and local circumstances. CeloHT did not operate an official or guaranteed cash-out service.":
      "Algunos acuerdos para recibir efectivo dependían de miembros participantes de la comunidad y de las circunstancias locales. CeloHT no operaba un servicio oficial ni garantizado de retiro de efectivo.",
    "We directed the primary dApp toward Celo Sepolia Testnet, the only network configured in the application. On December 19, read-only checks returned Chain ID 11142220 and found bytecode for five configured contracts, while the public endpoint returned HTTP 200. These results confirm network selection, endpoint availability, and contract code, not wallet signing or transaction execution.":
      "Orientamos la dApp principal hacia Celo Sepolia Testnet, la única red configurada en la aplicación. El 19 de diciembre, las verificaciones de solo lectura devolvieron el Chain ID 11142220 y encontraron bytecode de cinco contratos configurados, mientras que el endpoint público respondió HTTP 200. Estos resultados confirman la selección de la red, la disponibilidad del endpoint y el código de los contratos, no la firma de billeteras ni la ejecución de transacciones.",
    "The December 19 source validation passed 141 automated tests and 14 browser E2E tests, alongside lint, TypeScript, and custom-domain build checks. The separate December 20 Academy run passed 148 automated tests and 14 E2E tests and generated 93 static routes. These are results from two distinct runs, not a combined count.":
      "La validación del código fuente del 19 de diciembre superó 141 pruebas automatizadas y 14 pruebas E2E en navegador, además de las comprobaciones de lint, TypeScript y compilación para el dominio personalizado. La ejecución independiente de la Academia del 20 de diciembre superó 148 pruebas automatizadas y 14 pruebas E2E, y generó 93 rutas estáticas. Son resultados de dos ejecuciones distintas, no una cifra combinada.",
    "The backend health check returned HTTP 503 on December 19 because rateLimitStore was unavailable, blocking verification of backend-dependent flows. We have no verified mainnet deployment. Wallet signing, state-changing transactions, certificate issuance, and persistent student records were not independently verified in these audits.":
      "La comprobación de salud del backend devolvió HTTP 503 el 19 de diciembre porque rateLimitStore no estaba disponible, lo que impidió verificar los flujos que dependen del backend. No tenemos un despliegue de mainnet verificado. Estas auditorías no verificaron de forma independiente la firma de billeteras, transacciones que cambian el estado, la emisión de certificados ni la persistencia de registros estudiantiles.",
    "Our catalog lists 60 courses across 12 categories, from financial literacy and digital payments to trading, blockchain, security, and entrepreneurship. The linked Academy provides the official course titles and descriptions.":
      "Nuestro catálogo incluye 60 cursos en 12 categorías, desde educación financiera y pagos digitales hasta trading, blockchain, seguridad y emprendimiento. La Academia enlazada presenta los títulos y descripciones oficiales de los cursos.",
    "View CeloHT Academy": "Explorar la Academia CeloHT",
    "Course catalog: 60 entries in 12 categories":
      "Catálogo de cursos: 60 cursos en 12 categorías",
    "We translate the course titles below for readers. The Academy's official source catalog remains in English; these translations do not mean the course content is complete, professionally reviewed, or academically approved.":
      "Traducimos los títulos de los cursos para facilitar la lectura. Los títulos oficiales del catálogo de origen de la Academia siguen en inglés. Estas traducciones no significan que el contenido de los cursos esté completo, revisado profesionalmente o aprobado académicamente.",
    "Trading Academy": "Academia de trading",
    "Cryptocurrency Academy": "Academia de criptomonedas",
    "Digital Finance and FinTech Academy":
      "Academia de finanzas digitales y tecnología financiera",
    "Virtual Cards and Digital Payments Academy":
      "Academia de tarjetas virtuales y pagos digitales",
    "Financial Fraud and Ponzi Prevention Academy":
      "Academia de prevención del fraude financiero y los esquemas Ponzi",
    "Online Income and Digital Entrepreneurship Academy":
      "Academia de ingresos en línea y emprendimiento digital",
    "Stock Market and Investment Academy":
      "Academia del mercado bursátil y las inversiones",
    "Crypto Security Academy": "Academia de seguridad cripto",
    "Financial Literacy Academy": "Academia de educación financiera",
    "DeFi and Blockchain Academy": "Academia de DeFi y blockchain",
    "Financial Regulation and Compliance Academy":
      "Academia de regulación financiera y cumplimiento",
    "Advanced Financial Analysis Academy":
      "Academia de análisis financiero avanzado",
    "The December 20 audit recorded 3,640 lesson positions in each of five interface languages, Haitian Creole, English, Spanish, French, and Brazilian Portuguese, or 18,200 language-specific positions. These are catalog positions, not completed lessons. No course passed the complete content publication audit; no course declared complete professional translation or professional review; and no lesson page was academically approved and published. Generated or fallback content was also present.":
      "La auditoría del 20 de diciembre registró 3.640 posiciones de lecciones en cada uno de los cinco idiomas de la interfaz, criollo haitiano, inglés, español, francés y portugués brasileño, es decir, 18.200 posiciones específicas por idioma. Son posiciones del catálogo, no lecciones terminadas. Ningún curso superó la auditoría completa de publicación de contenido; ningún curso declaró tener traducción profesional completa o revisión profesional; y ninguna página de lección fue aprobada académicamente y publicada. También había contenido generado o de respaldo.",
    "Our educational vision is a structured pathway through beginner, intermediate, advanced, and professional levels, supported by practical lessons, exercises, and assessments. We intend certificate eligibility to follow completion of all required levels. This is not yet a live credential: the catalog marks courses in_review and not_reviewed, marks certificates ineligible, and the audit did not verify end-to-end eligibility or issuance. Human content review and professional translation remain essential work.":
      "Nuestra visión educativa es ofrecer una ruta estructurada por los niveles principiante, intermedio, avanzado y profesional, con lecciones prácticas, ejercicios y evaluaciones. Prevemos que la elegibilidad para un certificado dependa de completar todos los niveles requeridos. Aún no es una credencial activa: el catálogo marca los cursos como in_review y not_reviewed, señala que los certificados no son elegibles y la auditoría no verificó la elegibilidad integral ni su emisión. La revisión humana del contenido y la traducción profesional siguen siendo tareas esenciales.",
    "Insecurity, violence, and displacement in Haiti affected our ability to work consistently on the ground. We also learned that an accessible interface and passing automated checks cannot replace safe field operations, reliable backend services, or human review of educational content.":
      "La inseguridad, la violencia y los desplazamientos en Haití afectaron nuestra capacidad para trabajar de manera constante sobre el terreno. También aprendimos que una interfaz accesible y las pruebas automatizadas aprobadas no sustituyen operaciones seguras en el terreno, servicios backend fiables ni la revisión humana del contenido educativo.",
    "We distinguish what exists, what we tested, what remains in development, and what we plan to do. Our claims draw on public sources and identified internal records.":
      "Distinguimos lo que existe, lo que probamos, lo que sigue en desarrollo y lo que planeamos hacer. Nuestras afirmaciones se basan en fuentes públicas y registros internos identificados.",
    "Our governance framework separates proposals from collective decisions. Johnny Dubic is recognized as Founder, a historical and institutional role that does not confer ownership or unilateral authority. We do not present a Governance Council as formally constituted without a public record confirming it.":
      "Nuestro marco de gobernanza distingue las propuestas de las decisiones colectivas. Johnny Dubic es reconocido como Fundador, una función histórica e institucional que no otorga propiedad ni autoridad unilateral. No presentamos un Consejo de Gobernanza como formalmente constituido sin un registro público que lo confirme.",
    "We publish this report in English, French, Haitian Creole, Spanish, and Brazilian Portuguese. We translate Academy course titles here for readers; the official source catalog remains in English.":
      "Publicamos este informe en inglés, francés, criollo haitiano, español y portugués brasileño. Aquí traducimos los títulos de los cursos de la Academia para facilitar la lectura; el catálogo oficial de origen sigue en inglés.",
    "In 2027, we intend to improve dApp reliability, verify backend status, and advance Celo Sepolia checks. For the Academy, we plan to strengthen content and complete professional language and academic review before treating lessons as ready.":
      "En 2027 queremos mejorar la fiabilidad de la dApp, verificar el estado del backend y avanzar las comprobaciones de Celo Sepolia. Para la Academia, planeamos fortalecer el contenido y completar la revisión lingüística profesional y académica antes de considerar que las lecciones están listas.",
    "We also plan to support safer Agent Network activity, seek irrigation funding for the Palmiste-à-Vin pilot, and continue planting activity, beginning with the planned April 12 milestone. These priorities depend on security conditions and practical resources.":
      "También planeamos apoyar actividades más seguras de la Red de Agentes, buscar financiación para el riego del proyecto piloto de Palmiste-à-Vin y continuar las plantaciones, comenzando con el hito previsto para el 12 de abril. Estas prioridades dependen de las condiciones de seguridad y de los recursos prácticos.",
    "FreClean is the only organization identified in this report as a Strategic Collaborator (Prospective). We see potential for practical work around digital access, technology, entrepreneurship, and community initiatives, while respecting FreClean's independent identity, operations, and roadmap. It is not part of CeloHT.":
      "FreClean es la única organización identificada en este informe como colaborador estratégico potencial. Vemos oportunidades de trabajo práctico en acceso digital, tecnología, emprendimiento e iniciativas comunitarias, respetando la identidad, las operaciones y la hoja de ruta independientes de FreClean. No forma parte de CeloHT.",
    "The prospective classification does not mean an agreement has been signed. We have no executed agreement or committed funding to report.":
      "La clasificación prospectiva no significa que se haya firmado un acuerdo. No tenemos un acuerdo ejecutado ni financiación comprometida que informar.",
    "In 2026, we built foundations: a 60-course catalog, a small but continuing Agent Network, a dApp directed toward testnet, and a Léogâne nursery that gives our reforestation pilot a starting point. Insecurity, unfinished Academy review, and backend constraints limited what we could put into operation.":
      "En 2026 construimos bases: un catálogo de 60 cursos, una Red de Agentes pequeña pero activa, una dApp orientada a testnet y un vivero en Léogâne que ofrece un punto de partida para nuestro proyecto piloto de reforestación. La inseguridad, la revisión pendiente de la Academia y las limitaciones del backend restringieron lo que pudimos poner en funcionamiento.",
    "Our next steps are to improve the quality and reliability of our work, continue community activity when it is safe, and seek the resources needed for irrigation and planting. We will report progress against evidence, not anticipated outcomes.":
      "Nuestros próximos pasos son mejorar la calidad y fiabilidad de nuestro trabajo, continuar las actividades comunitarias cuando sea seguro y buscar los recursos necesarios para el riego y la plantación. Informaremos sobre avances respaldados por pruebas, no sobre resultados previstos.",
    "The entries below connect key statements to public documentation, repository records, completed workflow runs, or internal records. Each entry identifies its source, date when available, and evidence status as of December 28, 2026.":
      "Las entradas siguientes vinculan afirmaciones importantes con documentación pública, registros de repositorios, ejecuciones de flujos de trabajo completadas o registros internos. Cada entrada identifica su fuente, la fecha cuando está disponible y el estado de la evidencia al 28 de diciembre de 2026.",
    "The nursery was documented on June 11, 2026. The four original photographs show seedlings and prepared planting areas and appear directly below the Tree Nursery subsection.":
      "El vivero se documentó el 11 de junio de 2026. Las cuatro fotografías originales muestran plántulas y áreas preparadas para la plantación y aparecen justo debajo de la subsección Vivero de árboles.",
    "Our pilot is in the Fifth Communal Section of Palmiste-à-Vin. We are seeking financial support for irrigation intended to facilitate planting, water access, and support for local farmers.":
      "Nuestro proyecto piloto se encuentra en la Quinta Sección Comunal de Palmiste-à-Vin. Buscamos apoyo financiero para el riego con el fin de facilitar la plantación, el acceso al agua y el apoyo a los agricultores locales.",
    "01. Celo-HaiTi identity and No Token Policy":
      "01. Identidad de Celo-HaiTi y política sin token",
    "02. Governance and Founder role": "02. Gobernanza y función del Fundador",
    "03. Official Celo-HaiTi repositories":
      "03. Repositorios oficiales de Celo-HaiTi",
    "04. dApp source and website records":
      "04. Fuentes de la dApp y registros del sitio web",
    "05. December 19 technical validation":
      "05. Validación técnica del 19 de diciembre",
    "06. December 20 Academy build and test run":
      "06. Compilación y pruebas de la Academia del 20 de diciembre",
    "07. Celo Sepolia network configuration":
      "07. Configuración de la red Celo Sepolia",
    "08. December 19 read-only network checks":
      "08. Comprobaciones de red de solo lectura del 19 de diciembre",
    "09. Community assistance estimate":
      "09. Estimación de asistencia comunitaria",
    "10. Agent Network cohort and year-end activity":
      "10. Cohorte de la Red de Agentes y actividad de fin de año",
    "11. Léogâne nursery and original photographs":
      "11. Vivero de Léogâne y fotografías originales",
    "12. Palmiste-à-Vin pilot and irrigation needs":
      "12. Proyecto piloto de Palmiste-à-Vin y necesidades de riego",
    "13. Planned April 2027 planting activity":
      "13. Actividad de plantación prevista para abril de 2027",
    "14. Academy catalog and lesson-position counts":
      "14. Catálogo de la Academia y posiciones de lecciones",
    "15. Academy academic and translation review":
      "15. Revisión académica y traducción de la Academia",
    "16. FreClean prospective collaboration status":
      "16. Estado de colaboración potencial con FreClean",
    "17. FreClean business profile and founding date":
      "17. Perfil empresarial y fecha de fundación de FreClean",
    "18. CeloHT future priorities": "18. Prioridades futuras de CeloHT",
    "December 19 automated workflow run":
      "Ejecución automatizada del 19 de diciembre",
    "December 19 source commit": "Commit de código fuente del 19 de diciembre",
    "December 19 platform audit": "Auditoría de plataforma del 19 de diciembre",
    "December 20 automated workflow run":
      "Ejecución automatizada del 20 de diciembre",
    "December 20 source commit": "Commit de código fuente del 20 de diciembre",
    "Academy completion report": "Informe de finalización de la Academia",
    "dApp source repository": "Repositorio de código fuente de la dApp",
    "Audit source commit": "Commit del código fuente de auditoría",
    "Automated workflow run": "Ejecución automatizada del flujo de trabajo",
    "Commit adding the four original photographs":
      "Commit que añadió las cuatro fotografías originales",
    "CeloHT reforestation documentation":
      "Documentación de reforestación de CeloHT",
    "CeloHT 2027 roadmap": "Hoja de ruta 2027 de CeloHT",
    "December 20 Academy completion report":
      "Informe de finalización de la Academia del 20 de diciembre",
    "December 20 Academy audit": "Auditoría de la Academia del 20 de diciembre",
    "Academy audit source commit":
      "Commit del código fuente de auditoría de la Academia",
    "Academy automated workflow run":
      "Ejecución automatizada del flujo de trabajo de la Academia",
    "Internal community reporting through December 28, 2026":
      "Registros internos de la comunidad hasta el 28 de diciembre de 2026",
    "Year-end 2026 internal participation record":
      "Registro interno de participación de fin de año 2026",
    "June 11, 2026": "11 de junio de 2026",
    "Planned for April 12, 2027": "Previsto para el 12 de abril de 2027",
    "End of 2026": "Fin de 2026",
    "The official Celo-HaiTi GitHub organization links the website and dApp repositories; the dApp repository is the source for application and wallet functionality.":
      "La organización oficial Celo-HaiTi en GitHub enlaza los repositorios del sitio web y de la dApp; el repositorio de la dApp es la fuente de las funciones de la aplicación y la billetera.",
    "Repository available as of December 28, 2026":
      "Repositorio disponible al 28 de diciembre de 2026",
    "December 19, 2026": "19 de diciembre de 2026",
    "December 20, 2026": "20 de diciembre de 2026",
    "December 20 Academy run: 148 automated tests and 14 E2E tests passed; lint and TypeScript passed; custom-domain build passed; 93 static routes generated.":
      "Ejecución de la Academia del 20 de diciembre: se aprobaron 148 pruebas automatizadas y 14 E2E; se aprobaron lint y TypeScript; se aprobó la compilación para el dominio personalizado; se generaron 93 rutas estáticas.",
    "Our internal project records place the pilot in Palmiste-à-Vin and identify irrigation as a need. Public pillar documentation describes the reforestation program as being in the design and pilot phase.":
      "Nuestros registros internos sitúan el proyecto piloto en Palmiste-à-Vin e identifican el riego como una necesidad. La documentación pública del pilar describe el programa de reforestación en fase de diseño y piloto.",
    "FreClean's official website describes its cleaning and household-care business and its roots in Léogâne. The April 16, 2025 founding date comes from CeloHT's internal record.":
      "El sitio oficial de FreClean describe su negocio de limpieza y productos para el hogar, y sus raíces en Léogâne. La fecha de fundación del 16 de abril de 2025 procede de un registro interno de CeloHT.",
    "April 16, 2025": "16 de abril de 2025",
    "CeloHT website repository": "Repositorio del sitio web de CeloHT",
    "Official No Token Policy": "Política oficial sin token",
    "2026 Report": "Informe 2026",
    "CeloHT 2026 Year-End Report: Building Digital Access, Education and Environmental Resilience from Haiti":
      "Informe de cierre de 2026 de CeloHT: construcción de acceso digital, educación y resiliencia ambiental desde Haití",
    "A dated account of documented community activity, technical testing, Academy development, and the work remaining before CeloHT can describe itself as operational at larger scale.":
      "Un informe fechado de actividad comunitaria documentada, pruebas técnicas, desarrollo de la Academy y trabajo pendiente.",
    "Report contents": "Contenido del informe",
    Contents: "Contenido",
    Date: "Fecha",
    "Evidence status": "Estado de la evidencia",
    "Continue with the 2027 roadmap": "Continuar con la hoja de ruta 2027",
    "See completed work, ongoing development, objectives, and conditional plans.":
      "Consulte el trabajo completado, el desarrollo en curso, los objetivos y los planes condicionados.",
    "View roadmap": "Ver hoja de ruta",
    "Review transparency": "Revisar transparencia",
    "View source": "Ver fuente",
    "Verified public evidence": "Evidencia pública verificada",
    "Verified repository evidence": "Evidencia verificada del repositorio",
    "Self-reported / internal record": "Informe propio / registro interno",
    "1. Official organizational documentation":
      "1. Documentación organizativa oficial",
    "2. GitHub repositories and source-code records":
      "2. Repositorios de GitHub y registros del código fuente",
    "3. Technical test and build results":
      "3. Resultados de pruebas técnicas y compilación",
    "4. dApp and blockchain verification":
      "4. Verificación de la dApp y la blockchain",
    "5. Community engagement documentation":
      "5. Documentación de participación comunitaria",
    "6. Agent Network records": "6. Registros de la Red de agentes",
    "7. Reforestation documentation": "7. Documentación de reforestación",
    "8. Academy content and academic-review status":
      "8. Contenido de la Academia y estado de revisión académica",
    "9. Partnership documentation": "9. Documentación de alianzas",
    "10. Planned activities and future milestones":
      "10. Actividades previstas y próximos hitos",
    "Executive Summary": "Resumen ejecutivo",
    "About CeloHT": "Acerca de CeloHT",
    "Mission and Strategic Priorities": "Misión y prioridades estratégicas",
    Education: "Educación",
    "Agent Network": "Red de agentes",
    Reforestation: "Reforestación",
    "Community Engagement and Digital Financial Access":
      "Participación comunitaria y acceso financiero digital",
    "dApp Development and Technical Progress":
      "Desarrollo de la dApp y progreso técnico",
    "CeloHT Academy": "Academia CeloHT",
    "Challenges and Lessons Learned": "Desafíos y lecciones aprendidas",
    "Transparency and Accountability": "Transparencia y rendición de cuentas",
    "2027 Strategic Priorities": "Prioridades estratégicas de 2027",
    "Partnerships and Opportunities": "Alianzas y oportunidades",
    Conclusion: "Conclusión",
    "Evidence and Verification Register":
      "Registro de evidencias y verificaciones",
    "Reporting cutoff: December 28, 2026. This report separates completed and documented activities from ongoing development, technical testing, proposals, and future plans.":
      "Corte del informe: 28 de diciembre de 2026. Este informe distingue las actividades completadas y documentadas del desarrollo en curso, las pruebas técnicas, las propuestas y los planes futuros.",
    "CeloHT documented community guidance and Agent Network participation, maintained its Léogâne reforestation foundation, developed CeloHT Academy, and advanced dApp work toward Celo Sepolia Testnet. These activities do not establish fully established operations, a mainnet product, or independently measured impact.":
      "CeloHT documentó orientación comunitaria y participación en la Red de agentes, mantuvo su base de reforestación en Léogâne, desarrolló la Academia CeloHT y avanzó el trabajo de la dApp hacia Celo Sepolia Testnet. Estas actividades no establecen operaciones plenamente consolidadas, un producto en mainnet ni un impacto medido de forma independiente.",
    "The pillars of Education, Agent Network, and Reforestation continue to guide the work. Quantitative claims are limited to figures with a documented source or identified internal record.":
      "Los pilares Educación, Red de agentes y Reforestación siguen guiando el trabajo. Las afirmaciones cuantitativas se limitan a cifras con una fuente documentada o un registro interno identificado.",
    "Celo-HaiTi is the official organization name and CeloHT is the project name. CeloHT is an open-source, Haiti-rooted initiative within the Celo ecosystem.":
      "Celo-HaiTi es el nombre oficial de la organización y CeloHT es el nombre del proyecto. CeloHT es una iniciativa de código abierto arraigada en Haití dentro del ecosistema Celo.",
    "Its focus includes blockchain education and digital literacy, financial inclusion and digital payment access, Community and Agent Network development, entrepreneurship and practical technology adoption, and environmental sustainability and reforestation.":
      "Su enfoque incluye educación sobre blockchain y alfabetización digital, inclusión financiera y acceso a pagos digitales, desarrollo comunitario y de la Red de agentes, emprendimiento y adopción práctica de tecnología, además de sostenibilidad ambiental y reforestación.",
    "CeloHT is not an investment platform, token project, or speculative financial product. It follows the official No Token Policy.":
      "CeloHT no es una plataforma de inversión, un proyecto de tokens ni un producto financiero especulativo. Cumple la Política Oficial de No Tokens.",
    "Official links: Website https://celoht.com/; dApp https://app.celoht.com/; GitHub https://github.com/Celo-HaiTi; Medium https://medium.com/@celoht3/; Contact hello@celoht.com.":
      "Enlaces oficiales: Sitio web https://celoht.com/ ; dApp https://app.celoht.com/ ; GitHub https://github.com/Celo-HaiTi ; Medium https://medium.com/@celoht3/ ; Contacto hello@celoht.com.",
    "CeloHT prioritizes practical, community-centered access to financial knowledge and digital tools while preserving clear boundaries between education, participation, testing, and verified impact.":
      "CeloHT prioriza el acceso práctico y comunitario al conocimiento financiero y las herramientas digitales, manteniendo límites claros entre educación, participación, pruebas e impacto verificado.",
    "Strategic priorities include responsible community education and digital-literacy support, development of a voluntary community support network, a credible Léogâne reforestation pilot, transparent technical testing, and evidence-based reporting.":
      "Las prioridades estratégicas incluyen educación comunitaria responsable, apoyo a la alfabetización digital, desarrollo de una red comunitaria voluntaria, un piloto creíble de reforestación en Léogâne, pruebas técnicas transparentes e informes basados en evidencias.",
    "Education remained the entry point to CeloHT’s community work. Guidance covered financial literacy, digital-wallet understanding, wallet security, peer-to-peer transfers, family remittance practices, and responsible use of digital payment tools.":
      "La educación siguió siendo el punto de entrada del trabajo comunitario de CeloHT. La orientación incluyó alfabetización financiera, comprensión de billeteras digitales, seguridad, transferencias entre pares, prácticas de remesas familiares y uso responsable de herramientas de pago digitales.",
    "The education program is community-oriented and distinct from academic accreditation. Course structures and learning materials may continue to improve through professional linguistic and academic review.":
      "El programa educativo está orientado a la comunidad y es distinto de una acreditación académica. Las estructuras de los cursos y los materiales pueden seguir mejorando mediante revisión lingüística profesional y revisión académica.",
    "The initial Agent Network cohort included 38 participants: 23 in Haiti and 15 in the diaspora. Year-end internal participation tracking identified 9 active contributors: 1 in Haiti, 1 in Brazil, 3 in Chile, and 4 in the United States.":
      "La cohorte inicial de la Red de agentes contó con 38 participantes: 23 en Haití y 15 en la diáspora. El seguimiento interno de fin de año identificó 9 colaboradores activos: 1 en Haití, 1 en Brasil, 3 en Chile y 4 en Estados Unidos.",
    "Initial participation and year-end active contribution are separate measures. The initial cohort is not the year-end active group. Insecurity, violence, and displacement in Haiti significantly constrained our planned activities and consistent community engagement. Risks associated with movement limited safe travel, field coordination, agent coverage, and our ability to recruit and support contributors. These external conditions slowed progress but did not mean we abandoned the initiative.":
      "La participación inicial y la contribución activa de fin de año corresponden a momentos distintos: la cohorte inicial no es el grupo activo al cierre del año. La inseguridad, la violencia y el desplazamiento en Haití limitaron considerablemente nuestras actividades previstas y el contacto constante con las comunidades. Los riesgos de movilidad restringieron los viajes seguros, la coordinación en el terreno, la cobertura de agentes y nuestra capacidad para reclutar y apoyar a colaboradores. Estas condiciones externas ralentizaron el avance, pero no significaron que abandonáramos la iniciativa.",
    "This community engagement should not be mistaken for nationwide coverage or an operationally scaled Agent Network. We intend to keep developing the network when safer conditions and practical resources allow.":
      "Esta participación no equivale a cobertura nacional ni a una Red de agentes operativa a gran escala. Tenemos la intención de seguir desarrollando la red cuando existan condiciones más seguras y recursos prácticos.",
    "Our nursery in Léogâne was already established and documented in June 2026. The photographs show seedlings and prepared planting areas. It provides an existing foundation for our reforestation pilot, which involves local communities and agricultural stakeholders.":
      "Nuestro vivero en Léogâne ya estaba establecido y documentado en junio de 2026. Las fotografías muestran plantones y zonas preparadas para la siembra. Es una base existente para nuestro piloto de reforestación, que involucra a las comunidades locales y a actores agrícolas.",
    "The nursery already exists and is a foundation for the pilot. The report does not estimate trees planted, seedlings, species, hectares restored, survival rates, or environmental impact because those records were not provided.":
      "El vivero es una base y un recurso existentes para el piloto, no solo un plan futuro. El informe no estima árboles plantados, plantones, especies, hectáreas restauradas, tasas de supervivencia ni impacto ambiental porque no se proporcionaron esos registros.",
    "Irrigation and water access remain practical constraints. A planting activity is planned for April 12, 2027; it is a future planned activity and was not completed in 2026.":
      "El riego y el acceso al agua siguen siendo restricciones prácticas. La actividad de plantación está prevista para el 12 de abril de 2027; es una actividad futura planificada y no se realizó en 2026.",
    "Approximately 472 people received guidance or assistance related to Valora and MiniPay, digital wallets, peer-to-peer transfers, family remittances, digital payment access, and informal local cash-reception practices.":
      "Aproximadamente 472 personas recibieron orientación o asistencia relacionada con Valora y MiniPay, billeteras digitales, transferencias entre pares, remesas familiares, acceso a pagos digitales y prácticas informales locales de recepción de efectivo.",
    "This approximate figure represents educational support and practical guidance. It does not represent CeloHT dApp users, verified wallet holders, customers, or blockchain transactions.":
      "Esta cifra aproximada representa apoyo educativo y orientación práctica. No representa usuarios de la dApp de CeloHT, titulares verificados de billeteras, clientes ni transacciones blockchain.",
    "Informal cash reception was an arrangement involving participating community members and local conditions. It was not an official cash-out service operated by CeloHT, Valora, or MiniPay. It should not be described as guaranteed, institutionally operated, or independently verified.":
      "La recepción informal de efectivo fue un acuerdo que involucró a participantes comunitarios y condiciones locales. No fue un servicio oficial de retiro operado por CeloHT, Valora o MiniPay. No debe describirse como garantizado, operado institucionalmente ni verificado independientemente.",
    "We moved our primary dApp development directly toward Celo Sepolia Testnet, the only network currently configured in the application. Our public dApp is https://app.celoht.com/; the configured network is Celo Sepolia Testnet, Chain ID 11142220. A reachable interface and network selection do not establish that every user workflow is operational.":
      "Orientamos directamente el desarrollo de nuestra dApp principal hacia Celo Sepolia Testnet, la única red configurada actualmente en la aplicación. Nuestra dApp pública es https://app.celoht.com/; la red configurada es Celo Sepolia Testnet, Chain ID 11142220. Que la interfaz esté disponible y la red seleccionada no demuestra que todos los flujos de usuario estén operativos.",
    "The official dApp is https://app.celoht.com/. The target network is Celo Sepolia Testnet, Chain ID 11142220.":
      "La dApp oficial es https://app.celoht.com/. La red objetivo es Celo Sepolia Testnet, ID de cadena 11142220.",
    "CeloHT Academy supports five language options: Haitian Creole, English, Spanish, French, and Brazilian Portuguese. Language-selector availability does not establish professional translation or academic approval.":
      "CeloHT Academy ofrece cinco opciones de idioma: criollo haitiano, inglés, español, francés y portugués brasileño. La disponibilidad de un selector de idioma no establece una traducción profesional ni una aprobación académica.",
    "Difficult operating conditions, insecurity, and displacement affected community participation. Backend reliability and the reported unavailable rateLimitStore require evidence-based follow-up before broader testing.":
      "Las difíciles condiciones operativas, la inseguridad y el desplazamiento afectaron la participación comunitaria. La fiabilidad del backend y el rateLimitStore reportado como no disponible requieren seguimiento basado en evidencias antes de ampliar las pruebas.",
    "The report body is available in English, French, Haitian Creole, Spanish, and Brazilian Portuguese. Technical terms and official names are preserved consistently across the supported languages.":
      "El cuerpo del informe está disponible en inglés, francés, criollo haitiano, español y portugués brasileño. Los términos técnicos y los nombres oficiales se mantienen de forma coherente en todos los idiomas compatibles.",
    "Canonical identity, mission, pillars, No Token Policy, founder role, governance hierarchy, and the distinction between planned and operational status.":
      "Identidad canónica, misión, pilares, Política de No Tokens, función del fundador, jerarquía de gobernanza y diferencia entre estado previsto y operativo.",
    "Published governance model: collective decision-making, proposal and decision distinction, and Founder status without unilateral authority.":
      "Modelo de gobernanza publicado: decisión colectiva, diferencia entre propuesta y decisión y condición de Fundador sin autoridad unilateral.",
    "Official Celo-HaiTi organization, flagship repository, website repository, dApp repository, and smart-contract repository references.":
      "Referencias de la organización oficial Celo-HaiTi, repositorio principal, repositorio del sitio, repositorio de la dApp y repositorio de contratos inteligentes.",
    "The website source proves static-export implementation and public documentation, while the external dApp repository is the evidence source for dApp and wallet functionality.":
      "El código del sitio demuestra una exportación estática y documentación pública, mientras que el repositorio externo de la dApp es la fuente de evidencia de sus funciones de billetera.",
    "December 19 record: 141 automated tests and 14 browser E2E tests passed; lint and TypeScript passed; custom-domain build passed.":
      "Registro del 19 de diciembre: 141 pruebas automatizadas y 14 pruebas E2E del navegador aprobadas; lint y TypeScript aprobados; compilación de dominio personalizado aprobada.",
    "December 20 Academy completion record: 148 automated tests passed; lint and TypeScript passed; custom-domain build passed; 93 static routes generated.":
      "Registro de avance de la Academia del 20 de diciembre: 148 pruebas automatizadas aprobadas; lint y TypeScript aprobados; compilación de dominio personalizado aprobada; 93 rutas estáticas generadas.",
    "Public dApp interface endpoint and Celo Sepolia Testnet configuration; Chain ID 11142220.":
      "Endpoint público de la interfaz de la dApp y configuración de Celo Sepolia Testnet; Chain ID 11142220.",
    "December 19 read-only network and contract bytecode checks. These do not establish wallet signing or state-changing transactions.":
      "Comprobaciones de lectura de la red y bytecode de contratos del 19 de diciembre. No establecen firma de billetera ni transacciones que cambian estado.",
    "The 472 guidance/accompaniment figure is a community reporting estimate. It excludes dApp users, verified wallet holders, customers, and transactions.":
      "La cifra de 472 orientaciones o acompañamientos es una estimación comunitaria. Excluye usuarios de la dApp, titulares verificados de billeteras, clientes y transacciones.",
    "Initial cohort: 38 participants (23 Haiti, 15 diaspora). Year-end active contributors: 9 (1 Haiti, 1 Brazil, 3 Chile, 4 United States). Participation was voluntary and unpaid.":
      "Cohorte inicial: 38 participantes (23 Haití, 15 diáspora). Colaboradores activos de fin de año: 9 (1 Haití, 1 Brasil, 3 Chile, 4 Estados Unidos). La participación fue voluntaria y no remunerada.",
    "April 12, 2027 planting activity is a future planned milestone, not a completed 2026 activity.":
      "La actividad de plantación del 12 de abril de 2027 es un hito futuro planificado, no una actividad completada en 2026.",
    "December 20 audit: 60 courses, 12 categories, 3,640 lesson positions per language, and 18,200 language-position entries. None of the 60 courses passed the complete publication audit.":
      "Auditoría del 20 de diciembre: 60 cursos, 12 categorías, 3.640 posiciones de lecciones por idioma y 18.200 entradas idioma-posición. Ninguno de los 60 cursos aprobó la auditoría completa de publicación.",
    "Five language options are recorded as supported, but the audit recorded no course declaring complete professional translation or professional review and no academically approved and published lesson pages.":
      "Se registran cinco opciones de idioma, pero la auditoría no registra ningún curso con traducción profesional completa o revisión profesional, ni páginas de lecciones aprobadas académicamente y publicadas.",
    "FreClean is identified as Strategic Collaborator (Prospective) in the applicable partnership classification. No public Partnership Registry change is represented as evidence of an upgrade, and we report no executed agreement or committed funding.":
      "FreClean está clasificada como colaboradora estratégica prospectiva. Ningún cambio en el Registro público de alianzas confirma un cambio de categoría, y no declaramos acuerdos firmados ni financiación comprometida.",
    "FreClean is an independent Haiti-based cleaning services and household-care products business founded in Léogâne on April 16, 2025.":
      "FreClean es un negocio haitiano independiente de servicios de limpieza y productos para el cuidado del hogar, fundado en Léogâne el 16 de abril de 2025.",
    "The 2027 roadmap remains conditional: dApp reliability, backend follow-up, Sepolia verification, Academy review, responsible Agent Network development, and Léogâne reforestation work.":
      "La hoja de ruta 2027 sigue siendo condicionada: fiabilidad de la dApp, seguimiento del backend, verificación en Sepolia, revisión de la Academia, desarrollo responsable de la Red de agentes y trabajo de reforestación en Léogâne.",
    "The December 19, 2026 technical audit separately recorded 141 automated tests passed, 14 browser E2E tests passed, lint and TypeScript checks passed, a custom-domain build passed, the dApp endpoint returned HTTP 200, Celo Sepolia Chain ID verification, and deployed contract bytecode checks.":
      "La auditoría técnica del 19 de diciembre de 2026 registró por separado 141 pruebas automatizadas aprobadas, 14 pruebas E2E del navegador aprobadas, controles lint y TypeScript aprobados, una compilación de dominio personalizado aprobada, respuesta HTTP 200 del endpoint de la dApp, verificación del Chain ID de Celo Sepolia y comprobaciones del bytecode de contratos desplegados.",
    "The December 20, 2026 Academy completion record separately recorded 148 automated tests passed, lint and TypeScript checks passed, a custom-domain build passed, and 93 static routes generated. The 141 and 148-test records are not one combined suite.":
      "El registro de avance de la Academia del 20 de diciembre de 2026 registró por separado 148 pruebas automatizadas aprobadas, controles lint y TypeScript aprobados, una compilación de dominio personalizado aprobada y 93 rutas estáticas generadas. Los registros de 141 y 148 pruebas no forman una única suite.",
    "These checks establish interface availability and selected build, test, network-read, or bytecode results only. They do not independently prove wallet signing, state-changing transactions, live database persistence, complete RLS verification, backend reliability, certificate issuance, or mainnet readiness. CeloHT has no verified Mainnet deployment; any future deployment depends on verified deployment metadata, security review, and required operational approvals.":
      "Estas comprobaciones verifican únicamente la disponibilidad de la interfaz y ciertos resultados de compilación, pruebas, lectura de red o bytecode. No demuestran firma de billetera, transacciones que cambian el estado, persistencia de datos, fiabilidad completa del backend ni emisión de certificados. No existe un despliegue de CeloHT en Mainnet verificado; cualquier despliegue futuro dependerá de metadatos de despliegue verificados, una revisión de seguridad y las aprobaciones operativas necesarias.",
    "Backend/API HTTP 503 was reported on December 19 due to an unavailable rateLimitStore. This report does not claim that the issue remains unresolved or was fixed on December 28 without current live-service or repository evidence.":
      "Se informó HTTP 503 en Backend/API el 19 de diciembre por un rateLimitStore no disponible. Este informe no afirma que el problema permanezca sin resolver ni que fue corregido el 28 de diciembre sin evidencia actual del servicio o del repositorio.",
    "The December 20 audit recorded 60 courses, 12 categories, 3,640 lesson positions per language, and 18,200 language-position entries across five languages. These are course and lesson positions, not 18,200 completed, reviewed, or published lessons.":
      "La auditoría del 20 de diciembre registró 60 cursos, 12 categorías, 3.640 posiciones de lecciones por idioma y 18.200 entradas idioma-posición en cinco idiomas. Son posiciones de cursos y lecciones, no 18.200 lecciones completadas, revisadas o publicadas.",
    "The audit found 0 of 60 courses passing the complete content publication audit, 0 courses declaring complete professional translation, 0 courses declaring professional review, and 0 academically approved and published lesson pages. Generated or fallback content was present; all course records remain in_review and not_reviewed.":
      "La auditoría encontró que 0 de 60 cursos superaron la revisión completa de publicación, que 0 declararon traducción profesional completa o revisión profesional y que no había páginas de lecciones aprobadas académicamente y publicadas. Había contenido generado o de respaldo; todos los registros de cursos siguen en_review y not_reviewed.",
    "Technical development and academic/content readiness are separate dimensions. Draft lesson outlines and generated or fallback material are not completed academic content. Content validation, professional translation, and academic review remain ahead; we do not claim certificate issuance or an operational certificate system.":
      "El desarrollo técnico y la preparación académica o editorial son aspectos distintos. Los esquemas de lecciones en borrador y el material generado o de respaldo no son contenido académico terminado. Aún faltan la validación del contenido, la traducción profesional y la revisión académica; no afirmamos que se emitan certificados ni que exista un sistema operativo de certificación.",
    "Technical records show 148 automated tests passed and 93 static routes generated on December 20. This is separate from the December 19 dApp verification record.":
      "Los registros técnicos muestran 148 pruebas automatizadas aprobadas y 93 rutas estáticas generadas el 20 de diciembre. Esto es independiente del registro de verificación de la dApp del 19 de diciembre.",
    "The year reinforced the need to distinguish informal community accompaniment from formal financial or infrastructure operations, and to avoid treating testnet interface checks or automated tests as proof of database persistence, signing, transactions, or mainnet readiness.":
      "El año reforzó la necesidad de distinguir el acompañamiento comunitario informal de las operaciones financieras o infraestructura formales, y de evitar considerar las verificaciones de interfaz del testnet o las pruebas automatizadas como prueba de persistencia en base de datos, firma, transacciones o preparación para mainnet.",
    "CeloHT reports completed activity, existing infrastructure, community engagement, technical testing, ongoing development, and future objectives separately. Public claims identify evidence and status.":
      "CeloHT presenta por separado las actividades completadas, las infraestructuras existentes, la participación comunitaria, las pruebas técnicas, el desarrollo en curso y los objetivos futuros. Las afirmaciones públicas indican la evidencia y el estado.",
    "The published governance framework distinguishes proposal, public review, collective decision, documented outcome, and implementation. Johnny Dubic is permanently recognized as Founder, not CEO. Founder recognition does not create ownership, voting rights, a Governance Council seat, veto power, or unilateral authority.":
      "El marco de gobernanza publicado distingue propuesta, revisión pública, decisión colectiva, resultado documentado e implementación. Johnny Dubic es reconocido permanentemente como Fundador, no como CEO. Ese reconocimiento no crea propiedad, derechos de voto, un puesto en el Consejo de Gobernanza, poder de veto ni autoridad unilateral.",
    "The Governance Council is not assumed to be formally constituted from this report alone. Any council or other governance authority must derive from the published collective process.":
      "Este informe no presume que el Consejo de Gobernanza esté formalmente constituido. Cualquier consejo o autoridad debe derivar del proceso colectivo publicado.",
    "CeloHT plans to continue developing the Agent Network, supporting the Léogâne reforestation pilot, addressing irrigation and water access, seeking institutional and financial partnerships, and improving transparency and impact measurement.":
      "CeloHT planea continuar desarrollando la Red de agentes, apoyar el piloto de reforestación de Léogâne, mejorar el riego y el acceso al agua, buscar alianzas institucionales y financieras, y fortalecer la transparencia y la medición del impacto.",
    "These priorities are planned activities, not completed 2026 achievements.":
      "Estas prioridades son actividades previstas, no logros completados de 2026.",
    "The relationship between CeloHT and FreClean represents an opportunity to connect open-source digital infrastructure with practical commercial activity, including digital payment access, technology integration, and entrepreneurship. FreClean maintains its own business identity, operations, and roadmap; it is not our subsidiary or department.":
      "Exploramos una posible conexión entre la infraestructura digital de código abierto y la actividad comercial de FreClean, incluido el acceso a pagos digitales, la integración tecnológica y el emprendimiento. La posibilidad sigue en evaluación; FreClean conserva su identidad, operaciones y hoja de ruta independientes, y no es nuestra filial ni nuestro departamento.",
    "No partnership or funding is inferred from an opportunity. Existing or future collaboration is identified only where supported by documented approval and public registry evidence.":
      "No se infiere ninguna alianza ni financiación a partir de una oportunidad. Toda colaboración existente o futura se identifica únicamente cuando cuenta con aprobación documentada y evidencia del registro público.",
    "In 2026, we expanded our course catalog, maintained our Léogâne reforestation foundation, supported community access to digital tools, and advanced dApp development toward Sepolia. We enter 2027 with the work ahead clearly in view.":
      "En 2026, ampliamos nuestro catálogo de cursos, mantuvimos la base de reforestación en Léogâne, apoyamos el acceso comunitario a herramientas digitales e impulsamos el desarrollo de la dApp hacia Sepolia. Iniciamos 2027 con claridad sobre el trabajo pendiente.",
    "The 2027 objective is to improve the quality and verifiability of our work while strengthening local trust and institutional relationships, not to imply immediate scale or operational maturity.":
      "En 2027, buscamos mejorar la calidad y verificabilidad de nuestro trabajo y fortalecer la confianza local y las relaciones institucionales, sin dar a entender que ya alcanzamos una escala amplia o madurez operativa.",
    "This register identifies the public or repository evidence available for the report as of December 28, 2026. “Verified public evidence” means a public source can support the statement; “verified repository evidence” means it is supported by this repository or its cited source; “self-reported / internal record” means the report is based on a statement or record that has not been independently published through a public audit source.":
      "Este registro identifica la evidencia pública o del repositorio disponible para el informe al 28 de diciembre de 2026. “Evidencia pública verificada” significa que una fuente pública puede respaldar la afirmación; “evidencia verificada del repositorio” significa que está respaldada por este repositorio o por su fuente citada; “informe propio / registro interno” significa que se basa en una declaración o registro no publicado independientemente mediante una fuente pública de auditoría.",
    "Absence from this register does not prove that an activity or capability does not exist. It means the report does not claim it as independently verified.":
      "La ausencia de este registro no demuestra que una actividad o capacidad no exista. Significa que el informe no la presenta como verificada independientemente.",
    "As of December 28, 2026, we are reporting completed and documented activities separately from work in progress, technical testing, and future plans.":
      "Al 28 de diciembre de 2026, presentamos por separado las actividades completadas y documentadas, el trabajo en curso, las pruebas técnicas y los planes futuros.",
    "In 2026, we worked across our three pillars: Education, Agent Network, and Reforestation. We developed our Academy catalog, provided community guidance, maintained our existing tree nursery in Léogâne, and continued dApp development and testing. This work does not establish fully scaled operations or independently measured impact.":
      "En 2026, trabajamos en nuestros tres pilares: Educación, Red de Agentes y Reforestación. Desarrollamos el catálogo de nuestra Academia, orientamos a la comunidad, mantuvimos nuestro vivero existente en Léogâne y continuamos el desarrollo y las pruebas de la dApp. Este trabajo no demuestra operaciones a gran escala ni un impacto medido de forma independiente.",
    "Our three pillars, Education, Agent Network, and Reforestation, continue to guide our work. We distinguish documented results from ongoing work and future objectives.":
      "Nuestros tres pilares, Educación, Red de Agentes y Reforestación, siguen guiando nuestro trabajo. Distinguimos los resultados documentados del trabajo en curso y de los objetivos futuros.",
    "Celo-HaiTi is our official organization name, and CeloHT is our project. We are an open-source, Haiti-rooted initiative in the Celo ecosystem.":
      "Celo-HaiTi es el nombre oficial de nuestra organización y CeloHT es nuestro proyecto. Somos una iniciativa de código abierto arraigada en Haití y parte del ecosistema Celo.",
    "Our work brings together blockchain education and digital literacy, financial inclusion and digital payment access, community support through our Agent Network, entrepreneurship, and environmental sustainability and reforestation.":
      "Nuestro trabajo reúne educación sobre blockchain y alfabetización digital, inclusión financiera y acceso a pagos digitales, apoyo comunitario mediante nuestra Red de Agentes, emprendimiento, sostenibilidad ambiental y reforestación.",
    "Official links: Website https://celoht.com/; dApp https://app.celoht.com/; GitHub https://github.com/Celo-HaiTi; Medium article https://medium.com/@celoht3/celoht-2026-year-end-report-7dd1a3c8a4e3; Contact hello@celoht.com.":
      "Enlaces oficiales: sitio web https://celoht.com/; dApp https://app.celoht.com/; GitHub https://github.com/Celo-HaiTi; artículo de Medium https://medium.com/@celoht3/celoht-2026-year-end-report-7dd1a3c8a4e3; contacto hello@celoht.com.",
    "We prioritize practical, community-centered access to financial knowledge and digital tools. We distinguish education, participation, testing, and verified outcomes.":
      "Priorizamos el acceso práctico y centrado en la comunidad al conocimiento financiero y las herramientas digitales. Distinguimos la educación, la participación, las pruebas y los resultados verificados.",
    "We focus on responsible community education, digital-literacy support, a voluntary community support network, a Léogâne reforestation pilot, transparent technical testing, and evidence-based reporting.":
      "Nos enfocamos en la educación comunitaria responsable, el apoyo a la alfabetización digital, una red voluntaria de apoyo comunitario, un proyecto piloto de reforestación en Léogâne, pruebas técnicas transparentes e informes basados en evidencias.",
    "We used education as an entry point for community support. Our guidance covered financial literacy, digital wallets and their security, peer-to-peer transfers, family remittances, and responsible use of digital payment tools.":
      "Utilizamos la educación como punto de partida para apoyar a la comunidad. Nuestra orientación abarcó alfabetización financiera, monederos digitales y su seguridad, transferencias entre pares, remesas familiares y uso responsable de herramientas de pago digital.",
    "Our community education is not academic accreditation. We have developed the Academy catalog, while course content, professional translation, and academic review still require substantial work.":
      "Nuestra educación comunitaria no equivale a una acreditación académica. Hemos desarrollado el catálogo de la Academia, pero aún queda mucho trabajo en los contenidos, la traducción profesional y la revisión académica de los cursos.",
    "Tree Nursery": "Vivero de árboles",
    "Palmiste-à-Vin Pilot Project": "Proyecto piloto de Palmiste-à-Vin",
    "Our reforestation pilot is located in the Fifth Section of Palmiste-à-Vin, Léogâne, Haiti. Through this pilot, we are working toward environmental sustainability and local community development; we do not claim that the entire area has been restored.":
      "Nuestro proyecto piloto de reforestación se encuentra en la Quinta Sección de Palmiste-à-Vin, Léogâne, Haití. Con este proyecto contribuimos a la sostenibilidad ambiental y al desarrollo comunitario local; no afirmamos que se haya restaurado toda la zona.",
    "Irrigation and Support for Local Farmers":
      "Riego y apoyo a agricultores locales",
    "We are seeking financial support to develop an irrigation project connected to our reforestation initiative. We intend for it to facilitate planting, help maintain planted areas, improve water access, and support local farmers in Palmiste-à-Vin, linking reforestation, agriculture, and community development. Irrigation infrastructure is not yet installed or operational.":
      "Buscamos apoyo financiero para desarrollar un proyecto de riego vinculado a nuestra iniciativa de reforestación. Esperamos que facilite la plantación, ayude a mantener las zonas plantadas, mejore el acceso al agua y apoye a los agricultores locales de Palmiste-à-Vin, conectando reforestación, agricultura y desarrollo comunitario. La infraestructura de riego aún no está instalada ni operativa.",
    "2027 Planting Plans": "Planes de plantación para 2027",
    "We plan a planting activity for April 12, 2027. Our objective throughout 2027 is to continue planting activities; these are plans, not completed achievements.":
      "Tenemos prevista una actividad de plantación para el 12 de abril de 2027. Nuestro objetivo es continuar plantando durante todo 2027; son planes, no logros ya completados.",
    "We will report environmental totals and outcomes when records are available to support them.":
      "Informaremos sobre totales y resultados ambientales cuando existan registros que los respalden.",
    "In our community reporting, we estimate that approximately 472 people received guidance or assistance related to Valora and MiniPay, digital wallets, peer-to-peer transfers, family remittances, digital payment access, and informal local cash-reception practices.":
      "En nuestros informes comunitarios estimamos que aproximadamente 472 personas recibieron orientación o asistencia relacionada con Valora y MiniPay, monederos digitales, transferencias entre pares, remesas familiares, acceso a pagos digitales y prácticas locales informales de recepción de efectivo.",
    "We use this approximate figure to describe educational support and practical guidance, not CeloHT dApp users, verified wallet holders, customers, or blockchain transactions.":
      "Utilizamos esta cifra aproximada para describir el apoyo educativo y la orientación práctica; no representa usuarios de la dApp de CeloHT, titulares verificados de monederos, clientes ni transacciones en blockchain.",
    "Informal cash reception involved participating community members and local conditions. We did not operate it as an official cash-out service, and we do not describe it as guaranteed or independently verified.":
      "La recepción informal de efectivo dependía de los miembros participantes de la comunidad y de las condiciones locales. No la operamos como un servicio oficial de retiro ni la presentamos como garantizada o verificada de forma independiente.",
    "We faced difficult operating conditions and insecurity in Haiti, which constrained safe in-person support and participation. We also identified backend reliability and a reported unavailable rateLimitStore as items requiring evidence-based follow-up before broader testing.":
      "Afrontamos condiciones operativas difíciles e inseguridad en Haití, que limitaron el apoyo presencial seguro y la participación. También identificamos la fiabilidad del backend y el rateLimitStore reportado como no disponible como asuntos que requieren seguimiento basado en evidencias antes de ampliar las pruebas.",
    "We learned to distinguish informal community support from formal financial or infrastructure operations, and not to treat testnet interface checks or automated tests as proof of database persistence, signing, transactions, or mainnet readiness.":
      "Aprendimos a distinguir el apoyo comunitario informal de las operaciones financieras o de infraestructura formales, y a no considerar las comprobaciones de interfaz en testnet ni las pruebas automatizadas como prueba de persistencia en la base de datos, firmas, transacciones o preparación para mainnet.",
    "We report completed activities, existing resources, community engagement, technical testing, ongoing development, and future objectives separately. We identify the evidence and status behind our public claims.":
      "Presentamos por separado las actividades completadas, los recursos existentes, la participación comunitaria, las pruebas técnicas, el desarrollo en curso y los objetivos futuros. Indicamos las evidencias y el estado que respaldan nuestras declaraciones públicas.",
    "We follow our published governance framework, which distinguishes proposals, public review, collective decisions, documented outcomes, and implementation. Johnny Dubic is recognized as our Founder; this recognition does not create ownership, voting rights, a Governance Council seat, veto power, or unilateral authority.":
      "Seguimos nuestro marco de gobernanza publicado, que distingue propuestas, revisión pública, decisiones colectivas, resultados documentados e implementación. Johnny Dubic es reconocido como nuestro Fundador; este reconocimiento no le otorga propiedad, derechos de voto, un puesto en el Consejo de Gobernanza, poder de veto ni autoridad unilateral.",
    "We do not treat this report alone as proof that a Governance Council has been formally constituted. Any governance authority must follow the published collective process.":
      "No consideramos que este informe, por sí solo, demuestre que se haya constituido formalmente un Consejo de Gobernanza. Toda autoridad de gobernanza debe derivarse del proceso colectivo publicado.",
    "We provide this report in English, French, Haitian Creole, Spanish, and Brazilian Portuguese. The course titles in our catalog remain in English pending professional translation review.":
      "Presentamos este informe en inglés, francés, criollo haitiano, español y portugués brasileño. Los títulos de los cursos de nuestro catálogo permanecen en inglés a la espera de una revisión profesional de su traducción.",
    "We plan to improve dApp reliability, verify current backend status, advance Sepolia checks, improve Academy content quality, complete professional linguistic and academic review, and expand responsible community testing.":
      "Planeamos mejorar la fiabilidad de la dApp, verificar el estado actual del backend, avanzar las comprobaciones en Sepolia, mejorar la calidad del contenido de la Academia, completar la revisión lingüística profesional y la revisión académica, y ampliar las pruebas comunitarias responsables.",
    "We plan to continue developing the Agent Network when security conditions and practical resources allow, support the Palmiste-à-Vin reforestation pilot, seek financial support for irrigation and local farmers, and improve transparency and impact measurement.":
      "Planeamos seguir desarrollando la Red de Agentes cuando las condiciones de seguridad y los recursos prácticos lo permitan, apoyar el proyecto piloto de reforestación de Palmiste-à-Vin, buscar apoyo financiero para el riego y los agricultores locales, y mejorar la transparencia y la medición del impacto.",
    "These are our planned activities, not achievements completed in 2026.":
      "Estas son actividades previstas, no logros completados en 2026.",
    "We use this register to identify public and repository evidence available as of December 28, 2026. We distinguish verifiable public sources, evidence in this repository or cited sources, and internal records that have not been independently published.":
      "Utilizamos este registro para identificar las evidencias públicas y de repositorios disponibles al 28 de diciembre de 2026. Distinguimos las fuentes públicas verificables, las evidencias de este repositorio o de las fuentes citadas y los registros internos que no se han publicado de forma independiente.",
    "If an item is absent from this register, we are not claiming it as independently verified; that absence does not prove that the activity or capability does not exist.":
      "Si un elemento no aparece en este registro, no lo presentamos como verificado de forma independiente; su ausencia no demuestra que la actividad o capacidad no exista.",
    "CANONICAL_TRUTH.md": "CANONICAL_TRUTH.md",
    "Official Celo-HaiTi governance policy":
      "Política oficial de gobernanza de Celo-HaiTi",
    "Celo-HaiTi GitHub organization": "Organización de Celo-HaiTi en GitHub",
    "celoht-dapp": "celoht-dapp",
    "Official dApp": "dApp oficial",
    "Our nursery was established and documented in June 2026. The original photographs show seedlings and prepared planting areas and are presented directly below the Tree Nursery subsection.":
      "Nuestro vivero se estableció y documentó en junio de 2026. Las fotografías originales muestran plántulas y áreas preparadas para plantar, y aparecen justo debajo de la subsección Vivero de árboles.",
    "Our pilot is in the Fifth Section of Palmiste-à-Vin. We are seeking financial support for irrigation intended to facilitate planting, water access, and support for local farmers.":
      "Nuestro proyecto piloto está en la Quinta Sección de Palmiste-à-Vin. Buscamos apoyo financiero para el riego, destinado a facilitar la plantación, el acceso al agua y el apoyo a los agricultores locales.",
    "We plan a planting activity on April 12, 2027 and aim to continue planting throughout 2027; these plans are not completed 2026 activities.":
      "Planeamos una actividad de plantación para el 12 de abril de 2027 y aspiramos a continuar plantando durante todo 2027; estos planes no son actividades completadas en 2026.",
    "Our source catalog contains 60 course entries across 12 categories. The audit recorded 3,640 lesson positions per language and 18,200 language-position entries across five languages; no course passed the complete content publication audit.":
      "Nuestro catálogo fuente contiene 60 cursos en 12 categorías. La auditoría registró 3.640 posiciones de lección por idioma y 18.200 entradas de idioma y posición en cinco idiomas; ningún curso superó la auditoría completa de publicación de contenido.",
    "Academy course catalog source":
      "Fuente del catálogo de cursos de la Academia",
    "All 60 catalog entries are in_review and not_reviewed. The audit recorded no complete professional translations, professional reviews, or academically approved and published lesson pages.":
      "Las 60 entradas del catálogo tienen los estados in_review y not_reviewed. La auditoría no registró traducciones profesionales completas, revisiones profesionales ni páginas de lecciones aprobadas académicamente y publicadas.",
    "FreClean is an independent business and a prospective strategic collaborator. We claim no executed partnership agreement or committed funding.":
      "FreClean es un negocio independiente y un posible colaborador estratégico. No afirmamos que exista un acuerdo de colaboración firmado ni financiación comprometida.",
    "CeloHT partnerships policy": "Política de alianzas de CeloHT",
    "FreClean official website": "Sitio oficial de FreClean",
    "CeloHT roadmap": "Hoja de ruta de CeloHT",
  },
  pt: {
    "In 2026, we assembled a 60-entry Academy catalog, offered guidance on digital financial tools to an estimated 472 people, advanced our primary dApp toward Celo Sepolia, and built on a tree nursery documented in Léogâne on June 11. Insecurity in Haiti and unfinished content and backend work shaped what we could deliver. In 2027, we intend to strengthen the Academy, support safer community activity, and seek resources for irrigation and planting in Palmiste-à-Vin.":
      "Em 2026, organizamos um catálogo da Academia com 60 cursos, orientamos cerca de 472 pessoas sobre ferramentas financeiras digitais, avançamos nossa dApp principal em direção à Celo Sepolia e nos apoiamos em um viveiro documentado em Léogâne em 11 de junho. A insegurança no Haiti e o trabalho pendente de conteúdo e backend influenciaram o que conseguimos realizar. Em 2027, queremos fortalecer a Academia, apoiar atividades comunitárias mais seguras e buscar recursos para irrigação e plantio em Palmiste-à-Vin.",
    "We follow a No Token Policy and do not issue a CeloHT token. CELO is the Celo network's native asset, used for network gas and Celo governance. That role does not make CELO a CeloHT asset or change our policy.":
      "Seguimos uma política de não emissão de tokens e não emitimos um token CeloHT. CELO é o ativo nativo da rede Celo, usado para o gas da rede e a governança da Celo. Essa função não torna CELO um ativo da CeloHT nem altera nossa política.",
    "Education remained an entry point for our community work. We helped people build financial literacy, understand digital wallets and their security, and navigate transfers, family remittances, and digital payment tools.":
      "A educação continuou sendo uma porta de entrada para nosso trabalho comunitário. Ajudamos pessoas a ampliar seus conhecimentos financeiros, compreender carteiras digitais e sua segurança, e utilizar transferências, remessas familiares e ferramentas de pagamento digital.",
    "Our Academy catalog is a broader educational foundation, not a finished program. Its course content still needs substantive development, professional language review, and academic review.":
      "O catálogo da nossa Academia é uma base educacional mais ampla, não um programa concluído. O conteúdo dos cursos ainda precisa de desenvolvimento substancial, revisão linguística profissional e avaliação acadêmica.",
    "The initial cohort and year-end active count describe different stages. Insecurity, violence, and displacement made travel and field coordination difficult and disrupted sustained contact with communities. These conditions limited our ability to support agents, expand coverage, and carry out planned in-person work. The nine year-end contributors show the initiative continued, but the network remained small; we intend to develop it further when conditions and practical resources allow.":
      "A turma inicial e o número de colaboradores ativos no fim do ano representam etapas diferentes. A insegurança, a violência e os deslocamentos dificultaram as viagens e a coordenação em campo, além de interromperem o contato contínuo com as comunidades. Essas condições limitaram nossa capacidade de apoiar agentes, ampliar a cobertura e realizar atividades presenciais planejadas. Os nove colaboradores ativos no fim do ano mostram que a iniciativa continuou, mas a rede permaneceu pequena. Queremos desenvolvê-la quando as condições e os recursos práticos permitirem.",
    "By June 11, 2026, we had established the Léogâne tree nursery and documented seedlings and prepared planting areas. These four photographs show the existing resource that gives our reforestation pilot a practical starting point, with local communities and agricultural stakeholders involved.":
      "Em 11 de junho de 2026, o viveiro de Léogâne já estava estabelecido, e documentamos as mudas e as áreas preparadas para o plantio. Estas quatro fotografias mostram o recurso existente que oferece um ponto de partida prático para nosso projeto-piloto de reflorestamento, com a participação de comunidades locais e atores agrícolas.",
    "Our pilot is in the Fifth Communal Section of Palmiste-à-Vin, Léogâne, Haiti. We see this as a locally rooted effort that connects environmental sustainability with community development.":
      "Nosso projeto-piloto está na Quinta Seção Comunal de Palmiste-à-Vin, Léogâne, Haiti. É um esforço enraizado localmente que conecta sustentabilidade ambiental e desenvolvimento comunitário.",
    "Irrigation is one of the practical needs ahead. We are seeking financial support for a project that would help us plant and care for planted areas, improve water access, and support farmers in Palmiste-à-Vin. Linking reforestation with agriculture is central to the pilot, but no irrigation infrastructure has been installed or brought into operation.":
      "A irrigação é uma das necessidades práticas que temos pela frente. Buscamos apoio financeiro para um projeto que ajudaria no plantio e no cuidado das áreas plantadas, melhoraria o acesso à água e apoiaria agricultores em Palmiste-à-Vin. A conexão entre reflorestamento e agricultura é central para o projeto-piloto, mas nenhuma infraestrutura de irrigação foi instalada ou entrou em operação.",
    "We are planning a planting activity for April 12, 2027, and our objective is to continue planting throughout the year. These are plans for 2027, not work completed in 2026.":
      "Estamos planejando uma atividade de plantio para 12 de abril de 2027 e nosso objetivo é continuar plantando ao longo do ano. São planos para 2027, não trabalhos concluídos em 2026.",
    "Our internal community reporting estimates that about 472 people received guidance or assistance with Valora and MiniPay, digital wallet use and security, peer-to-peer transfers, family remittances, and access to digital payments. This estimate describes community assistance, not unique dApp users, verified wallets, customers, or transactions.":
      "Nossos registros comunitários internos estimam que cerca de 472 pessoas receberam orientação ou assistência sobre Valora e MiniPay, uso e segurança de carteiras digitais, transferências entre pessoas, remessas familiares e acesso a pagamentos digitais. Essa estimativa descreve assistência comunitária, não usuários únicos da dApp, carteiras verificadas, clientes ou transações.",
    "Some cash-reception arrangements depended on participating community members and local circumstances. CeloHT did not operate an official or guaranteed cash-out service.":
      "Alguns arranjos para recebimento de dinheiro em espécie dependiam dos membros participantes da comunidade e das condições locais. A CeloHT não operava um serviço oficial ou garantido de saque em dinheiro.",
    "We directed the primary dApp toward Celo Sepolia Testnet, the only network configured in the application. On December 19, read-only checks returned Chain ID 11142220 and found bytecode for five configured contracts, while the public endpoint returned HTTP 200. These results confirm network selection, endpoint availability, and contract code, not wallet signing or transaction execution.":
      "Direcionamos a dApp principal para a Celo Sepolia Testnet, a única rede configurada no aplicativo. Em 19 de dezembro, verificações somente de leitura retornaram o Chain ID 11142220 e encontraram bytecode de cinco contratos configurados, enquanto o endpoint público retornou HTTP 200. Esses resultados confirmam a seleção da rede, a disponibilidade do endpoint e o código dos contratos, não a assinatura de carteiras nem a execução de transações.",
    "The December 19 source validation passed 141 automated tests and 14 browser E2E tests, alongside lint, TypeScript, and custom-domain build checks. The separate December 20 Academy run passed 148 automated tests and 14 E2E tests and generated 93 static routes. These are results from two distinct runs, not a combined count.":
      "A validação do código-fonte de 19 de dezembro passou em 141 testes automatizados e 14 testes E2E no navegador, além das verificações de lint, TypeScript e build para o domínio personalizado. A execução separada da Academia em 20 de dezembro passou em 148 testes automatizados e 14 testes E2E e gerou 93 rotas estáticas. São resultados de duas execuções distintas, não um total combinado.",
    "The backend health check returned HTTP 503 on December 19 because rateLimitStore was unavailable, blocking verification of backend-dependent flows. We have no verified mainnet deployment. Wallet signing, state-changing transactions, certificate issuance, and persistent student records were not independently verified in these audits.":
      "A verificação de saúde do backend retornou HTTP 503 em 19 de dezembro porque rateLimitStore estava indisponível, impedindo a verificação de fluxos dependentes do backend. Não temos um deploy na mainnet verificado. Essas auditorias não verificaram de forma independente a assinatura de carteiras, transações que alteram o estado, emissão de certificados nem registros persistentes de estudantes.",
    "Our catalog lists 60 courses across 12 categories, from financial literacy and digital payments to trading, blockchain, security, and entrepreneurship. The linked Academy provides the official course titles and descriptions.":
      "Nosso catálogo lista 60 cursos em 12 categorias, de educação financeira e pagamentos digitais a trading, blockchain, segurança e empreendedorismo. A Academia vinculada apresenta os títulos e as descrições oficiais dos cursos.",
    "View CeloHT Academy": "Conheça a Academia CeloHT",
    "Course catalog: 60 entries in 12 categories":
      "Catálogo de cursos: 60 cursos em 12 categorias",
    "We translate the course titles below for readers. The Academy's official source catalog remains in English; these translations do not mean the course content is complete, professionally reviewed, or academically approved.":
      "Traduzimos os títulos dos cursos abaixo para facilitar a leitura. Os títulos oficiais do catálogo de origem da Academia continuam em inglês. Essas traduções não significam que o conteúdo dos cursos esteja concluído, tenha passado por revisão profissional ou tenha sido aprovado academicamente.",
    "Trading Academy": "Academia de trading",
    "Cryptocurrency Academy": "Academia de criptomoedas",
    "Digital Finance and FinTech Academy":
      "Academia de finanças digitais e fintech",
    "Virtual Cards and Digital Payments Academy":
      "Academia de cartões virtuais e pagamentos digitais",
    "Financial Fraud and Ponzi Prevention Academy":
      "Academia de prevenção a fraudes financeiras e esquemas Ponzi",
    "Online Income and Digital Entrepreneurship Academy":
      "Academia de renda online e empreendedorismo digital",
    "Stock Market and Investment Academy":
      "Academia do mercado de ações e investimentos",
    "Crypto Security Academy": "Academia de segurança cripto",
    "Financial Literacy Academy": "Academia de educação financeira",
    "DeFi and Blockchain Academy": "Academia de DeFi e blockchain",
    "Financial Regulation and Compliance Academy":
      "Academia de regulação financeira e conformidade",
    "Advanced Financial Analysis Academy":
      "Academia de análise financeira avançada",
    "The December 20 audit recorded 3,640 lesson positions in each of five interface languages, Haitian Creole, English, Spanish, French, and Brazilian Portuguese, or 18,200 language-specific positions. These are catalog positions, not completed lessons. No course passed the complete content publication audit; no course declared complete professional translation or professional review; and no lesson page was academically approved and published. Generated or fallback content was also present.":
      "A auditoria de 20 de dezembro registrou 3.640 posições de aulas em cada um dos cinco idiomas da interface, crioulo haitiano, inglês, espanhol, francês e português brasileiro, totalizando 18.200 posições específicas por idioma. São posições do catálogo, não aulas concluídas. Nenhum curso passou pela auditoria completa de publicação de conteúdo; nenhum declarou tradução profissional completa ou revisão profissional; e nenhuma página de aula foi aprovada academicamente e publicada. Também havia conteúdo gerado ou de fallback.",
    "Our educational vision is a structured pathway through beginner, intermediate, advanced, and professional levels, supported by practical lessons, exercises, and assessments. We intend certificate eligibility to follow completion of all required levels. This is not yet a live credential: the catalog marks courses in_review and not_reviewed, marks certificates ineligible, and the audit did not verify end-to-end eligibility or issuance. Human content review and professional translation remain essential work.":
      "Nossa visão educacional é oferecer um percurso estruturado pelos níveis iniciante, intermediário, avançado e profissional, com aulas práticas, exercícios e avaliações. Prevemos que a elegibilidade para certificados dependa da conclusão de todos os níveis obrigatórios. Isso ainda não é uma credencial ativa: o catálogo marca os cursos como in_review e not_reviewed, indica que os certificados não são elegíveis e a auditoria não verificou a elegibilidade de ponta a ponta nem a emissão. A revisão humana do conteúdo e a tradução profissional continuam sendo trabalhos essenciais.",
    "Insecurity, violence, and displacement in Haiti affected our ability to work consistently on the ground. We also learned that an accessible interface and passing automated checks cannot replace safe field operations, reliable backend services, or human review of educational content.":
      "A insegurança, a violência e os deslocamentos no Haiti afetaram nossa capacidade de trabalhar continuamente em campo. Também aprendemos que uma interface acessível e testes automatizados aprovados não substituem operações de campo seguras, serviços de backend confiáveis ou revisão humana do conteúdo educacional.",
    "We distinguish what exists, what we tested, what remains in development, and what we plan to do. Our claims draw on public sources and identified internal records.":
      "Distinguimos o que existe, o que testamos, o que continua em desenvolvimento e o que planejamos fazer. Nossas afirmações se baseiam em fontes públicas e registros internos identificados.",
    "Our governance framework separates proposals from collective decisions. Johnny Dubic is recognized as Founder, a historical and institutional role that does not confer ownership or unilateral authority. We do not present a Governance Council as formally constituted without a public record confirming it.":
      "Nossa estrutura de governança distingue propostas de decisões coletivas. Johnny Dubic é reconhecido como Fundador, uma função histórica e institucional que não concede propriedade nem autoridade unilateral. Não apresentamos um Conselho de Governança como formalmente constituído sem um registro público que confirme isso.",
    "We publish this report in English, French, Haitian Creole, Spanish, and Brazilian Portuguese. We translate Academy course titles here for readers; the official source catalog remains in English.":
      "Publicamos este relatório em inglês, francês, crioulo haitiano, espanhol e português brasileiro. Traduzimos aqui os títulos dos cursos da Academia para facilitar a leitura; o catálogo oficial de origem continua em inglês.",
    "In 2027, we intend to improve dApp reliability, verify backend status, and advance Celo Sepolia checks. For the Academy, we plan to strengthen content and complete professional language and academic review before treating lessons as ready.":
      "Em 2027, queremos melhorar a confiabilidade da dApp, verificar o estado do backend e avançar nas verificações da Celo Sepolia. Para a Academia, planejamos fortalecer o conteúdo e concluir a revisão linguística profissional e acadêmica antes de considerar as aulas prontas.",
    "We also plan to support safer Agent Network activity, seek irrigation funding for the Palmiste-à-Vin pilot, and continue planting activity, beginning with the planned April 12 milestone. These priorities depend on security conditions and practical resources.":
      "Também planejamos apoiar atividades mais seguras da Rede de Agentes, buscar financiamento para irrigação do projeto-piloto de Palmiste-à-Vin e continuar o plantio, começando pelo marco planejado para 12 de abril. Essas prioridades dependem das condições de segurança e de recursos práticos.",
    "FreClean is the only organization identified in this report as a Strategic Collaborator (Prospective). We see potential for practical work around digital access, technology, entrepreneurship, and community initiatives, while respecting FreClean's independent identity, operations, and roadmap. It is not part of CeloHT.":
      "A FreClean é a única organização identificada neste relatório como colaboradora estratégica em potencial. Vemos oportunidades de trabalho prático em acesso digital, tecnologia, empreendedorismo e iniciativas comunitárias, respeitando a identidade, as operações e o roteiro independentes da FreClean. Ela não faz parte da CeloHT.",
    "The prospective classification does not mean an agreement has been signed. We have no executed agreement or committed funding to report.":
      "A classificação como potencial não significa que um acordo foi assinado. Não temos acordo executado ou financiamento comprometido a relatar.",
    "In 2026, we built foundations: a 60-course catalog, a small but continuing Agent Network, a dApp directed toward testnet, and a Léogâne nursery that gives our reforestation pilot a starting point. Insecurity, unfinished Academy review, and backend constraints limited what we could put into operation.":
      "Em 2026, construímos bases: um catálogo de 60 cursos, uma Rede de Agentes pequena mas atuante, uma dApp direcionada à testnet e um viveiro em Léogâne que oferece um ponto de partida para nosso projeto-piloto de reflorestamento. A insegurança, a revisão pendente da Academia e as limitações do backend restringiram o que conseguimos colocar em operação.",
    "Our next steps are to improve the quality and reliability of our work, continue community activity when it is safe, and seek the resources needed for irrigation and planting. We will report progress against evidence, not anticipated outcomes.":
      "Nossos próximos passos são melhorar a qualidade e a confiabilidade do nosso trabalho, continuar as atividades comunitárias quando for seguro e buscar os recursos necessários para irrigação e plantio. Relataremos avanços respaldados por evidências, não resultados previstos.",
    "The entries below connect key statements to public documentation, repository records, completed workflow runs, or internal records. Each entry identifies its source, date when available, and evidence status as of December 28, 2026.":
      "As entradas abaixo conectam afirmações importantes a documentação pública, registros de repositórios, execuções concluídas de workflows ou registros internos. Cada entrada identifica sua fonte, a data quando disponível e o status da evidência em 28 de dezembro de 2026.",
    "The nursery was documented on June 11, 2026. The four original photographs show seedlings and prepared planting areas and appear directly below the Tree Nursery subsection.":
      "O viveiro foi documentado em 11 de junho de 2026. As quatro fotografias originais mostram mudas e áreas preparadas para o plantio e aparecem logo abaixo da subseção Viveiro de árvores.",
    "Our pilot is in the Fifth Communal Section of Palmiste-à-Vin. We are seeking financial support for irrigation intended to facilitate planting, water access, and support for local farmers.":
      "Nosso projeto-piloto fica na Quinta Seção Comunal de Palmiste-à-Vin. Buscamos apoio financeiro para irrigação destinada a facilitar o plantio, o acesso à água e o apoio aos agricultores locais.",
    "01. Celo-HaiTi identity and No Token Policy":
      "01. Identidade da Celo-HaiTi e política sem token",
    "02. Governance and Founder role": "02. Governança e função do Fundador",
    "03. Official Celo-HaiTi repositories":
      "03. Repositórios oficiais da Celo-HaiTi",
    "04. dApp source and website records":
      "04. Fontes da dApp e registros do site",
    "05. December 19 technical validation":
      "05. Validação técnica de 19 de dezembro",
    "06. December 20 Academy build and test run":
      "06. Build e testes da Academia de 20 de dezembro",
    "07. Celo Sepolia network configuration":
      "07. Configuração da rede Celo Sepolia",
    "08. December 19 read-only network checks":
      "08. Verificações de rede somente leitura de 19 de dezembro",
    "09. Community assistance estimate":
      "09. Estimativa de assistência comunitária",
    "10. Agent Network cohort and year-end activity":
      "10. Turma da Rede de Agentes e atividade de fim de ano",
    "11. Léogâne nursery and original photographs":
      "11. Viveiro de Léogâne e fotografias originais",
    "12. Palmiste-à-Vin pilot and irrigation needs":
      "12. Projeto-piloto de Palmiste-à-Vin e necessidades de irrigação",
    "13. Planned April 2027 planting activity":
      "13. Atividade de plantio planejada para abril de 2027",
    "14. Academy catalog and lesson-position counts":
      "14. Catálogo da Academia e posições de aulas",
    "15. Academy academic and translation review":
      "15. Revisão acadêmica e tradução da Academia",
    "16. FreClean prospective collaboration status":
      "16. Status de colaboração potencial com a FreClean",
    "17. FreClean business profile and founding date":
      "17. Perfil e data de fundação da FreClean",
    "18. CeloHT future priorities": "18. Prioridades futuras da CeloHT",
    "December 19 automated workflow run":
      "Execução automatizada de 19 de dezembro",
    "December 19 source commit": "Commit de código-fonte de 19 de dezembro",
    "December 19 platform audit": "Auditoria da plataforma de 19 de dezembro",
    "December 20 automated workflow run":
      "Execução automatizada de 20 de dezembro",
    "December 20 source commit": "Commit de código-fonte de 20 de dezembro",
    "Academy completion report": "Relatório de conclusão da Academia",
    "dApp source repository": "Repositório do código-fonte da dApp",
    "Audit source commit": "Commit do código-fonte da auditoria",
    "Automated workflow run": "Execução automatizada do workflow",
    "Commit adding the four original photographs":
      "Commit que adicionou as quatro fotografias originais",
    "CeloHT reforestation documentation":
      "Documentação de reflorestamento da CeloHT",
    "CeloHT 2027 roadmap": "Roteiro da CeloHT para 2027",
    "December 20 Academy completion report":
      "Relatório de conclusão da Academia de 20 de dezembro",
    "December 20 Academy audit": "Auditoria da Academia de 20 de dezembro",
    "Academy audit source commit":
      "Commit do código-fonte da auditoria da Academia",
    "Academy automated workflow run":
      "Execução automatizada do workflow da Academia",
    "Internal community reporting through December 28, 2026":
      "Registros internos da comunidade até 28 de dezembro de 2026",
    "Year-end 2026 internal participation record":
      "Registro interno de participação do fim de 2026",
    "June 11, 2026": "11 de junho de 2026",
    "Planned for April 12, 2027": "Planejado para 12 de abril de 2027",
    "End of 2026": "Fim de 2026",
    "The official Celo-HaiTi GitHub organization links the website and dApp repositories; the dApp repository is the source for application and wallet functionality.":
      "A organização oficial Celo-HaiTi no GitHub vincula os repositórios do site e da dApp; o repositório da dApp é a fonte das funcionalidades do aplicativo e da carteira.",
    "Repository available as of December 28, 2026":
      "Repositório disponível em 28 de dezembro de 2026",
    "December 19, 2026": "19 de dezembro de 2026",
    "December 20, 2026": "20 de dezembro de 2026",
    "December 20 Academy run: 148 automated tests and 14 E2E tests passed; lint and TypeScript passed; custom-domain build passed; 93 static routes generated.":
      "Execução da Academia de 20 de dezembro: 148 testes automatizados e 14 testes E2E aprovados; lint e TypeScript aprovados; build do domínio personalizado aprovado; 93 rotas estáticas geradas.",
    "Our internal project records place the pilot in Palmiste-à-Vin and identify irrigation as a need. Public pillar documentation describes the reforestation program as being in the design and pilot phase.":
      "Nossos registros internos situam o projeto-piloto em Palmiste-à-Vin e identificam a irrigação como uma necessidade. A documentação pública do pilar descreve o programa de reflorestamento na fase de concepção e piloto.",
    "FreClean's official website describes its cleaning and household-care business and its roots in Léogâne. The April 16, 2025 founding date comes from CeloHT's internal record.":
      "O site oficial da FreClean descreve seus serviços de limpeza e produtos para cuidados domésticos, além de suas raízes em Léogâne. A data de fundação, 16 de abril de 2025, vem de um registro interno da CeloHT.",
    "April 16, 2025": "16 de abril de 2025",
    "CeloHT website repository": "Repositório do site da CeloHT",
    "Official No Token Policy": "Política oficial sem token",
    "2026 Report": "Relatório 2026",
    "CeloHT 2026 Year-End Report: Building Digital Access, Education and Environmental Resilience from Haiti":
      "Relatório de fim de ano 2026 da CeloHT: construindo acesso digital, educação e resiliência ambiental a partir do Haiti",
    "A dated account of documented community activity, technical testing, Academy development, and the work remaining before CeloHT can describe itself as operational at larger scale.":
      "Um relato datado das atividades comunitárias documentadas, testes técnicos, desenvolvimento da Academy e trabalho restante.",
    "Report contents": "Sumário do relatório",
    Contents: "Sumário",
    Date: "Data",
    "Evidence status": "Status da evidência",
    "Continue with the 2027 roadmap": "Continuar com o roteiro de 2027",
    "See completed work, ongoing development, objectives, and conditional plans.":
      "Veja o trabalho concluído, o desenvolvimento em curso, os objetivos e os planos condicionais.",
    "View roadmap": "Ver roteiro",
    "Review transparency": "Revisar transparência",
    "View source": "Ver fonte",
    "Verified public evidence": "Evidência pública verificada",
    "Verified repository evidence": "Evidência verificada do repositório",
    "Self-reported / internal record": "Relato próprio / registro interno",
    "1. Official organizational documentation":
      "1. Documentação organizacional oficial",
    "2. GitHub repositories and source-code records":
      "2. Repositórios GitHub e registros do código-fonte",
    "3. Technical test and build results":
      "3. Resultados de testes técnicos e compilação",
    "4. dApp and blockchain verification":
      "4. Verificação da dApp e da blockchain",
    "5. Community engagement documentation":
      "5. Documentação de engajamento comunitário",
    "6. Agent Network records": "6. Registros da Rede de Agentes",
    "7. Reforestation documentation": "7. Documentação de reflorestamento",
    "8. Academy content and academic-review status":
      "8. Conteúdo da Academia e status da revisão acadêmica",
    "9. Partnership documentation": "9. Documentação de parcerias",
    "10. Planned activities and future milestones":
      "10. Atividades planejadas e marcos futuros",
    "Executive Summary": "Resumo executivo",
    "About CeloHT": "Sobre a CeloHT",
    "Mission and Strategic Priorities": "Missão e prioridades estratégicas",
    Education: "Educação",
    "Agent Network": "Rede de Agentes",
    Reforestation: "Reflorestamento",
    "Community Engagement and Digital Financial Access":
      "Engajamento comunitário e acesso financeiro digital",
    "dApp Development and Technical Progress":
      "Desenvolvimento da dApp e progresso técnico",
    "CeloHT Academy": "Academia CeloHT",
    "Challenges and Lessons Learned": "Desafios e lições aprendidas",
    "Transparency and Accountability": "Transparência e prestação de contas",
    "2027 Strategic Priorities": "Prioridades estratégicas de 2027",
    "Partnerships and Opportunities": "Parcerias e oportunidades",
    Conclusion: "Conclusão",
    "Evidence and Verification Register":
      "Registro de evidências e verificações",
    "Reporting cutoff: December 28, 2026. This report separates completed and documented activities from ongoing development, technical testing, proposals, and future plans.":
      "Data de corte do relatório: 28 de dezembro de 2026. Este relatório separa atividades concluídas e documentadas do desenvolvimento em andamento, testes técnicos, propostas e planos futuros.",
    "CeloHT documented community guidance and Agent Network participation, maintained its Léogâne reforestation foundation, developed CeloHT Academy, and advanced dApp work toward Celo Sepolia Testnet. These activities do not establish fully established operations, a mainnet product, or independently measured impact.":
      "A CeloHT documentou orientação comunitária e participação na Rede de Agentes, manteve sua base de reflorestamento em Léogâne, desenvolveu a Academia CeloHT e avançou os trabalhos da dApp em direção à Celo Sepolia Testnet. Essas atividades não estabelecem operações plenamente consolidadas, um produto na mainnet nem impacto medido independentemente.",
    "The pillars of Education, Agent Network, and Reforestation continue to guide the work. Quantitative claims are limited to figures with a documented source or identified internal record.":
      "Os pilares Educação, Rede de Agentes e Reflorestamento continuam orientando o trabalho. Afirmações quantitativas ficam limitadas a números com fonte documentada ou registro interno identificado.",
    "Celo-HaiTi is the official organization name and CeloHT is the project name. CeloHT is an open-source, Haiti-rooted initiative within the Celo ecosystem.":
      "Celo-HaiTi é o nome oficial da organização e CeloHT é o nome do projeto. A CeloHT é uma iniciativa de código aberto com raízes no Haiti, integrada ao ecossistema Celo.",
    "Its focus includes blockchain education and digital literacy, financial inclusion and digital payment access, Community and Agent Network development, entrepreneurship and practical technology adoption, and environmental sustainability and reforestation.":
      "Seu foco inclui educação sobre blockchain e alfabetização digital, inclusão financeira e acesso a pagamentos digitais, desenvolvimento comunitário e da Rede de Agentes, empreendedorismo e adoção prática de tecnologia, além de sustentabilidade ambiental e reflorestamento.",
    "CeloHT is not an investment platform, token project, or speculative financial product. It follows the official No Token Policy.":
      "A CeloHT não é uma plataforma de investimento, projeto de token nem produto financeiro especulativo. Ela segue a Política Oficial de Não Tokens.",
    "Official links: Website https://celoht.com/; dApp https://app.celoht.com/; GitHub https://github.com/Celo-HaiTi; Medium https://medium.com/@celoht3/; Contact hello@celoht.com.":
      "Links oficiais: Site https://celoht.com/ ; dApp https://app.celoht.com/ ; GitHub https://github.com/Celo-HaiTi ; Medium https://medium.com/@celoht3/ ; Contato hello@celoht.com.",
    "CeloHT prioritizes practical, community-centered access to financial knowledge and digital tools while preserving clear boundaries between education, participation, testing, and verified impact.":
      "A CeloHT prioriza o acesso prático e comunitário ao conhecimento financeiro e às ferramentas digitais, mantendo limites claros entre educação, participação, testes e impacto verificado.",
    "Strategic priorities include responsible community education and digital-literacy support, development of a voluntary community support network, a credible Léogâne reforestation pilot, transparent technical testing, and evidence-based reporting.":
      "As prioridades estratégicas incluem educação comunitária responsável, apoio à alfabetização digital, desenvolvimento de uma rede comunitária voluntária, um piloto confiável de reflorestamento em Léogâne, testes técnicos transparentes e relatórios baseados em evidências.",
    "Education remained the entry point to CeloHT’s community work. Guidance covered financial literacy, digital-wallet understanding, wallet security, peer-to-peer transfers, family remittance practices, and responsible use of digital payment tools.":
      "A educação continuou sendo o ponto de entrada do trabalho comunitário da CeloHT. A orientação abordou literacia financeira, compreensão de carteiras digitais, segurança, transferências entre pares, práticas de remessas familiares e uso responsável de ferramentas de pagamento digitais.",
    "The education program is community-oriented and distinct from academic accreditation. Course structures and learning materials may continue to improve through professional linguistic and academic review.":
      "O programa educacional é voltado à comunidade e distinto de acreditação acadêmica. Estruturas de cursos e materiais podem continuar evoluindo por meio de revisão linguística profissional e acadêmica.",
    "The initial Agent Network cohort included 38 participants: 23 in Haiti and 15 in the diaspora. Year-end internal participation tracking identified 9 active contributors: 1 in Haiti, 1 in Brazil, 3 in Chile, and 4 in the United States.":
      "A primeira turma da Rede de Agentes contou com 38 participantes: 23 no Haiti e 15 na diáspora. O acompanhamento interno de fim de ano identificou 9 colaboradores ativos: 1 no Haiti, 1 no Brasil, 3 no Chile e 4 nos Estados Unidos.",
    "Initial participation and year-end active contribution are separate measures. The initial cohort is not the year-end active group. Insecurity, violence, and displacement in Haiti significantly constrained our planned activities and consistent community engagement. Risks associated with movement limited safe travel, field coordination, agent coverage, and our ability to recruit and support contributors. These external conditions slowed progress but did not mean we abandoned the initiative.":
      "A participação inicial e a contribuição ativa no fim do ano correspondem a momentos diferentes: a turma inicial não é o grupo ativo no encerramento do ano. Insegurança, violência e deslocamento no Haiti limitaram significativamente nossas atividades planejadas e o contato contínuo com as comunidades. Os riscos de deslocamento restringiram viagens seguras, coordenação em campo, cobertura de agentes e nossa capacidade de recrutar e apoiar colaboradores. Essas condições externas reduziram o ritmo do trabalho, mas não significaram que abandonamos a iniciativa.",
    "This community engagement should not be mistaken for nationwide coverage or an operationally scaled Agent Network. We intend to keep developing the network when safer conditions and practical resources allow.":
      "Esse envolvimento não representa cobertura nacional nem uma Rede de Agentes em escala operacional. Pretendemos continuar desenvolvendo a rede quando houver condições mais seguras e recursos práticos.",
    "Our nursery in Léogâne was already established and documented in June 2026. The photographs show seedlings and prepared planting areas. It provides an existing foundation for our reforestation pilot, which involves local communities and agricultural stakeholders.":
      "Nosso viveiro em Léogâne já estava estabelecido e documentado em junho de 2026. As fotografias mostram mudas e áreas preparadas para o plantio. Ele é uma base existente para o piloto de reflorestamento, que envolve comunidades locais e atores agrícolas.",
    "The nursery already exists and is a foundation for the pilot. The report does not estimate trees planted, seedlings, species, hectares restored, survival rates, or environmental impact because those records were not provided.":
      "O viveiro é uma base e um recurso existentes para o piloto, não apenas um plano futuro. O relatório não estima árvores plantadas, mudas, espécies, hectares restaurados, taxas de sobrevivência ou impacto ambiental porque esses registros não foram fornecidos.",
    "Irrigation and water access remain practical constraints. A planting activity is planned for April 12, 2027; it is a future planned activity and was not completed in 2026.":
      "Irrigação e acesso à água continuam sendo limitações práticas. Uma atividade de plantio está prevista para 12 de abril de 2027; é uma atividade planejada para o futuro e não foi concluída em 2026.",
    "Approximately 472 people received guidance or assistance related to Valora and MiniPay, digital wallets, peer-to-peer transfers, family remittances, digital payment access, and informal local cash-reception practices.":
      "Aproximadamente 472 pessoas receberam orientação ou assistência relacionadas a Valora e MiniPay, carteiras digitais, transferências entre pares, remessas familiares, acesso a pagamentos digitais e práticas informais locais de recebimento em dinheiro.",
    "This approximate figure represents educational support and practical guidance. It does not represent CeloHT dApp users, verified wallet holders, customers, or blockchain transactions.":
      "Essa estimativa representa apoio educacional e orientação prática. Não representa usuários da dApp da CeloHT, titulares verificados de carteiras, clientes ou transações blockchain.",
    "Informal cash reception was an arrangement involving participating community members and local conditions. It was not an official cash-out service operated by CeloHT, Valora, or MiniPay. It should not be described as guaranteed, institutionally operated, or independently verified.":
      "O recebimento informal de dinheiro foi um acordo envolvendo participantes da comunidade e condições locais. Não foi um serviço oficial de saque operado pela CeloHT, Valora ou MiniPay. Não deve ser descrito como garantido, operacionalizado por instituições ou verificado independentemente.",
    "We moved our primary dApp development directly toward Celo Sepolia Testnet, the only network currently configured in the application. Our public dApp is https://app.celoht.com/; the configured network is Celo Sepolia Testnet, Chain ID 11142220. A reachable interface and network selection do not establish that every user workflow is operational.":
      "Direcionamos o desenvolvimento da nossa dApp principal diretamente para a Celo Sepolia Testnet, a única rede configurada atualmente na aplicação. Nossa dApp pública está em https://app.celoht.com/; a rede configurada é a Celo Sepolia Testnet, Chain ID 11142220. A disponibilidade da interface e a seleção da rede não comprovam que todos os fluxos do usuário estejam operacionais.",
    "The official dApp is https://app.celoht.com/. The target network is Celo Sepolia Testnet, Chain ID 11142220.":
      "A dApp oficial é https://app.celoht.com/. A rede-alvo é Celo Sepolia Testnet, Chain ID 11142220.",
    "CeloHT Academy supports five language options: Haitian Creole, English, Spanish, French, and Brazilian Portuguese. Language-selector availability does not establish professional translation or academic approval.":
      "A Academia CeloHT oferece cinco opções de idioma: crioulo haitiano, inglês, espanhol, francês e português brasileiro. A disponibilidade de um seletor de idioma não comprova tradução profissional nem aprovação acadêmica.",
    "Difficult operating conditions, insecurity, and displacement affected community participation. Backend reliability and the reported unavailable rateLimitStore require evidence-based follow-up before broader testing.":
      "Condições operacionais difíceis, insegurança e deslocamento afetaram a participação comunitária. A confiabilidade do backend e o rateLimitStore relatado como indisponível exigem acompanhamento baseado em evidências antes de ampliar os testes.",
    "The report body is available in English, French, Haitian Creole, Spanish, and Brazilian Portuguese. Technical terms and official names are preserved consistently across the supported languages.":
      "O corpo do relatório está disponível em inglês, francês, crioulo haitiano, espanhol e português brasileiro. Termos técnicos e nomes oficiais são preservados de forma consistente em todos os idiomas compatíveis.",
    "Canonical identity, mission, pillars, No Token Policy, founder role, governance hierarchy, and the distinction between planned and operational status.":
      "Identidade canônica, missão, pilares, Política de Não Tokens, função do fundador, hierarquia de governança e distinção entre status planejado e operacional.",
    "Published governance model: collective decision-making, proposal and decision distinction, and Founder status without unilateral authority.":
      "Modelo de governança publicado: decisão coletiva, distinção entre proposta e decisão e status de Fundador sem autoridade unilateral.",
    "Official Celo-HaiTi organization, flagship repository, website repository, dApp repository, and smart-contract repository references.":
      "Referências da organização oficial Celo-HaiTi, repositório principal, repositório do site, repositório da dApp e repositório de contratos inteligentes.",
    "The website source proves static-export implementation and public documentation, while the external dApp repository is the evidence source for dApp and wallet functionality.":
      "O código do site demonstra exportação estática e documentação pública, enquanto o repositório externo da dApp é a fonte de evidências das funções da carteira.",
    "December 19 record: 141 automated tests and 14 browser E2E tests passed; lint and TypeScript passed; custom-domain build passed.":
      "Registro de 19 de dezembro: 141 testes automatizados e 14 testes E2E no navegador aprovados; lint e TypeScript aprovados; build de domínio personalizado aprovado.",
    "December 20 Academy completion record: 148 automated tests passed; lint and TypeScript passed; custom-domain build passed; 93 static routes generated.":
      "Registro de progresso da Academia de 20 de dezembro: 148 testes automatizados aprovados; lint e TypeScript aprovados; build de domínio personalizado aprovado; 93 rotas estáticas geradas.",
    "Public dApp interface endpoint and Celo Sepolia Testnet configuration; Chain ID 11142220.":
      "Endpoint público da interface da dApp e configuração da Celo Sepolia Testnet; Chain ID 11142220.",
    "December 19 read-only network and contract bytecode checks. These do not establish wallet signing or state-changing transactions.":
      "Verificações de leitura da rede e bytecode de contratos em 19 de dezembro. Elas não estabelecem assinatura por carteira nem transações que alteram estado.",
    "The 472 guidance/accompaniment figure is a community reporting estimate. It excludes dApp users, verified wallet holders, customers, and transactions.":
      "O número de 472 orientações ou acompanhamentos é uma estimativa comunitária. Exclui usuários da dApp, titulares verificados de carteiras, clientes e transações.",
    "Initial cohort: 38 participants (23 Haiti, 15 diaspora). Year-end active contributors: 9 (1 Haiti, 1 Brazil, 3 Chile, 4 United States). Participation was voluntary and unpaid.":
      "Turma inicial: 38 participantes (23 Haiti, 15 diáspora). Colaboradores ativos no fim do ano: 9 (1 Haiti, 1 Brasil, 3 Chile, 4 Estados Unidos). A participação foi voluntária e não remunerada.",
    "April 12, 2027 planting activity is a future planned milestone, not a completed 2026 activity.":
      "A atividade de plantio de 12 de abril de 2027 é um marco futuro planejado, não uma atividade concluída em 2026.",
    "December 20 audit: 60 courses, 12 categories, 3,640 lesson positions per language, and 18,200 language-position entries. None of the 60 courses passed the complete publication audit.":
      "Auditoria de 20 de dezembro: 60 cursos, 12 categorias, 3.640 posições de aula por idioma e 18.200 entradas idioma-posição. Nenhum dos 60 cursos passou pela auditoria completa de publicação.",
    "Five language options are recorded as supported, but the audit recorded no course declaring complete professional translation or professional review and no academically approved and published lesson pages.":
      "Cinco opções de idioma são registradas como suportadas, mas a auditoria não registra nenhum curso declarando tradução profissional completa ou revisão profissional, nem páginas de aula aprovadas academicamente e publicadas.",
    "FreClean is identified as Strategic Collaborator (Prospective) in the applicable partnership classification. No public Partnership Registry change is represented as evidence of an upgrade, and we report no executed agreement or committed funding.":
      "A FreClean está classificada como colaboradora estratégica em potencial. Nenhuma alteração no Registro Público de Parcerias confirma uma mudança de status, e não declaramos acordo firmado nem financiamento comprometido.",
    "FreClean is an independent Haiti-based cleaning services and household-care products business founded in Léogâne on April 16, 2025.":
      "A FreClean é uma empresa haitiana independente de serviços de limpeza e produtos para cuidados domésticos, fundada em Léogâne em 16 de abril de 2025.",
    "The 2027 roadmap remains conditional: dApp reliability, backend follow-up, Sepolia verification, Academy review, responsible Agent Network development, and Léogâne reforestation work.":
      "O roteiro de 2027 continua condicionado a: confiabilidade da dApp, acompanhamento do backend, verificação na Sepolia, revisão da Academia, desenvolvimento responsável da Rede de Agentes e trabalho de reflorestamento em Léogâne.",
    "The December 19, 2026 technical audit separately recorded 141 automated tests passed, 14 browser E2E tests passed, lint and TypeScript checks passed, a custom-domain build passed, the dApp endpoint returned HTTP 200, Celo Sepolia Chain ID verification, and deployed contract bytecode checks.":
      "A auditoria técnica de 19 de dezembro de 2026 registrou separadamente 141 testes automatizados aprovados, 14 testes E2E no navegador aprovados, verificações lint e TypeScript aprovadas, build de domínio personalizado aprovado, endpoint da dApp respondendo HTTP 200, verificação do Chain ID da Celo Sepolia e verificações de bytecode de contratos implantados.",
    "The December 20, 2026 Academy completion record separately recorded 148 automated tests passed, lint and TypeScript checks passed, a custom-domain build passed, and 93 static routes generated. The 141 and 148-test records are not one combined suite.":
      "O registro de conclusão da Academia de 20 de dezembro de 2026 registrou separadamente 148 testes automatizados aprovados, verificações lint e TypeScript aprovadas, build de domínio personalizado aprovado e 93 rotas estáticas geradas. Os registros de 141 e 148 testes não formam uma única suíte.",
    "These checks establish interface availability and selected build, test, network-read, or bytecode results only. They do not independently prove wallet signing, state-changing transactions, live database persistence, complete RLS verification, backend reliability, certificate issuance, or mainnet readiness. CeloHT has no verified Mainnet deployment; any future deployment depends on verified deployment metadata, security review, and required operational approvals.":
      "Essas verificações confirmam apenas a disponibilidade da interface e alguns resultados de build, testes, leitura de rede ou bytecode. Não comprovam assinatura de carteira, transações que alteram estado, persistência de dados, confiabilidade completa do backend ou emissão de certificados. Não há implantação da CeloHT na Mainnet verificada; qualquer implantação futura dependerá de metadados verificados, análise de segurança e aprovações operacionais necessárias.",
    "Backend/API HTTP 503 was reported on December 19 due to an unavailable rateLimitStore. This report does not claim that the issue remains unresolved or was fixed on December 28 without current live-service or repository evidence.":
      "HTTP 503 no Backend/API foi relatado em 19 de dezembro devido a um rateLimitStore indisponível. Este relatório não afirma que o problema permaneça sem solução nem que foi corrigido em 28 de dezembro sem evidência atual do serviço ou do repositório.",
    "The December 20 audit recorded 60 courses, 12 categories, 3,640 lesson positions per language, and 18,200 language-position entries across five languages. These are course and lesson positions, not 18,200 completed, reviewed, or published lessons.":
      "A auditoria de 20 de dezembro registrou 60 cursos, 12 categorias, 3.640 posições de aula por idioma e 18.200 entradas idioma-posição em cinco idiomas. São posições de cursos e aulas, não 18.200 aulas concluídas, revisadas ou publicadas.",
    "The audit found 0 of 60 courses passing the complete content publication audit, 0 courses declaring complete professional translation, 0 courses declaring professional review, and 0 academically approved and published lesson pages. Generated or fallback content was present; all course records remain in_review and not_reviewed.":
      "A auditoria constatou que 0 de 60 cursos passaram pela auditoria completa de publicação, que 0 declararam tradução profissional completa ou revisão profissional e que não havia páginas de aula aprovadas academicamente e publicadas. Havia conteúdo gerado ou alternativo; todos os registros dos cursos permanecem in_review e not_reviewed.",
    "Technical development and academic/content readiness are separate dimensions. Draft lesson outlines and generated or fallback material are not completed academic content. Content validation, professional translation, and academic review remain ahead; we do not claim certificate issuance or an operational certificate system.":
      "Desenvolvimento técnico e preparação acadêmica ou editorial são aspectos distintos. Esboços de aulas e materiais gerados ou alternativos não são conteúdo acadêmico concluído. Ainda faltam validação de conteúdo, tradução profissional e revisão acadêmica; não afirmamos emissão de certificados nem a existência de um sistema operacional de certificação.",
    "Technical records show 148 automated tests passed and 93 static routes generated on December 20. This is separate from the December 19 dApp verification record.":
      "Os registros técnicos mostram 148 testes automatizados aprovados e 93 rotas estáticas geradas em 20 de dezembro. Isso é separado do registro de verificação da dApp de 19 de dezembro.",
    "The year reinforced the need to distinguish informal community accompaniment from formal financial or infrastructure operations, and to avoid treating testnet interface checks or automated tests as proof of database persistence, signing, transactions, or mainnet readiness.":
      "O ano reforçou a necessidade de distinguir acompanhamento comunitário informal de operações financeiras ou de infraestrutura formais e de evitar tratar verificações de interface da testnet ou testes automatizados como prova de persistência em banco de dados, assinatura, transações ou prontidão para mainnet.",
    "CeloHT reports completed activity, existing infrastructure, community engagement, technical testing, ongoing development, and future objectives separately. Public claims identify evidence and status.":
      "A CeloHT apresenta separadamente atividades concluídas, infraestruturas existentes, engajamento comunitário, testes técnicos, desenvolvimento em andamento e objetivos futuros. Afirmações públicas indicam evidências e status.",
    "The published governance framework distinguishes proposal, public review, collective decision, documented outcome, and implementation. Johnny Dubic is permanently recognized as Founder, not CEO. Founder recognition does not create ownership, voting rights, a Governance Council seat, veto power, or unilateral authority.":
      "A estrutura de governança publicada distingue proposta, revisão pública, decisão coletiva, resultado documentado e implementação. Johnny Dubic é reconhecido permanentemente como Fundador, não como CEO. O reconhecimento não cria propriedade, direito de voto, assento no Conselho de Governança, poder de veto ou autoridade unilateral.",
    "The Governance Council is not assumed to be formally constituted from this report alone. Any council or other governance authority must derive from the published collective process.":
      "Este relatório não presume que o Conselho de Governança esteja formalmente constituído. Qualquer conselho ou autoridade deve derivar do processo coletivo publicado.",
    "CeloHT plans to continue developing the Agent Network, supporting the Léogâne reforestation pilot, addressing irrigation and water access, seeking institutional and financial partnerships, and improving transparency and impact measurement.":
      "A CeloHT planeja continuar desenvolvendo a Rede de Agentes, apoiar o piloto de reflorestamento de Léogâne, melhorar irrigação e acesso à água, buscar parcerias institucionais e financeiras e ampliar transparência e medição de impacto.",
    "These priorities are planned activities, not completed 2026 achievements.":
      "Essas prioridades são atividades planejadas, não conquistas concluídas de 2026.",
    "The relationship between CeloHT and FreClean represents an opportunity to connect open-source digital infrastructure with practical commercial activity, including digital payment access, technology integration, and entrepreneurship. FreClean maintains its own business identity, operations, and roadmap; it is not our subsidiary or department.":
      "Estamos avaliando uma possível conexão entre infraestrutura digital de código aberto e as atividades comerciais independentes da FreClean, incluindo acesso a pagamentos digitais, integração tecnológica e empreendedorismo. A possibilidade segue em análise; a FreClean mantém sua própria identidade, operações e roteiro, e não é nossa subsidiária nem departamento.",
    "No partnership or funding is inferred from an opportunity. Existing or future collaboration is identified only where supported by documented approval and public registry evidence.":
      "Nenhuma parceria ou financiamento é inferido de uma oportunidade. Colaborações existentes ou futuras são identificadas somente quando sustentadas por aprovação documentada e evidências do registro público.",
    "In 2026, we expanded our course catalog, maintained our Léogâne reforestation foundation, supported community access to digital tools, and advanced dApp development toward Sepolia. We enter 2027 with the work ahead clearly in view.":
      "Em 2026, ampliamos nosso catálogo de cursos, mantivemos a base de reflorestamento em Léogâne, apoiamos o acesso comunitário a ferramentas digitais e avançamos o desenvolvimento da dApp rumo à Sepolia. Entramos em 2027 com clareza sobre o trabalho que ainda temos pela frente.",
    "The 2027 objective is to improve the quality and verifiability of our work while strengthening local trust and institutional relationships, not to imply immediate scale or operational maturity.":
      "Em 2027, buscamos melhorar a qualidade e a verificabilidade do nosso trabalho e fortalecer a confiança local e as relações institucionais, sem sugerir que já alcançamos escala ampla ou maturidade operacional.",
    "This register identifies the public or repository evidence available for the report as of December 28, 2026. “Verified public evidence” means a public source can support the statement; “verified repository evidence” means it is supported by this repository or its cited source; “self-reported / internal record” means the report is based on a statement or record that has not been independently published through a public audit source.":
      "Este registro identifica as evidências públicas ou do repositório disponíveis para o relatório em 28 de dezembro de 2026. “Evidência pública verificada” significa que uma fonte pública sustenta a afirmação; “evidência verificada do repositório” significa que é sustentada por este repositório ou pela fonte citada; “relato próprio / registro interno” significa que o relatório se baseia em uma declaração ou registro não publicado independentemente por uma fonte pública de auditoria.",
    "Absence from this register does not prove that an activity or capability does not exist. It means the report does not claim it as independently verified.":
      "A ausência deste registro não prova que uma atividade ou capacidade não exista. Significa que o relatório não a apresenta como verificada independentemente.",
    "As of December 28, 2026, we are reporting completed and documented activities separately from work in progress, technical testing, and future plans.":
      "Em 28 de dezembro de 2026, apresentamos separadamente as atividades concluídas e documentadas, o trabalho em andamento, os testes técnicos e os planos futuros.",
    "In 2026, we worked across our three pillars: Education, Agent Network, and Reforestation. We developed our Academy catalog, provided community guidance, maintained our existing tree nursery in Léogâne, and continued dApp development and testing. This work does not establish fully scaled operations or independently measured impact.":
      "Em 2026, trabalhamos em nossos três pilares: Educação, Rede de Agentes e Reflorestamento. Desenvolvemos o catálogo da nossa Academia, orientamos a comunidade, mantivemos nosso viveiro existente em Léogâne e continuamos o desenvolvimento e os testes da dApp. Esse trabalho não comprova operações em grande escala nem impacto medido de forma independente.",
    "Our three pillars, Education, Agent Network, and Reforestation, continue to guide our work. We distinguish documented results from ongoing work and future objectives.":
      "Nossos três pilares, Educação, Rede de Agentes e Reflorestamento, continuam orientando nosso trabalho. Diferenciamos resultados documentados do trabalho em andamento e dos objetivos futuros.",
    "Celo-HaiTi is our official organization name, and CeloHT is our project. We are an open-source, Haiti-rooted initiative in the Celo ecosystem.":
      "Celo-HaiTi é o nome oficial da nossa organização, e CeloHT é o nosso projeto. Somos uma iniciativa de código aberto, enraizada no Haiti e integrada ao ecossistema Celo.",
    "Our work brings together blockchain education and digital literacy, financial inclusion and digital payment access, community support through our Agent Network, entrepreneurship, and environmental sustainability and reforestation.":
      "Nosso trabalho reúne educação sobre blockchain e alfabetização digital, inclusão financeira e acesso a pagamentos digitais, apoio comunitário por meio da nossa Rede de Agentes, empreendedorismo, sustentabilidade ambiental e reflorestamento.",
    "Official links: Website https://celoht.com/; dApp https://app.celoht.com/; GitHub https://github.com/Celo-HaiTi; Medium article https://medium.com/@celoht3/celoht-2026-year-end-report-7dd1a3c8a4e3; Contact hello@celoht.com.":
      "Links oficiais: site https://celoht.com/; dApp https://app.celoht.com/; GitHub https://github.com/Celo-HaiTi; artigo no Medium https://medium.com/@celoht3/celoht-2026-year-end-report-7dd1a3c8a4e3; contato hello@celoht.com.",
    "We prioritize practical, community-centered access to financial knowledge and digital tools. We distinguish education, participation, testing, and verified outcomes.":
      "Priorizamos o acesso prático e centrado na comunidade a conhecimentos financeiros e ferramentas digitais. Diferenciamos educação, participação, testes e resultados verificados.",
    "We focus on responsible community education, digital-literacy support, a voluntary community support network, a Léogâne reforestation pilot, transparent technical testing, and evidence-based reporting.":
      "Nosso foco está na educação comunitária responsável, no apoio à alfabetização digital, em uma rede voluntária de apoio comunitário, em um projeto-piloto de reflorestamento em Léogâne, em testes técnicos transparentes e em relatórios baseados em evidências.",
    "We used education as an entry point for community support. Our guidance covered financial literacy, digital wallets and their security, peer-to-peer transfers, family remittances, and responsible use of digital payment tools.":
      "Usamos a educação como ponto de partida para apoiar a comunidade. Nossa orientação abordou alfabetização financeira, carteiras digitais e sua segurança, transferências entre pessoas, remessas familiares e uso responsável de ferramentas de pagamento digital.",
    "Our community education is not academic accreditation. We have developed the Academy catalog, while course content, professional translation, and academic review still require substantial work.":
      "Nossa educação comunitária não equivale a uma acreditação acadêmica. Desenvolvemos o catálogo da Academia, mas ainda há muito trabalho a fazer no conteúdo dos cursos, na tradução profissional e na revisão acadêmica.",
    "Tree Nursery": "Viveiro de árvores",
    "Palmiste-à-Vin Pilot Project": "Projeto-piloto de Palmiste-à-Vin",
    "Our reforestation pilot is located in the Fifth Section of Palmiste-à-Vin, Léogâne, Haiti. Through this pilot, we are working toward environmental sustainability and local community development; we do not claim that the entire area has been restored.":
      "Nosso projeto-piloto de reflorestamento está localizado na Quinta Seção de Palmiste-à-Vin, em Léogâne, Haiti. Com ele, trabalhamos pela sustentabilidade ambiental e pelo desenvolvimento da comunidade local; não afirmamos que toda a área tenha sido restaurada.",
    "Irrigation and Support for Local Farmers":
      "Irrigação e apoio aos agricultores locais",
    "We are seeking financial support to develop an irrigation project connected to our reforestation initiative. We intend for it to facilitate planting, help maintain planted areas, improve water access, and support local farmers in Palmiste-à-Vin, linking reforestation, agriculture, and community development. Irrigation infrastructure is not yet installed or operational.":
      "Estamos buscando apoio financeiro para desenvolver um projeto de irrigação ligado à nossa iniciativa de reflorestamento. Pretendemos que ele facilite o plantio, ajude a manter as áreas plantadas, melhore o acesso à água e apoie agricultores locais em Palmiste-à-Vin, conectando reflorestamento, agricultura e desenvolvimento comunitário. A infraestrutura de irrigação ainda não foi instalada nem está em operação.",
    "2027 Planting Plans": "Planos de plantio para 2027",
    "We plan a planting activity for April 12, 2027. Our objective throughout 2027 is to continue planting activities; these are plans, not completed achievements.":
      "Planejamos uma atividade de plantio para 12 de abril de 2027. Nosso objetivo é continuar as atividades de plantio ao longo de 2027; são planos, não realizações concluídas.",
    "We will report environmental totals and outcomes when records are available to support them.":
      "Divulgaremos totais e resultados ambientais quando houver registros que os comprovem.",
    "In our community reporting, we estimate that approximately 472 people received guidance or assistance related to Valora and MiniPay, digital wallets, peer-to-peer transfers, family remittances, digital payment access, and informal local cash-reception practices.":
      "Em nossos registros comunitários, estimamos que aproximadamente 472 pessoas receberam orientação ou assistência relacionada à Valora e ao MiniPay, carteiras digitais, transferências entre pessoas, remessas familiares, acesso a pagamentos digitais e práticas locais informais de recebimento de dinheiro.",
    "We use this approximate figure to describe educational support and practical guidance, not CeloHT dApp users, verified wallet holders, customers, or blockchain transactions.":
      "Usamos esse número aproximado para descrever apoio educacional e orientação prática, não usuários da dApp CeloHT, titulares de carteiras verificados, clientes ou transações em blockchain.",
    "Informal cash reception involved participating community members and local conditions. We did not operate it as an official cash-out service, and we do not describe it as guaranteed or independently verified.":
      "O recebimento informal de dinheiro envolvia membros participantes da comunidade e as condições locais. Não o operamos como um serviço oficial de saque e não o apresentamos como garantido ou verificado de forma independente.",
    "We faced difficult operating conditions and insecurity in Haiti, which constrained safe in-person support and participation. We also identified backend reliability and a reported unavailable rateLimitStore as items requiring evidence-based follow-up before broader testing.":
      "Enfrentamos condições operacionais difíceis e insegurança no Haiti, que limitaram o apoio presencial seguro e a participação. Também identificamos a confiabilidade do backend e o rateLimitStore relatado como indisponível como pontos que exigem acompanhamento baseado em evidências antes de ampliar os testes.",
    "We learned to distinguish informal community support from formal financial or infrastructure operations, and not to treat testnet interface checks or automated tests as proof of database persistence, signing, transactions, or mainnet readiness.":
      "Aprendemos a diferenciar o apoio comunitário informal das operações financeiras ou de infraestrutura formais e a não tratar verificações de interface na testnet ou testes automatizados como prova de persistência no banco de dados, assinatura, transações ou prontidão para a mainnet.",
    "We report completed activities, existing resources, community engagement, technical testing, ongoing development, and future objectives separately. We identify the evidence and status behind our public claims.":
      "Apresentamos separadamente as atividades concluídas, os recursos existentes, o engajamento comunitário, os testes técnicos, o desenvolvimento em andamento e os objetivos futuros. Indicamos as evidências e o status que sustentam nossas declarações públicas.",
    "We follow our published governance framework, which distinguishes proposals, public review, collective decisions, documented outcomes, and implementation. Johnny Dubic is recognized as our Founder; this recognition does not create ownership, voting rights, a Governance Council seat, veto power, or unilateral authority.":
      "Seguimos nossa estrutura de governança publicada, que diferencia propostas, revisão pública, decisões coletivas, resultados documentados e implementação. Johnny Dubic é reconhecido como nosso Fundador; esse reconhecimento não cria propriedade, direito a voto, assento no Conselho de Governança, poder de veto ou autoridade unilateral.",
    "We do not treat this report alone as proof that a Governance Council has been formally constituted. Any governance authority must follow the published collective process.":
      "Não consideramos este relatório, por si só, prova de que um Conselho de Governança tenha sido formalmente constituído. Qualquer autoridade de governança deve seguir o processo coletivo publicado.",
    "We provide this report in English, French, Haitian Creole, Spanish, and Brazilian Portuguese. The course titles in our catalog remain in English pending professional translation review.":
      "Disponibilizamos este relatório em inglês, francês, crioulo haitiano, espanhol e português brasileiro. Os títulos dos cursos do nosso catálogo permanecem em inglês até que passem por revisão profissional da tradução.",
    "We plan to improve dApp reliability, verify current backend status, advance Sepolia checks, improve Academy content quality, complete professional linguistic and academic review, and expand responsible community testing.":
      "Planejamos melhorar a confiabilidade da dApp, verificar a situação atual do backend, avançar as verificações na Sepolia, melhorar a qualidade do conteúdo da Academia, concluir as revisões linguística profissional e acadêmica e ampliar os testes comunitários responsáveis.",
    "We plan to continue developing the Agent Network when security conditions and practical resources allow, support the Palmiste-à-Vin reforestation pilot, seek financial support for irrigation and local farmers, and improve transparency and impact measurement.":
      "Planejamos continuar desenvolvendo a Rede de Agentes quando as condições de segurança e os recursos práticos permitirem, apoiar o projeto-piloto de reflorestamento de Palmiste-à-Vin, buscar apoio financeiro para irrigação e agricultores locais e melhorar a transparência e a mensuração de impacto.",
    "These are our planned activities, not achievements completed in 2026.":
      "Essas são atividades planejadas, não realizações concluídas em 2026.",
    "We use this register to identify public and repository evidence available as of December 28, 2026. We distinguish verifiable public sources, evidence in this repository or cited sources, and internal records that have not been independently published.":
      "Usamos este registro para identificar as evidências públicas e dos repositórios disponíveis em 28 de dezembro de 2026. Diferenciamos fontes públicas verificáveis, evidências deste repositório ou das fontes citadas e registros internos que não foram publicados de forma independente.",
    "If an item is absent from this register, we are not claiming it as independently verified; that absence does not prove that the activity or capability does not exist.":
      "Se um item não estiver neste registro, não o apresentamos como verificado de forma independente; essa ausência não prova que a atividade ou capacidade não exista.",
    "CANONICAL_TRUTH.md": "CANONICAL_TRUTH.md",
    "Official Celo-HaiTi governance policy":
      "Política oficial de governança da Celo-HaiTi",
    "Celo-HaiTi GitHub organization": "Organização Celo-HaiTi no GitHub",
    "celoht-dapp": "celoht-dapp",
    "Official dApp": "dApp oficial",
    "Our nursery was established and documented in June 2026. The original photographs show seedlings and prepared planting areas and are presented directly below the Tree Nursery subsection.":
      "Nosso viveiro foi estabelecido e documentado em junho de 2026. As fotografias originais mostram mudas e áreas preparadas para o plantio e aparecem logo abaixo da subseção Viveiro de árvores.",
    "Our pilot is in the Fifth Section of Palmiste-à-Vin. We are seeking financial support for irrigation intended to facilitate planting, water access, and support for local farmers.":
      "Nosso projeto-piloto fica na Quinta Seção de Palmiste-à-Vin. Buscamos apoio financeiro para irrigação destinada a facilitar o plantio, o acesso à água e o apoio aos agricultores locais.",
    "We plan a planting activity on April 12, 2027 and aim to continue planting throughout 2027; these plans are not completed 2026 activities.":
      "Planejamos uma atividade de plantio em 12 de abril de 2027 e pretendemos continuar plantando ao longo de 2027; esses planos não são atividades concluídas em 2026.",
    "Our source catalog contains 60 course entries across 12 categories. The audit recorded 3,640 lesson positions per language and 18,200 language-position entries across five languages; no course passed the complete content publication audit.":
      "Nosso catálogo de origem contém 60 cursos em 12 categorias. A auditoria registrou 3.640 posições de aulas por idioma e 18.200 entradas de idioma e posição em cinco idiomas; nenhum curso passou pela auditoria completa de publicação de conteúdo.",
    "Academy course catalog source": "Fonte do catálogo de cursos da Academia",
    "All 60 catalog entries are in_review and not_reviewed. The audit recorded no complete professional translations, professional reviews, or academically approved and published lesson pages.":
      "As 60 entradas do catálogo estão marcadas como in_review e not_reviewed. A auditoria não registrou traduções profissionais completas, revisões profissionais nem páginas de aulas aprovadas academicamente e publicadas.",
    "FreClean is an independent business and a prospective strategic collaborator. We claim no executed partnership agreement or committed funding.":
      "A FreClean é uma empresa independente e uma possível colaboradora estratégica. Não afirmamos a existência de acordo de parceria assinado ou financiamento comprometido.",
    "CeloHT partnerships policy": "Política de parcerias da CeloHT",
    "FreClean official website": "Site oficial da FreClean",
    "CeloHT roadmap": "Roteiro da CeloHT",
  },
};

function text(key: string, locale: Locale) {
  return translations[locale]?.[key] ?? key;
}

function evidenceCategoryLabel(category: string, locale: Locale) {
  return text(category, locale).replace(/^\d{2}\.\s*/, "");
}

export function Report2026() {
  const locale = getLocaleFromPathname(usePathname());
  const title =
    "CeloHT 2026 Year-End Report: Building Digital Access, Education and Environmental Resilience from Haiti";

  const sections: Array<{
    id: string;
    title: string;
    paragraphs: string[];
    subsections?: Array<{
      title: string;
      paragraphs: string[];
      nurseryGallery?: boolean;
    }>;
    academyLink?: boolean;
    academyImage?: boolean;
    courseCatalog?: boolean;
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
      relatedLinks?: Array<{ href: string; linkLabel: string }>;
    }>;
  }> = [
    {
      id: "1",
      title: "Executive Summary",
      paragraphs: [
        "As of December 28, 2026, we are reporting completed and documented activities separately from work in progress, technical testing, and future plans.",
        "In 2026, we assembled a 60-entry Academy catalog, offered guidance on digital financial tools to an estimated 472 people, advanced our primary dApp toward Celo Sepolia, and built on a tree nursery documented in Léogâne on June 11. Insecurity in Haiti and unfinished content and backend work shaped what we could deliver. In 2027, we intend to strengthen the Academy, support safer community activity, and seek resources for irrigation and planting in Palmiste-à-Vin.",
      ],
    },
    {
      id: "2",
      title: "About CeloHT",
      paragraphs: [
        "Celo-HaiTi is our official organization name, and CeloHT is our project. We are an open-source, Haiti-rooted initiative in the Celo ecosystem.",
        "Our work brings together blockchain education and digital literacy, financial inclusion and digital payment access, community support through our Agent Network, entrepreneurship, and environmental sustainability and reforestation.",
        "We follow a No Token Policy and do not issue a CeloHT token. CELO is the Celo network's native asset, used for network gas and Celo governance. That role does not make CELO a CeloHT asset or change our policy.",
        "Official links: Website https://celoht.com/; dApp https://app.celoht.com/; GitHub https://github.com/Celo-HaiTi; Medium article https://medium.com/@celoht3/celoht-2026-year-end-report-7dd1a3c8a4e3; Contact hello@celoht.com.",
      ],
    },
    {
      id: "3",
      title: "Mission and Strategic Priorities",
      paragraphs: [
        "We prioritize practical, community-centered access to financial knowledge and digital tools. We distinguish education, participation, testing, and verified outcomes.",
        "We focus on responsible community education, digital-literacy support, a voluntary community support network, a Léogâne reforestation pilot, transparent technical testing, and evidence-based reporting.",
      ],
    },
    {
      id: "4",
      title: "Education",
      paragraphs: [
        "Education remained an entry point for our community work. We helped people build financial literacy, understand digital wallets and their security, and navigate transfers, family remittances, and digital payment tools.",
        "Our Academy catalog is a broader educational foundation, not a finished program. Its course content still needs substantive development, professional language review, and academic review.",
      ],
      academyImage: true,
    },
    {
      id: "5",
      title: "Agent Network",
      paragraphs: [
        "The initial Agent Network cohort included 38 participants: 23 in Haiti and 15 in the diaspora. Year-end internal participation tracking identified 9 active contributors: 1 in Haiti, 1 in Brazil, 3 in Chile, and 4 in the United States.",
        "The initial cohort and year-end active count describe different stages. Insecurity, violence, and displacement made travel and field coordination difficult and disrupted sustained contact with communities. These conditions limited our ability to support agents, expand coverage, and carry out planned in-person work. The nine year-end contributors show the initiative continued, but the network remained small; we intend to develop it further when conditions and practical resources allow.",
      ],
    },
    {
      id: "6",
      title: "Reforestation",
      paragraphs: [],
      subsections: [
        {
          title: "Tree Nursery",
          paragraphs: [
            "By June 11, 2026, we had established the Léogâne tree nursery and documented seedlings and prepared planting areas. These four photographs show the existing resource that gives our reforestation pilot a practical starting point, with local communities and agricultural stakeholders involved.",
          ],
          nurseryGallery: true,
        },
        {
          title: "Palmiste-à-Vin Pilot Project",
          paragraphs: [
            "Our pilot is in the Fifth Communal Section of Palmiste-à-Vin, Léogâne, Haiti. We see this as a locally rooted effort that connects environmental sustainability with community development.",
          ],
        },
        {
          title: "Irrigation and Support for Local Farmers",
          paragraphs: [
            "Irrigation is one of the practical needs ahead. We are seeking financial support for a project that would help us plant and care for planted areas, improve water access, and support farmers in Palmiste-à-Vin. Linking reforestation with agriculture is central to the pilot, but no irrigation infrastructure has been installed or brought into operation.",
          ],
        },
        {
          title: "2027 Planting Plans",
          paragraphs: [
            "We are planning a planting activity for April 12, 2027, and our objective is to continue planting throughout the year. These are plans for 2027, not work completed in 2026.",
            "We will report environmental totals and outcomes when records are available to support them.",
          ],
        },
      ],
    },
    {
      id: "7",
      title: "Community Engagement and Digital Financial Access",
      paragraphs: [
        "Our internal community reporting estimates that about 472 people received guidance or assistance with Valora and MiniPay, digital wallet use and security, peer-to-peer transfers, family remittances, and access to digital payments. This estimate describes community assistance, not unique dApp users, verified wallets, customers, or transactions.",
        "Some cash-reception arrangements depended on participating community members and local circumstances. CeloHT did not operate an official or guaranteed cash-out service.",
      ],
    },
    {
      id: "8",
      title: "dApp Development and Technical Progress",
      paragraphs: [
        "We directed the primary dApp toward Celo Sepolia Testnet, the only network configured in the application. On December 19, read-only checks returned Chain ID 11142220 and found bytecode for five configured contracts, while the public endpoint returned HTTP 200. These results confirm network selection, endpoint availability, and contract code, not wallet signing or transaction execution.",
        "The December 19 source validation passed 141 automated tests and 14 browser E2E tests, alongside lint, TypeScript, and custom-domain build checks. The separate December 20 Academy run passed 148 automated tests and 14 E2E tests and generated 93 static routes. These are results from two distinct runs, not a combined count.",
        "The backend health check returned HTTP 503 on December 19 because rateLimitStore was unavailable, blocking verification of backend-dependent flows. We have no verified mainnet deployment. Wallet signing, state-changing transactions, certificate issuance, and persistent student records were not independently verified in these audits.",
      ],
    },
    {
      id: "9",
      title: "CeloHT Academy",
      paragraphs: [
        "Our catalog lists 60 courses across 12 categories, from financial literacy and digital payments to trading, blockchain, security, and entrepreneurship. The linked Academy provides the official course titles and descriptions.",
        "The December 20 audit recorded 3,640 lesson positions in each of five interface languages, Haitian Creole, English, Spanish, French, and Brazilian Portuguese, or 18,200 language-specific positions. These are catalog positions, not completed lessons. No course passed the complete content publication audit; no course declared complete professional translation or professional review; and no lesson page was academically approved and published. Generated or fallback content was also present.",
        "Our educational vision is a structured pathway through beginner, intermediate, advanced, and professional levels, supported by practical lessons, exercises, and assessments. We intend certificate eligibility to follow completion of all required levels. This is not yet a live credential: the catalog marks courses in_review and not_reviewed, marks certificates ineligible, and the audit did not verify end-to-end eligibility or issuance. Human content review and professional translation remain essential work.",
      ],
      academyLink: true,
      courseCatalog: true,
    },
    {
      id: "10",
      title: "Challenges and Lessons Learned",
      paragraphs: [
        "Insecurity, violence, and displacement in Haiti affected our ability to work consistently on the ground. We also learned that an accessible interface and passing automated checks cannot replace safe field operations, reliable backend services, or human review of educational content.",
      ],
    },
    {
      id: "11",
      title: "Transparency and Accountability",
      paragraphs: [
        "We distinguish what exists, what we tested, what remains in development, and what we plan to do. Our claims draw on public sources and identified internal records.",
        "Our governance framework separates proposals from collective decisions. Johnny Dubic is recognized as Founder, a historical and institutional role that does not confer ownership or unilateral authority. We do not present a Governance Council as formally constituted without a public record confirming it.",
        "We publish this report in English, French, Haitian Creole, Spanish, and Brazilian Portuguese. We translate Academy course titles here for readers; the official source catalog remains in English.",
      ],
    },
    {
      id: "12",
      title: "2027 Strategic Priorities",
      paragraphs: [
        "In 2027, we intend to improve dApp reliability, verify backend status, and advance Celo Sepolia checks. For the Academy, we plan to strengthen content and complete professional language and academic review before treating lessons as ready.",
        "We also plan to support safer Agent Network activity, seek irrigation funding for the Palmiste-à-Vin pilot, and continue planting activity, beginning with the planned April 12 milestone. These priorities depend on security conditions and practical resources.",
      ],
    },
    {
      id: "13",
      title: "Partnerships and Opportunities",
      paragraphs: [
        "FreClean is an independent Haiti-based cleaning services and household-care products business founded in Léogâne on April 16, 2025.",
        "FreClean is the only organization identified in this report as a Strategic Collaborator (Prospective). We see potential for practical work around digital access, technology, entrepreneurship, and community initiatives, while respecting FreClean's independent identity, operations, and roadmap. It is not part of CeloHT.",
        "The prospective classification does not mean an agreement has been signed. We have no executed agreement or committed funding to report.",
      ],
    },
    {
      id: "14",
      title: "Conclusion",
      paragraphs: [
        "In 2026, we built foundations: a 60-course catalog, a small but continuing Agent Network, a dApp directed toward testnet, and a Léogâne nursery that gives our reforestation pilot a starting point. Insecurity, unfinished Academy review, and backend constraints limited what we could put into operation.",
        "Our next steps are to improve the quality and reliability of our work, continue community activity when it is safe, and seek the resources needed for irrigation and planting. We will report progress against evidence, not anticipated outcomes.",
      ],
    },
    {
      id: "15",
      title: "Evidence and Verification Register",
      paragraphs: [
        "The entries below connect key statements to public documentation, repository records, completed workflow runs, or internal records. Each entry identifies its source, date when available, and evidence status as of December 28, 2026.",
      ],
      evidenceItems: [
        {
          category: "01. Celo-HaiTi identity and No Token Policy",
          description:
            "Canonical identity, mission, pillars, No Token Policy, founder role, governance hierarchy, and the distinction between planned and operational status.",
          evidenceStatus: "Verified repository evidence",
          href: "https://github.com/Celo-HaiTi/celoht-siteweb/blob/main/CANONICAL_TRUTH.md",
          linkLabel: "CANONICAL_TRUTH.md",
          relatedLinks: [
            {
              href: "https://github.com/Celo-HaiTi/celoht-siteweb/blob/main/docs/no-token-policy.md",
              linkLabel: "Official No Token Policy",
            },
          ],
        },
        {
          category: "02. Governance and Founder role",
          description:
            "Published governance model: collective decision-making, proposal and decision distinction, and Founder status without unilateral authority.",
          evidenceStatus: "Verified repository evidence",
          href: "https://github.com/Celo-HaiTi/celoht-governance/blob/main/GOVERNANCE.md",
          linkLabel: "Official Celo-HaiTi governance policy",
        },
        {
          category: "03. Official Celo-HaiTi repositories",
          description:
            "Official Celo-HaiTi organization, flagship repository, website repository, dApp repository, and smart-contract repository references.",
          evidenceStatus: "Verified public evidence",
          href: "https://github.com/Celo-HaiTi",
          linkLabel: "Celo-HaiTi GitHub organization",
        },
        {
          category: "04. dApp source and website records",
          description:
            "The official Celo-HaiTi GitHub organization links the website and dApp repositories; the dApp repository is the source for application and wallet functionality.",
          date: "Repository available as of December 28, 2026",
          evidenceStatus: "Verified public evidence",
          href: "https://github.com/Celo-HaiTi/celoht-dapp",
          linkLabel: "celoht-dapp",
          relatedLinks: [
            {
              href: "https://github.com/Celo-HaiTi/celoht-siteweb",
              linkLabel: "CeloHT website repository",
            },
          ],
        },
        {
          category: "05. December 19 technical validation",
          description:
            "December 19 record: 141 automated tests and 14 browser E2E tests passed; lint and TypeScript passed; custom-domain build passed.",
          date: "December 19, 2026",
          evidenceStatus: "Verified public evidence",
          href: "https://github.com/Celo-HaiTi/celoht-dapp/actions/runs/50549249576",
          linkLabel: "December 19 automated workflow run",
          relatedLinks: [
            {
              href: "https://github.com/Celo-HaiTi/celoht-dapp/commit/108707ce2dc4e99a4a16e926d674c213094009ca",
              linkLabel: "December 19 source commit",
            },
            {
              href: "https://github.com/Celo-HaiTi/celoht-dapp/blob/main/PLATFORM_AUDIT_2026-12-19.md",
              linkLabel: "December 19 platform audit",
            },
          ],
        },
        {
          category: "06. December 20 Academy build and test run",
          description:
            "December 20 Academy run: 148 automated tests and 14 E2E tests passed; lint and TypeScript passed; custom-domain build passed; 93 static routes generated.",
          date: "December 20, 2026",
          evidenceStatus: "Verified public evidence",
          href: "https://github.com/Celo-HaiTi/celoht-dapp/actions/runs/50560744902",
          linkLabel: "December 20 automated workflow run",
          relatedLinks: [
            {
              href: "https://github.com/Celo-HaiTi/celoht-dapp/commit/7592bcdf888c9d91c0963ccbcc6d270703062d61",
              linkLabel: "December 20 source commit",
            },
            {
              href: "https://github.com/Celo-HaiTi/celoht-dapp/blob/main/ACADEMY_COMPLETION_REPORT_2026-12-20.md",
              linkLabel: "Academy completion report",
            },
          ],
        },
        {
          category: "07. Celo Sepolia network configuration",
          description:
            "Public dApp interface endpoint and Celo Sepolia Testnet configuration; Chain ID 11142220.",
          evidenceStatus: "Verified public evidence",
          href: "https://app.celoht.com/",
          linkLabel: "Official dApp",
          relatedLinks: [
            {
              href: "https://github.com/Celo-HaiTi/celoht-dapp",
              linkLabel: "dApp source repository",
            },
          ],
        },
        {
          category: "08. December 19 read-only network checks",
          description:
            "December 19 read-only network and contract bytecode checks. These do not establish wallet signing or state-changing transactions.",
          date: "December 19, 2026",
          evidenceStatus: "Verified public evidence",
          href: "https://github.com/Celo-HaiTi/celoht-dapp/blob/main/PLATFORM_AUDIT_2026-12-19.md",
          linkLabel: "December 19 platform audit",
          relatedLinks: [
            {
              href: "https://github.com/Celo-HaiTi/celoht-dapp/commit/108707ce2dc4e99a4a16e926d674c213094009ca",
              linkLabel: "Audit source commit",
            },
            {
              href: "https://github.com/Celo-HaiTi/celoht-dapp/actions/runs/50549249576",
              linkLabel: "Automated workflow run",
            },
          ],
        },
        {
          category: "09. Community assistance estimate",
          description:
            "The 472 guidance/accompaniment figure is a community reporting estimate. It excludes dApp users, verified wallet holders, customers, and transactions.",
          date: "Internal community reporting through December 28, 2026",
          evidenceStatus: "Self-reported / internal record",
        },
        {
          category: "10. Agent Network cohort and year-end activity",
          description:
            "Initial cohort: 38 participants (23 Haiti, 15 diaspora). Year-end active contributors: 9 (1 Haiti, 1 Brazil, 3 Chile, 4 United States). Participation was voluntary and unpaid.",
          date: "End of 2026",
          evidenceStatus: "Self-reported / internal record",
        },
        {
          category: "11. Léogâne nursery and original photographs",
          description:
            "The nursery was documented on June 11, 2026. The four original photographs show seedlings and prepared planting areas and appear directly below the Tree Nursery subsection.",
          date: "June 11, 2026",
          evidenceStatus: "Self-reported / internal record",
          href: "https://github.com/Celo-HaiTi/celoht-siteweb/commit/17bf207bd5cf7e5546581f6b67831c3d4540e547",
          linkLabel: "Commit adding the four original photographs",
        },
        {
          category: "12. Palmiste-à-Vin pilot and irrigation needs",
          description:
            "Our internal project records place the pilot in Palmiste-à-Vin and identify irrigation as a need. Public pillar documentation describes the reforestation program as being in the design and pilot phase.",
          evidenceStatus: "Self-reported / internal record",
          href: "https://github.com/Celo-HaiTi/CeloHT/blob/main/reforestation.md",
          linkLabel: "CeloHT reforestation documentation",
        },
        {
          category: "13. Planned April 2027 planting activity",
          description:
            "We plan a planting activity on April 12, 2027 and aim to continue planting throughout 2027; these plans are not completed 2026 activities.",
          date: "Planned for April 12, 2027",
          evidenceStatus: "Self-reported / internal record",
        },
        {
          category: "14. Academy catalog and lesson-position counts",
          description:
            "Our source catalog contains 60 course entries across 12 categories. The audit recorded 3,640 lesson positions per language and 18,200 language-position entries across five languages; no course passed the complete content publication audit.",
          date: "December 20, 2026",
          evidenceStatus: "Self-reported / internal record",
          href: "https://github.com/Celo-HaiTi/celoht-dapp/blob/main/courses.ts",
          linkLabel: "Academy course catalog source",
          relatedLinks: [
            {
              href: "https://github.com/Celo-HaiTi/celoht-dapp/blob/main/ACADEMY_COMPLETION_REPORT_2026-12-20.md",
              linkLabel: "December 20 Academy completion report",
            },
            {
              href: "https://github.com/Celo-HaiTi/celoht-dapp/actions/runs/50560744902",
              linkLabel: "December 20 automated workflow run",
            },
          ],
        },
        {
          category: "15. Academy academic and translation review",
          description:
            "All 60 catalog entries are in_review and not_reviewed. The audit recorded no complete professional translations, professional reviews, or academically approved and published lesson pages.",
          date: "December 20, 2026",
          evidenceStatus: "Verified public evidence",
          href: "https://github.com/Celo-HaiTi/celoht-dapp/blob/main/reports/ACADEMY_AUDIT_2026-12-20.md",
          linkLabel: "December 20 Academy audit",
          relatedLinks: [
            {
              href: "https://github.com/Celo-HaiTi/celoht-dapp/commit/7592bcdf888c9d91c0963ccbcc6d270703062d61",
              linkLabel: "Academy audit source commit",
            },
            {
              href: "https://github.com/Celo-HaiTi/celoht-dapp/actions/runs/50560744902",
              linkLabel: "Academy automated workflow run",
            },
          ],
        },
        {
          category: "16. FreClean prospective collaboration status",
          description:
            "FreClean is an independent business and a prospective strategic collaborator. We claim no executed partnership agreement or committed funding.",
          evidenceStatus: "Self-reported / internal record",
          href: "https://github.com/Celo-HaiTi/CeloHT/blob/main/PARTNERSHIPS.md",
          linkLabel: "CeloHT partnerships policy",
        },
        {
          category: "17. FreClean business profile and founding date",
          description:
            "FreClean's official website describes its cleaning and household-care business and its roots in Léogâne. The April 16, 2025 founding date comes from CeloHT's internal record.",
          date: "April 16, 2025",
          evidenceStatus: "Self-reported / internal record",
          href: "https://freclean.com/",
          linkLabel: "FreClean official website",
        },
        {
          category: "18. CeloHT future priorities",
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
          "Our 2026 account of the work we carried forward across education, community support, digital access, and reforestation, including the constraints we faced and the work ahead.",
          locale,
        )}
        tone="gold"
        simple
      />
      <Section>
        <div className="grid gap-8 lg:grid-cols-[13rem_minmax(0,1fr)]">
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <nav
              aria-label={text("Report contents", locale)}
              className="border-l border-parchment-100/15 pl-4"
            >
              <p className="font-mono text-[0.62rem] uppercase tracking-[0.16em] text-gold-300">
                {text("Contents", locale)}
              </p>
              <ol className="mt-3 space-y-2 text-sm">
                {sections.map((section) => (
                  <li key={section.title}>
                    <a
                      className="block text-parchment-100/70 hover:text-gold-300"
                      href={`#section-${section.id}`}
                    >
                      {text(section.title, locale)}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </aside>
          <div className="space-y-12">
            {sections.map((section) => (
              <article
                id={`section-${section.id}`}
                key={section.title}
                className="scroll-mt-28 border-b border-parchment-100/15 pb-10 last:border-b-0"
              >
                <h2 className="font-display text-2xl font-semibold sm:text-3xl">
                  {text(section.title, locale)}
                </h2>
                <div className="mt-5 space-y-4 text-base leading-7 text-ink-soft">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{text(paragraph, locale)}</p>
                  ))}
                  {section.academyImage && (
                    <div className="mt-8 max-w-3xl">
                      <CelohtAcademyImage simple />
                    </div>
                  )}
                  {section.subsections?.map((subsection) => (
                    <div className="space-y-4 pt-3" key={subsection.title}>
                      <h3 className="font-display text-xl font-semibold text-parchment-100 sm:text-2xl">
                        {text(subsection.title, locale)}
                      </h3>
                      {subsection.paragraphs.map((paragraph) => (
                        <p key={paragraph}>{text(paragraph, locale)}</p>
                      ))}
                      {subsection.nurseryGallery && (
                        <NurseryPhotoGallery simple />
                      )}
                    </div>
                  ))}
                  {section.academyLink && (
                    <a
                      className="inline-flex font-semibold text-gold-300 underline decoration-gold-300/30 underline-offset-4 hover:text-gold-100"
                      href="https://app.celoht.com/learn/"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {text("View CeloHT Academy", locale)}
                    </a>
                  )}
                  {section.courseCatalog && (
                    <div className="mt-8">
                      <h3 className="font-display text-xl font-semibold text-parchment-100 sm:text-2xl">
                        {text(
                          "Course catalog: 60 entries in 12 categories",
                          locale,
                        )}
                      </h3>
                      <p className="mt-2 text-sm leading-6">
                        {text(
                          "We translate the course titles below for readers. The Academy's official source catalog remains in English; these translations do not mean the course content is complete, professionally reviewed, or academically approved.",
                          locale,
                        )}
                      </p>
                      <div className="mt-6 grid gap-4 md:grid-cols-2">
                        {academyCatalog.map((group) => (
                          <section className="space-y-3" key={group.category}>
                            <h4 className="font-semibold leading-6 text-gold-300">
                              {text(group.category, locale)}
                            </h4>
                            <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-6">
                              {group.courses.map((course) => (
                                <li className="pl-1" key={course}>
                                  {localizedCourseTitle(course, locale)}
                                </li>
                              ))}
                            </ol>
                          </section>
                        ))}
                      </div>
                    </div>
                  )}
                  {section.evidenceItems && (
                    <div className="mt-6 space-y-3">
                      {section.evidenceItems.map((item, index) => (
                        <div
                          key={`${item.category}-${item.description}-${index}`}
                          className="border-t border-parchment-100/10 pt-4"
                        >
                          <p className="font-mono text-[0.62rem] uppercase tracking-[0.12em] text-gold-300">
                            {evidenceCategoryLabel(item.category, locale)}
                          </p>
                          <p className="mt-2 text-sm leading-6">
                            {text(item.description, locale)}
                          </p>
                          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs">
                            {item.date && (
                              <span>
                                <strong>{text("Date", locale)}:</strong>{" "}
                                {text(item.date, locale)}
                              </span>
                            )}
                            <span>
                              <strong>
                                {text("Evidence status", locale)}:
                              </strong>{" "}
                              {text(item.evidenceStatus, locale)}
                            </span>
                            {[
                              ...(item.href
                                ? [
                                    {
                                      href: item.href,
                                      linkLabel:
                                        item.linkLabel ?? "View source",
                                    },
                                  ]
                                : []),
                              ...(item.relatedLinks ?? []),
                            ].map((link) => (
                              <a
                                className="font-semibold text-gold-300 underline decoration-gold-300/30 underline-offset-4 hover:text-gold-100"
                                href={link.href}
                                key={`${link.href}-${link.linkLabel}`}
                                target={
                                  link.href.startsWith("http")
                                    ? "_blank"
                                    : undefined
                                }
                                rel={
                                  link.href.startsWith("http")
                                    ? "noopener noreferrer"
                                    : undefined
                                }
                              >
                                {text(link.linkLabel, locale)}
                              </a>
                            ))}
                          </div>
                        </div>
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
