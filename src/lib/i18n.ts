import localizedRoutes from "@/lib/localized-routes.json";
import { homeTranslations } from "@/lib/translations-home";
import { sharedTranslations } from "@/lib/translations-shared";
import { treeGuideTranslations } from "@/lib/translations-tree-guide";
import { searchTranslations } from "@/lib/translations-search";
import { contentPageTranslations } from "@/lib/translations-content-pages";
import { corePageTranslations } from "@/lib/translations-core-pages";
import { technicalPageTranslations } from "@/lib/translations-technical-pages";
import { portugueseTranslations } from "@/lib/translations-portuguese";

export type Locale = "en" | "fr" | "ht" | "es" | "pt";

export const locales: Locale[] = ["en", "fr", "ht", "es", "pt"];

export const routeSlugs: Record<
  string,
  Record<Locale, string>
> = localizedRoutes;

const routeKeysByLocale: Record<Locale, Record<string, string>> = {
  en: {},
  fr: {},
  ht: {},
  es: {},
  pt: {},
};

for (const [routeKey, slugs] of Object.entries(routeSlugs)) {
  for (const locale of locales) {
    routeKeysByLocale[locale][slugs[locale]] = routeKey;
  }
}

export const localeNames: Record<Locale, string> = {
  en: "English",
  fr: "Français",
  ht: "Kreyòl Ayisyen",
  es: "Español",
  pt: "Português (Brasil)",
};

export const localeHtml: Record<Locale, string> = {
  en: "en",
  fr: "fr",
  ht: "ht",
  es: "es",
  pt: "pt-BR",
};

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}

export function getLocaleFromPathname(pathname: string): Locale {
  const firstSegment = (pathname ?? "").split("/").filter(Boolean)[0];
  return firstSegment && isLocale(firstSegment) ? firstSegment : "en";
}

export function getLocalizedRouteKey(
  slug: string,
  locale: Locale,
): string | undefined {
  return (
    routeKeysByLocale[locale][slug] ?? (slug in routeSlugs ? slug : undefined)
  );
}

export function localizedHref(href: string, locale: Locale): string {
  if (!href.startsWith("/") || href.startsWith("//")) return href;

  const suffixIndex = href.search(/[?#]/);
  const path = suffixIndex < 0 ? href : href.slice(0, suffixIndex);
  const suffix = suffixIndex < 0 ? "" : href.slice(suffixIndex);
  const localePrefix = path.match(/^\/(en|fr|ht|es|pt)(?=\/|$)/);
  const sourceLocale = localePrefix?.[1] as Locale | undefined;
  const unprefixedPath = localePrefix
    ? path.slice(localePrefix[0].length)
    : path;
  const routeSlug = unprefixedPath.replace(/^\/|\/$/g, "");
  const routeKey = getLocalizedRouteKey(routeSlug, sourceLocale ?? "en");

  if (routeKey !== undefined) {
    const localizedSlug = routeSlugs[routeKey][locale];
    if (locale === "en") {
      const englishPath =
        routeKey === "reforestation/plant-a-tree"
          ? `/en/${localizedSlug}`
          : localizedSlug
            ? `/${localizedSlug}`
            : "/";
      return `${englishPath}${suffix}`;
    }

    const localizedPath = localizedSlug
      ? `/${locale}/${localizedSlug}`
      : `/${locale}/`;
    return `${localizedPath}${suffix}`;
  }

  if (sourceLocale === locale) return href;
  const fallbackPath = routeSlug ? `/${routeSlug}` : "";
  const localizedPath =
    locale === "en"
      ? fallbackPath || "/"
      : `${fallbackPath ? `/${locale}${fallbackPath}` : `/${locale}/`}`;
  return `${localizedPath}${suffix}`;
}

export function switchLocalePath(pathname: string, locale: Locale): string {
  const localizedPath = localizedHref(pathname, locale);
  const suffixIndex = localizedPath.search(/[?#]/);
  const path =
    suffixIndex < 0 ? localizedPath : localizedPath.slice(0, suffixIndex);
  const suffix = suffixIndex < 0 ? "" : localizedPath.slice(suffixIndex);
  return `${path.endsWith("/") ? path : `${path}/`}${suffix}`;
}

const translations: Record<Locale, Record<string, string>> = {
  en: {},
  pt: {
    "Building the Future of Digital Access.":
      "Construindo o Futuro do Acesso Digital.",
    "CeloHT is an open-source initiative developing accessible digital infrastructure across education, financial access, community networks, and environmental sustainability.":
      "CeloHT é uma iniciativa de código aberto que desenvolve infraestrutura digital acessível nas áreas de educação, acesso financeiro, redes comunitárias e sustentabilidade ambiental.",
  },
  fr: {
    "Initial cohort": "Cohorte initiale",
    "38 participants": "38 participants",
    "23 in Haiti · 15 in the diaspora": "23 en Haïti · 15 dans la diaspora",
    "Year-end active tracking": "Suivi des actifs en fin d’année",
    "9 contributors": "9 contributeurs",
    "Haiti 1 · Brazil 1 · Chile 3 · United States 4":
      "Haïti 1 · Brésil 1 · Chili 3 · États-Unis 4",
    "Initial participation and year-end active contribution are separate measures. Participation was voluntary and unpaid, and there was no joining fee. Insecurity, violence, displacement, and difficult operating conditions in Haiti affected participation.":
      "La participation initiale et la contribution active en fin d’année sont des mesures distinctes. La participation était volontaire et non rémunérée, sans frais d’adhésion. L’insécurité, la violence, les déplacements et les conditions difficiles en Haïti ont affecté la participation.",
    "The Academy is using written lessons, exercises, assessments, and progression based on passing assessments. It supports Haitian Creole, English, Spanish, French, and Brazilian Portuguese. A community testing announcement was published on December 24, 2026.":
      "L’Académie utilise des leçons écrites, des exercices, des évaluations et une progression fondée sur la réussite des évaluations. Elle prend en charge le créole haïtien, l’anglais, l’espagnol, le français et le portugais brésilien. Une annonce de test communautaire a été publiée le 24 décembre 2026.",
    "Technical development, course structures, community testing, linguistic review, and academic review and approval are separate stages. Community testing does not establish academic accreditation or completed academic validation.":
      "Le développement technique, les structures de cours, les tests communautaires, la revue linguistique et la revue académique sont des étapes distinctes. Les tests communautaires ne constituent pas une accréditation académique ni une validation académique terminée.",
    "CeloHT's 2026 year-end report documents community engagement and technical testing separately from independently measured outcomes. It does not present the nursery, community guidance, or testnet checks as verified impact totals.":
      "Le rapport de fin d’année 2026 de CeloHT distingue l’engagement communautaire et les essais techniques des résultats mesurés indépendamment. Il ne présente ni la pépinière, ni l’accompagnement communautaire, ni les contrôles testnet comme des totaux d’impact vérifiés.",
    "CeloHT publicly presented an existing tree nursery on June 11, 2026. A pilot project is being developed in the Fifth Communal Section of Palmiste-à-Vin, Léogâne, Haiti, with community and farmer engagement, irrigation and water-access challenges, and a need for institutional and financial partnerships. April 12, 2027 is a planned planting session, not a completed activity.":
      "CeloHT a présenté publiquement une pépinière existante le 11 juin 2026. Un pilote est en développement dans la 5e section communale de Palmiste-à-Vin, Léogâne, Haïti. Le 12 avril 2027 reste une séance prévue, non réalisée.",
    "The dApp is undergoing testing on Celo Sepolia (Chain ID 11142220). A December 19, 2026 audit reported 141 automated tests passed, 14 browser end-to-end tests passed, lint and TypeScript checks passed, a custom-domain build passed, and the public endpoint returned HTTP 200. Read-only checks confirmed the configured network and deployed contract code.":
      "La dApp est testée sur Celo Sepolia (Chain ID 11142220). Un audit du 19 décembre 2026 a confirmé 141 tests automatisés, 14 tests navigateur, les contrôles lint et TypeScript, une compilation de domaine personnalisé et HTTP 200.",
    "Backend health returned HTTP 503 because the rate-limit store was unavailable. These checks do not verify successful real wallet-signing operations or state-changing blockchain transactions. The dApp remains in testnet development, not a fully operational mainnet product.":
      "La santé du backend a renvoyé HTTP 503, car le stockage des limites de débit était indisponible. Ces contrôles ne vérifient pas les signatures réelles ni les transactions modifiant l’état.",
    "A dated report covering education, Agent Network, reforestation, technical development, and documented community engagement. The 2026 report is already published.":
      "Un rapport daté couvrant l’éducation, le réseau d’agents, le reboisement, le développement technique et l’engagement communautaire documenté.",
    The: "Le",
    "CeloHT 2026 Year-End Report": "Rapport annuel 2026 de CeloHT",
    "documents completed activity, existing infrastructure, community engagement, testnet development, challenges, and planned work.":
      "documente les activités réalisées, l’infrastructure existante, l’engagement communautaire, le développement testnet, les défis et les travaux prévus.",
    "2026 Year-End Report": "Rapport annuel 2026",
    "2026 participation": "Participation en 2026",
    "Initial cohort and active contribution":
      "Cohorte initiale et contribution active",
    "CeloHT Academy": "Académie CeloHT",
    "CeloHT Academy learning platform":
      "Plateforme d’apprentissage Académie CeloHT",
    "Development and responsible community testing":
      "Développement et test communautaire responsable",
    "2026 report and ongoing measurement": "Rapport 2026 et mesure continue",
    "Illustrative product preview. Displayed balances, transactions, activities, and indicators demonstrate intended interface functionality. They are not records of actual user transactions or verified real-world impact.":
      "Aperçu illustratif du produit. Les soldes, transactions, activités et indicateurs affichés démontrent la fonctionnalité prévue. Ils ne représentent pas des transactions réelles ni un impact réel vérifié.",
    "Existing nursery and Léogâne pilot":
      "Pépinière existante et pilote de Léogâne",
    "2027 Roadmap": "Feuille de route 2027",
    "Build reliability before expansion":
      "Renforcer la fiabilité avant l’expansion",
    "CeloHT's priorities reflect completed 2026 foundations, ongoing development, and conditional objectives. Testnet progress is not presented as production readiness.":
      "Les priorités de CeloHT reflètent les fondations 2026 réalisées, les développements en cours et les objectifs conditionnels. Les progrès sur le réseau de test ne constituent pas une préparation à la production.",
    "Annual report": "Rapport annuel",
    "Review 2026 before 2027 priorities":
      "Examiner 2026 avant les priorités 2027",
    "Follow progress with context": "Suivre les progrès avec leur contexte",
    "Monthly updates and public evidence should distinguish activity from verified outcomes.":
      "Les mises à jour mensuelles et les preuves publiques doivent distinguer les activités des résultats vérifiés.",
    "Current development status": "État actuel du développement",
    "Celo Sepolia testnet, not a mainnet product":
      "Réseau de test Celo Sepolia, pas un produit sur le réseau principal",
    Language: "Langue",
    "Change language": "Changer de langue",
    "Primary navigation": "Navigation principale",
    "Mobile navigation": "Navigation mobile",
    "Open menu": "Ouvrir le menu",
    "Close menu": "Fermer le menu",
    "Skip to main content": "Aller au contenu principal",
    Breadcrumb: "Fil d’Ariane",
    Home: "Accueil",
    "Search language": "Langue de recherche",
    "Open CeloHT wallet access": "Ouvrir l’accès au portefeuille CeloHT",
    "Wallet access": "Accès au portefeuille",
    Learn: "Apprendre",
    Agents: "Agents",
    Impact: "Impact",
    Payments: "Paiements",
    "CeloHT · Finance": "CeloHT · Finance",
    "Connected wallet": "Portefeuille connecté",
    "Wallet connected": "Portefeuille connecté",
    "Portfolio balance": "Solde du portefeuille",
    "Stable value": "Valeur stable",
    Send: "Envoyer",
    Receive: "Recevoir",
    Apps: "Applications",
    "Product foundations": "Fondations du produit",
    "Live preview": "Aperçu en direct",
    "Learn more about the platform": "En savoir plus sur la plateforme",
    "Impact, honestly reported": "Impact, rapporté avec honnêteté",
    "Learn, access, participate, create impact.":
      "Apprendre, accéder, participer, créer un impact.",
    "Send, receive, and participate in local flows.":
      "Envoyez, recevez et participez aux flux locaux.",
    "This page hasn’t taken root yet": "Cette page n’a pas encore pris racine",
    "The page you’re looking for doesn’t exist, or it moved. Try the homepage, or search for what you need.":
      "La page que vous cherchez n’existe pas ou a changé d’adresse. Essayez la page d’accueil ou recherchez ce dont vous avez besoin.",
    "Back to home": "Retour à l’accueil",
    "Browse documentation": "Voir la documentation",
    "The CeloHT product layer": "La couche produit CeloHT",
    "A usable platform for learning, wallets, payments, and community participation.":
      "Une plateforme utilisable pour apprendre, gérer les portefeuilles, effectuer des paiements et participer à la communauté.",
    "Connect a wallet in a familiar mobile-first flow.":
      "Connectez un portefeuille dans un parcours mobile familier.",
    "Learn through practical education and wallet onboarding.":
      "Apprenez grâce à une formation pratique et à l’intégration du portefeuille.",
    "Use trusted local support through the agent network.":
      "Utilisez l’accompagnement local de confiance offert par le réseau d’agents.",
    "Participate in reforestation and community impact programs.":
      "Participez aux programmes de reboisement et d’impact communautaire.",
    "A premium access layer for learning, wallets, and real-world participation.":
      "Une couche d’accès premium pour apprendre, utiliser les portefeuilles et participer concrètement.",
    "Learn more": "En savoir plus",
    "CeloHT exists because access is not only about software. It is about literacy, trust, local support, and a path that makes sense in everyday life. We build the conditions for people to understand, use, and benefit from digital tools with more confidence.":
      "CeloHT existe parce que l’accès ne concerne pas seulement les logiciels. Il s’agit aussi de littératie, de confiance, d’accompagnement local et d’un parcours adapté à la vie quotidienne. Nous créons les conditions permettant aux personnes de comprendre, d’utiliser et de tirer profit des outils numériques avec davantage de confiance.",
    "That is why our work starts with education, grows through community agents, and connects to reforestation and measurable impact. The goal is not a single feature. It is a working ecosystem people can participate in with clarity.":
      "C’est pourquoi notre travail commence par l’éducation, grandit grâce aux agents communautaires et rejoint le reboisement ainsi qu’un impact mesurable. L’objectif n’est pas une seule fonctionnalité, mais un écosystème fonctionnel auquel les gens peuvent participer avec clarté.",
    "CeloHT is a community-driven, open-source initiative built on top of the Celo ecosystem. It exists to expand financial inclusion through three permanent pillars: education, a decentralized network of community agents, and reforestation. This website is the public place to understand the mission, programs, safeguards, and progress. CeloHT is rooted in Haiti, with Haiti as its starting point and real-world context, while its open-source infrastructure is designed for broader applicability as the ecosystem develops.":
      "CeloHT est une initiative communautaire open source construite sur l’écosystème Celo. Elle vise à élargir l’inclusion financière autour de trois piliers permanents : l’éducation, un réseau décentralisé d’agents communautaires et le reboisement. Ce site présente publiquement la mission, les programmes, les garanties et les progrès. CeloHT est enracinée en Haïti, avec Haïti comme point de départ et contexte réel, tandis que son infrastructure open source est conçue pour s’étendre à mesure que l’écosystème se développe.",
    "Why CeloHT": "Pourquoi CeloHT",
    "Digital tools only work when people can actually enter them.":
      "Les outils numériques ne servent que lorsque les gens peuvent vraiment les utiliser.",
    "A Haitian approach to practical digital infrastructure.":
      "Une approche haïtienne d’une infrastructure numérique pratique.",
    "Open-source ecosystem": "Écosystème open source",
    "Public infrastructure that can be inspected, discussed, and improved.":
      "Une infrastructure publique qui peut être examinée, discutée et améliorée.",
    "Three pillars. One mission.": "Trois piliers. Une mission.",
    "Education, local access, and long-term resilience.":
      "Éducation, accès local et résilience durable.",
    "Start with understanding.": "Commencez par comprendre.",
    "Put people in the loop.": "Associez les communautés.",
    "Build for the long term.": "Construisez pour durer.",
    "Web3 infrastructure built in Haiti, designed for real-world access everywhere.":
      "Infrastructure Web3 construite en Haïti, conçue pour un accès réel partout.",
    "Building the Future of Digital Access.":
      "Construire l’avenir de l’accès numérique.",
    "CeloHT is an open-source Web3 initiative rooted in Haiti. It connects education, wallet access, community agents, digital payments, and reforestation through practical infrastructure that can evolve beyond a single geography.":
      "CeloHT est une initiative Web3 open source née en Haïti. Elle relie l’éducation, l’accès aux portefeuilles, les agents communautaires, les paiements numériques et le reboisement grâce à une infrastructure pratique qui peut dépasser une seule région.",
    "CeloHT is an open-source initiative developing accessible digital infrastructure across education, financial access, community networks, and environmental sustainability.":
      "CeloHT est une initiative open source qui développe une infrastructure numérique accessible dans les domaines de l’éducation, de l’accès financier, des réseaux communautaires et de la durabilité environnementale.",
    Search: "Rechercher",
    "Search the site": "Rechercher sur le site",
    "Search pages…": "Rechercher des pages…",
    "No pages match": "Aucune page ne correspond à",
    "Close search": "Fermer la recherche",
    "Read the CeloHT story": "Lire l'histoire de CeloHT",
    "Explore Projects & Public Infrastructure":
      "Explorer les projets et l’infrastructure publique",
    "Open CeloHT dApp": "Ouvrir la dApp CeloHT",
    "Explore the infrastructure": "Explorer l’infrastructure",
    Documentation: "Documentation",
    "Haitian-led": "Dirigé par des Haïtiens",
    "Built in public": "Construit publiquement",
    "Product preview": "Aperçu du produit",
    "Open ecosystem": "Écosystème ouvert",
    About: "À propos",
    "About CeloHT": "À propos de CeloHT",
    Mission: "Mission",
    Vision: "Vision",
    Governance: "Gouvernance",
    Transparency: "Transparence",
    Contact: "Contact",
    Education: "Éducation",
    Technology: "Technologie",
    Projects: "Projets",
    Community: "Communauté",
    "Read our mission": "Lire notre mission",
    "Read our vision": "Lire notre vision",
    "Built from within the community it serves":
      "Construit au sein de la communauté qu’il sert",
    "A community initiative, not a company":
      "Une initiative communautaire, pas une entreprise",
    "Clarity first": "La clarté d’abord",
    "What CeloHT is not": "Ce que CeloHT n’est pas",
    Origin: "Origine",
    "From Léogâne outward": "De Léogâne vers l’extérieur",
    "Want the full picture?": "Vous voulez avoir une vue complète ?",
    "Keep reading": "Continuer la lecture",
  },
  ht: {
    "Initial cohort": "Premye gwoup",
    "38 participants": "38 patisipan",
    "23 in Haiti · 15 in the diaspora": "23 an Ayiti · 15 nan dyaspora",
    "Year-end active tracking": "Swivi kontribitè aktif fen ane",
    "9 contributors": "9 kontribitè",
    "Haiti 1 · Brazil 1 · Chile 3 · United States 4":
      "Ayiti 1 · Brezil 1 · Chili 3 · Etazini 4",
    "Initial participation and year-end active contribution are separate measures. Participation was voluntary and unpaid, and there was no joining fee. Insecurity, violence, displacement, and difficult operating conditions in Haiti affected participation.":
      "Nou dwe separe patisipasyon nan premye gwoup la ak kontribisyon moun ki te toujou aktif nan fen ane a. Patisipasyon an te volontè, san peye, epi pa t gen frè pou antre. Ensekirite, vyolans, deplasman moun ak kondisyon travay ki difisil ann Ayiti te afekte patisipasyon an.",
    "The Academy is using written lessons, exercises, assessments, and progression based on passing assessments. It supports Haitian Creole, English, Spanish, French, and Brazilian Portuguese. A community testing announcement was published on December 24, 2026.":
      "Akademi a ap itilize leson ekri, egzèsis, evalyasyon ak pwogresyon ki baze sou reyisi evalyasyon yo. Li sipòte Kreyòl ayisyen, anglè, panyòl, franse ak Pòtigè brezilyen. Yo te pibliye yon anons pou tès kominotè le 24 desanm 2026.",
    "Technical development, course structures, community testing, linguistic review, and academic review and approval are separate stages. Community testing does not establish academic accreditation or completed academic validation.":
      "Devlopman teknik, estrikti kou yo, tès ak kominote a, revizyon lang, ak evalyasyon ak apwobasyon akademik se etap separe. Tès kominotè pa vle di kou yo akredite oswa deja pase validasyon akademik.",
    "CeloHT's 2026 year-end report documents community engagement and technical testing separately from independently measured outcomes. It does not present the nursery, community guidance, or testnet checks as verified impact totals.":
      "Nan rapò fen ane 2026 nou an, nou separe patisipasyon kominotè ak tès teknik ak rezilta ki mezire endepandamman. Nou pa prezante pepinyè a, èd nou bay nan kominote a oswa verifikasyon sou rezo tès la kòm chif enpak ki verifye.",
    "CeloHT publicly presented an existing tree nursery on June 11, 2026. A pilot project is being developed in the Fifth Communal Section of Palmiste-à-Vin, Léogâne, Haiti, with community and farmer engagement, irrigation and water-access challenges, and a need for institutional and financial partnerships. April 12, 2027 is a planned planting session, not a completed activity.":
      "Nan dat 11 jen 2026, nou te prezante pepinyè ki deja egziste nan Leyogàn, ansanm ak ti plant yo ak espas ki te prepare pou plante. N ap devlope pwojè pilòt la nan 5yèm seksyon kominal Palmiste-à-Vin, avèk patisipasyon kominote a ak moun k ap travay nan agrikilti. Aksè ak dlo ak irigasyon rete bezwen enpòtan, epi nou bezwen patenarya ak sipò finansye. Aktivite plante ki planifye pou 12 avril 2027 la poko fèt.",
    "The dApp is undergoing testing on Celo Sepolia (Chain ID 11142220). A December 19, 2026 audit reported 141 automated tests passed, 14 browser end-to-end tests passed, lint and TypeScript checks passed, a custom-domain build passed, and the public endpoint returned HTTP 200. Read-only checks confirmed the configured network and deployed contract code.":
      "DApp la ap pase tès sou Celo Sepolia (Chain ID 11142220). Nan odit 19 desanm 2026 la, 141 tès otomatik ak 14 tès bout-an-bout nan navigatè a te reyisi. Verifikasyon lint ak TypeScript yo te pase, konstriksyon pou domèn pèsonalize a te reyisi, epi pwen aksè piblik la te retounen HTTP 200. Verifikasyon ki pa t modifye done yo te konfime rezo ki te konfigire a ak kòd kontra ki te deplwaye a.",
    "Backend health returned HTTP 503 because the rate-limit store was unavailable. These checks do not verify successful real wallet-signing operations or state-changing blockchain transactions. The dApp remains in testnet development, not a fully operational mainnet product.":
      "Sèvis backend la te retounen HTTP 503 paske sistèm ki jere limit demann yo pa t disponib. Verifikasyon sa yo pa pwouve siyati tranzaksyon reyèl ak bous, ni tranzaksyon ki chanje done sou blòkchèn nan. DApp la toujou nan etap devlopman sou rezo tès la; li poko yon pwodui ki fonksyone nèt sou rezo prensipal la.",
    "A dated report covering education, Agent Network, reforestation, technical development, and documented community engagement. The 2026 report is already published.":
      "Yon rapò ki gen dat sou edikasyon, Rezo Ajan, rebwazman, devlopman teknik ak angajman kominotè.",
    The: "La",
    "CeloHT 2026 Year-End Report": "Rapò Fen Ane 2026 CeloHT",
    "documents completed activity, existing infrastructure, community engagement, testnet development, challenges, and planned work.":
      "dokimante aktivite ki fèt, enfrastrikti ki egziste, angajman kominotè, devlopman testnet, defi ak travay ki planifye.",
    "2026 Year-End Report": "Rapò Fen Ane 2026",
    "2026 participation": "Patisipasyon 2026",
    "Initial cohort and active contribution":
      "Premye gwoup ak kontribisyon aktif",
    "CeloHT Academy": "Akademi CeloHT",
    "CeloHT Academy learning platform": "Platfòm aprantisaj Akademi CeloHT",
    "Development and responsible community testing":
      "Devlopman ak tès kominotè responsab",
    "2026 report and ongoing measurement": "Rapò 2026 ak mezi kontinyèl",
    "Illustrative product preview. Displayed balances, transactions, activities, and indicators demonstrate intended interface functionality. They are not records of actual user transactions or verified real-world impact.":
      "Yon apèsi ilistratif sou pwodwi a. Balans, tranzaksyon, aktivite ak endikatè yo montre fonksyonalite entèfas yo vle. Yo pa dosye sou tranzaksyon itilizatè reyèl oswa enpak reyèl verifye.",
    "Existing nursery and Léogâne pilot":
      "Pepinye ki egziste deja ak pwojè pilòt Léogâne",
    "2027 Roadmap": "Plan 2027",
    "Build reliability before expansion": "Ranfòse fyab anvan nou elaji",
    "CeloHT's priorities reflect completed 2026 foundations, ongoing development, and conditional objectives. Testnet progress is not presented as production readiness.":
      "Priyorite CeloHT yo reflete fondasyon 2026 ki te fèt, devlopman k ap kontinye ak objektif kondisyonèl. Pwogrè sou rezo tès pa vle di pwodui a pare pou pwodiksyon.",
    "Annual report": "Rapò anyèl",
    "Review 2026 before 2027 priorities": "Revize 2026 anvan priyorite 2027",
    "Follow progress with context": "Swiv pwogrè ak kontèks",
    "Monthly updates and public evidence should distinguish activity from verified outcomes.":
      "Mizajou chak mwa ak prèv piblik yo dwe distenge aktivite ak rezilta ki verifye.",
    "Current development status": "Eta devlopman aktyèl",
    "Celo Sepolia testnet, not a mainnet product":
      "Rezo tès Celo Sepolia, pa yon pwodui sou rezo prensipal",
    Language: "Lang",
    "Change language": "Chanje lang",
    "Primary navigation": "Navigasyon prensipal",
    "Mobile navigation": "Navigasyon mobil",
    "Open menu": "Louvri meni a",
    "Close menu": "Fèmen meni a",
    "Skip to main content": "Ale dirèkteman nan kontni prensipal la",
    Breadcrumb: "Chemen navigasyon",
    Home: "Akèy",
    "Search language": "Lang rechèch",
    "Open CeloHT wallet access": "Louvri aksè nan bous CeloHT",
    "Wallet access": "Aksè bous",
    Learn: "Aprann",
    Agents: "Ajan",
    Impact: "Enpak",
    Payments: "Peman",
    "CeloHT · Finance": "CeloHT · Finans",
    "Connected wallet": "Bous konekte",
    "Wallet connected": "Bous la konekte",
    "Portfolio balance": "Balans pòtfèy",
    "Stable value": "Valè ki estab",
    Send: "Voye",
    Receive: "Resevwa",
    Apps: "Aplikasyon",
    "Product foundations": "Baz pwodui a",
    "Live preview": "Apèsi an dirèk",
    "Learn more about the platform": "Aprann plis sou platfòm nan",
    "Impact, honestly reported": "Enpak, rapòte onètman",
    "Learn, access, participate, create impact.":
      "Aprann, jwenn aksè, patisipe, kreye enpak.",
    "Send, receive, and participate in local flows.":
      "Voye, resevwa, epi patisipe nan sikilasyon lokal yo.",
    "This page hasn’t taken root yet": "Paj sa a poko pran rasin",
    "The page you’re looking for doesn’t exist, or it moved. Try the homepage, or search for what you need.":
      "Paj w ap chèche a pa egziste, oswa li chanje kote. Eseye paj dakèy la, oubyen chèche sa w bezwen an.",
    "Back to home": "Retounen nan paj dakèy la",
    "Browse documentation": "Gade dokiman yo",
    "The CeloHT product layer": "Kouch pwodui CeloHT",
    "A usable platform for learning, wallets, payments, and community participation.":
      "Yon platfòm itil pou aprantisaj, bous, peman ak patisipasyon kominote.",
    "Connect a wallet in a familiar mobile-first flow.":
      "Konekte yon bous nan yon pwosesis mobil ki fasil pou konprann.",
    "Learn through practical education and wallet onboarding.":
      "Aprann gras ak edikasyon pratik ak entwodiksyon sou bous.",
    "Use trusted local support through the agent network.":
      "Sèvi ak sipò lokal ou ka fè konfyans atravè rezo ajan an.",
    "Participate in reforestation and community impact programs.":
      "Patisipe nan pwogram rebwazman ak enpak kominote.",
    "A premium access layer for learning, wallets, and real-world participation.":
      "Yon kouch aksè espesyal pou aprann, itilize bous ak patisipe nan lavi reyèl.",
    "Learn more": "Aprann plis",
    "CeloHT exists because access is not only about software. It is about literacy, trust, local support, and a path that makes sense in everyday life. We build the conditions for people to understand, use, and benefit from digital tools with more confidence.":
      "CeloHT egziste paske aksè pa sèlman sou lojisyèl. Li genyen ladan li alfabetizasyon, konfyans, sipò lokal ak yon chemen ki fè sans nan lavi chak jou. Nou kreye kondisyon pou moun yo ka konprann, itilize epi tire pwogrè nan zouti dijital yo ak plis konfyans.",
    "That is why our work starts with education, grows through community agents, and connects to reforestation and measurable impact. The goal is not a single feature. It is a working ecosystem people can participate in with clarity.":
      "Se poutèt sa travay nou an kòmanse ak edikasyon, grandi gras ak ajan kominotè yo, epi konekte ak rebwazman ak enpak nou ka mezire. Objektif la pa yon sèl fonksyon; se yon ekosistèm ki fonksyone epi moun ka patisipe ladan l aklè.",
    "CeloHT is a community-driven, open-source initiative built on top of the Celo ecosystem. It exists to expand financial inclusion through three permanent pillars: education, a decentralized network of community agents, and reforestation. This website is the public place to understand the mission, programs, safeguards, and progress. CeloHT is rooted in Haiti, with Haiti as its starting point and real-world context, while its open-source infrastructure is designed for broader applicability as the ecosystem develops.":
      "CeloHT se yon inisyativ sous louvri ki soti nan kominote a epi ki bati sou ekosistèm Celo. Nou travay pou elaji enklizyon finansye atravè twa poto mitan: edikasyon, yon rezo ajan kominotè desantralize, ak rebwazman. Sit sa a se espas piblik kote moun ka dekouvri misyon nou, pwogram nou yo, mezi pwoteksyon nou yo ak pwogrè nou fè. CeloHT pran rasin li ann Ayiti; peyi a se pwen depa ak reyalite inisyativ la chita sou li. Pandan ekosistèm nan ap devlope, enfrastrikti sous louvri nou an fèt pou sèvi pi lwen pase yon sèl peyi.",
    "Why CeloHT": "Poukisa CeloHT",
    "Digital tools only work when people can actually enter them.":
      "Zouti dijital yo sèlman sèvi lè moun ka reyèlman itilize yo.",
    "A Haitian approach to practical digital infrastructure.":
      "Yon apwòch ayisyen pou yon enfrastrikti dijital pratik.",
    "Open-source ecosystem": "Ekosistèm sous louvri",
    "Public infrastructure that can be inspected, discussed, and improved.":
      "Yon enfrastrikti piblik moun ka verifye, diskite ak amelyore.",
    "Three pillars. One mission.": "Twa poto mitan. Yon sèl misyon.",
    "Education, local access, and long-term resilience.":
      "Edikasyon, aksè lokal ak kapasite pou reziste sou tan.",
    "Start with understanding.": "Kòmanse ak konpreyansyon.",
    "Put people in the loop.": "Mete moun yo nan pwosesis la.",
    "Build for the long term.": "Bati pou tan kap vini an.",
    "Web3 infrastructure built in Haiti, designed for real-world access everywhere.":
      "Enfrastrikti Web3 bati an Ayiti, fèt pou moun ka jwenn aksè reyèl nenpòt kote.",
    "Building the Future of Digital Access.": "Bati avni aksè dijital la.",
    "CeloHT is an open-source Web3 initiative rooted in Haiti. It connects education, wallet access, community agents, digital payments, and reforestation through practical infrastructure that can evolve beyond a single geography.":
      "CeloHT se yon inisyativ Web3 sous louvri ki soti an Ayiti. Li konekte edikasyon, aksè nan bous, ajan kominote yo, peman dijital ak rebwa atravè yon enfrastrikti pratik ki ka elaji pi lwen pase yon sèl rejyon.",
    "CeloHT is an open-source initiative developing accessible digital infrastructure across education, financial access, community networks, and environmental sustainability.":
      "CeloHT se yon inisyativ sous louvri ki ap devlope enfrastrikti dijital aksesib nan domèn edikasyon, aksè finansye, rezo kominote ak dirabilite anviwònman.",
    Search: "Chèche",
    "Search the site": "Chèche sou sit la",
    "Search pages…": "Chèche paj yo…",
    "No pages match": "Pa gen paj ki koresponn ak",
    "Close search": "Fèmen rechèch la",
    "Read the CeloHT story": "Li istwa CeloHT",
    "Explore Projects & Public Infrastructure":
      "Eksplore pwojè ak enfrastrikti piblik",
    "Open CeloHT dApp": "Louvri dApp CeloHT",
    "Explore the infrastructure": "Eksplore enfrastrikti a",
    Documentation: "Dokimantasyon",
    "Haitian-led": "Moun Ayiti dirije",
    "Built in public": "Bati an piblik",
    "Product preview": "Apèsi sou pwodui a",
    "Open ecosystem": "Ekosistèm ouvè",
    About: "Sou CeloHT",
    "About CeloHT": "Sou CeloHT",
    Mission: "Misyon",
    Vision: "Vizyon",
    Governance: "Gouvènans",
    Transparency: "Transparans",
    Contact: "Kontak",
    Education: "Edukasyon",
    Technology: "Teknoloji",
    Projects: "Pwojè",
    Community: "Kominote",
    "Read our mission": "Li misyon nou",
    "Read our vision": "Li vizyon nou",
    "Built from within the community it serves": "Bati nan kominote li sèvi a",
    "A community initiative, not a company":
      "Yon inisyativ kominote, pa yon konpayi",
    "Clarity first": "Klète anvan tout bagay",
    "What CeloHT is not": "Sa CeloHT pa ye",
    Origin: "Orijin",
    "From Léogâne outward": "Soti Leyogàn pou rive pi lwen",
    "Want the full picture?": "Ou vle wè tout foto a?",
    "Keep reading": "Kontinye li",
  },
  es: {
    "Initial cohort": "Cohorte inicial",
    "38 participants": "38 participantes",
    "23 in Haiti · 15 in the diaspora": "23 en Haití · 15 en la diáspora",
    "Year-end active tracking": "Seguimiento activo al cierre",
    "9 contributors": "9 colaboradores",
    "Haiti 1 · Brazil 1 · Chile 3 · United States 4":
      "Haití 1 · Brasil 1 · Chile 3 · Estados Unidos 4",
    "Initial participation and year-end active contribution are separate measures. Participation was voluntary and unpaid, and there was no joining fee. Insecurity, violence, displacement, and difficult operating conditions in Haiti affected participation.":
      "La participación inicial y la contribución activa al cierre son medidas distintas. La participación fue voluntaria y no remunerada, sin cuota de ingreso.",
    "The Academy is using written lessons, exercises, assessments, and progression based on passing assessments. It supports Haitian Creole, English, Spanish, French, and Brazilian Portuguese. A community testing announcement was published on December 24, 2026.":
      "La Academia utiliza lecciones escritas, ejercicios, evaluaciones y progresión basada en aprobar evaluaciones. Admite criollo haitiano, inglés, español, francés y portugués brasileño.",
    "Technical development, course structures, community testing, linguistic review, and academic review and approval are separate stages. Community testing does not establish academic accreditation or completed academic validation.":
      "El desarrollo técnico, los cursos, las pruebas comunitarias y las revisiones lingüísticas y académicas son etapas distintas.",
    "CeloHT's 2026 year-end report documents community engagement and technical testing separately from independently measured outcomes. It does not present the nursery, community guidance, or testnet checks as verified impact totals.":
      "El informe de CeloHT documenta por separado la participación comunitaria y las pruebas técnicas de los resultados medidos independientemente.",
    "CeloHT publicly presented an existing tree nursery on June 11, 2026. A pilot project is being developed in the Fifth Communal Section of Palmiste-à-Vin, Léogâne, Haiti, with community and farmer engagement, irrigation and water-access challenges, and a need for institutional and financial partnerships. April 12, 2027 is a planned planting session, not a completed activity.":
      "CeloHT presentó públicamente un vivero existente el 11 de junio de 2026. Se desarrolla un piloto en Palmiste-à-Vin, Léogâne. El 12 de abril de 2027 es una jornada planificada, no realizada.",
    "The dApp is undergoing testing on Celo Sepolia (Chain ID 11142220). A December 19, 2026 audit reported 141 automated tests passed, 14 browser end-to-end tests passed, lint and TypeScript checks passed, a custom-domain build passed, and the public endpoint returned HTTP 200. Read-only checks confirmed the configured network and deployed contract code.":
      "La dApp se prueba en Celo Sepolia (Chain ID 11142220). Una auditoría del 19 de diciembre de 2026 confirmó 141 pruebas automatizadas, 14 pruebas navegador, lint y TypeScript y HTTP 200.",
    "Backend health returned HTTP 503 because the rate-limit store was unavailable. These checks do not verify successful real wallet-signing operations or state-changing blockchain transactions. The dApp remains in testnet development, not a fully operational mainnet product.":
      "La salud del backend devolvió HTTP 503 porque el almacén de límites no estaba disponible. Estas comprobaciones no verifican firmas reales ni transacciones que cambien el estado.",
    "A dated report covering education, Agent Network, reforestation, technical development, and documented community engagement. The 2026 report is already published.":
      "Un informe fechado sobre educación, red de agentes, reforestación, desarrollo técnico y participación comunitaria documentada.",
    The: "El",
    "CeloHT 2026 Year-End Report": "Informe de cierre de 2026 de CeloHT",
    "documents completed activity, existing infrastructure, community engagement, testnet development, challenges, and planned work.":
      "documenta la actividad realizada, la infraestructura existente, la participación comunitaria, el desarrollo testnet, los desafíos y el trabajo previsto.",
    "2026 Year-End Report": "Informe de cierre de 2026",
    "2026 participation": "Participación de 2026",
    "Initial cohort and active contribution":
      "Cohorte inicial y contribución activa",
    "CeloHT Academy": "Academia CeloHT",
    "CeloHT Academy learning platform":
      "Plataforma de aprendizaje de Academia CeloHT",
    "Development and responsible community testing":
      "Desarrollo y pruebas comunitarias responsables",
    "2026 report and ongoing measurement":
      "Informe de 2026 y medición continua",
    "Illustrative product preview. Displayed balances, transactions, activities, and indicators demonstrate intended interface functionality. They are not records of actual user transactions or verified real-world impact.":
      "Vista previa ilustrativa del producto. Los saldos, las transacciones, las actividades y los indicadores muestran la funcionalidad prevista. No son registros de transacciones reales ni de impacto real verificado.",
    "Existing nursery and Léogâne pilot":
      "Vivero existente y piloto de Léogâne",
    "2027 Roadmap": "Hoja de ruta 2027",
    "Build reliability before expansion":
      "Construir confiabilidad antes de expandir",
    "CeloHT's priorities reflect completed 2026 foundations, ongoing development, and conditional objectives. Testnet progress is not presented as production readiness.":
      "Las prioridades de CeloHT reflejan las bases completadas de 2026, el desarrollo en curso y objetivos condicionados. El progreso en testnet no se presenta como preparación para producción.",
    "Annual report": "Informe anual",
    "Review 2026 before 2027 priorities":
      "Revisar 2026 antes de las prioridades de 2027",
    "Follow progress with context": "Seguir el progreso con contexto",
    "Monthly updates and public evidence should distinguish activity from verified outcomes.":
      "Las actualizaciones mensuales y las pruebas públicas deben distinguir la actividad de los resultados verificados.",
    "Current development status": "Estado actual del desarrollo",
    "Celo Sepolia testnet, not a mainnet product":
      "Testnet Celo Sepolia, no un producto de mainnet",
    Language: "Idioma",
    "Change language": "Cambiar idioma",
    "Primary navigation": "Navegación principal",
    "Mobile navigation": "Navegación móvil",
    "Open menu": "Abrir menú",
    "Close menu": "Cerrar menú",
    "Skip to main content": "Ir al contenido principal",
    Breadcrumb: "Migas de pan",
    Home: "Inicio",
    "Search language": "Idioma de búsqueda",
    "Open CeloHT wallet access": "Abrir el acceso a la billetera CeloHT",
    "Wallet access": "Acceso a la billetera",
    Learn: "Aprender",
    Agents: "Agentes",
    Impact: "Impacto",
    Payments: "Pagos",
    "CeloHT · Finance": "CeloHT · Finanzas",
    "Connected wallet": "Billetera conectada",
    "Wallet connected": "Billetera conectada",
    "Portfolio balance": "Saldo de cartera",
    "Stable value": "Valor estable",
    Send: "Enviar",
    Receive: "Recibir",
    Apps: "Aplicaciones",
    "Product foundations": "Fundamentos del producto",
    "Live preview": "Vista previa en vivo",
    "Learn more about the platform": "Más información sobre la plataforma",
    "Impact, honestly reported": "Impacto, informado con claridad",
    "Learn, access, participate, create impact.":
      "Aprende, accede, participa y crea impacto.",
    "Send, receive, and participate in local flows.":
      "Envía, recibe y participa en los flujos locales.",
    "This page hasn’t taken root yet": "Esta página aún no ha echado raíces",
    "The page you’re looking for doesn’t exist, or it moved. Try the homepage, or search for what you need.":
      "La página que buscas no existe o cambió de ubicación. Prueba la página de inicio o busca lo que necesitas.",
    "Back to home": "Volver al inicio",
    "Browse documentation": "Consultar la documentación",
    "The CeloHT product layer": "La capa de producto de CeloHT",
    "A usable platform for learning, wallets, payments, and community participation.":
      "Una plataforma útil para aprender, gestionar billeteras, realizar pagos y participar en la comunidad.",
    "Connect a wallet in a familiar mobile-first flow.":
      "Conecta una billetera en un flujo móvil sencillo y familiar.",
    "Learn through practical education and wallet onboarding.":
      "Aprende mediante formación práctica e incorporación a la billetera.",
    "Use trusted local support through the agent network.":
      "Utiliza apoyo local de confianza a través de la red de agentes.",
    "Participate in reforestation and community impact programs.":
      "Participa en programas de reforestación e impacto comunitario.",
    "A premium access layer for learning, wallets, and real-world participation.":
      "Una capa de acceso avanzada para aprender, usar billeteras y participar en el mundo real.",
    "Learn more": "Más información",
    "CeloHT exists because access is not only about software. It is about literacy, trust, local support, and a path that makes sense in everyday life. We build the conditions for people to understand, use, and benefit from digital tools with more confidence.":
      "CeloHT existe porque el acceso no se limita al software. También depende de la alfabetización, la confianza, el apoyo local y un camino que tenga sentido en la vida cotidiana. Creamos las condiciones para que las personas comprendan, utilicen y se beneficien de las herramientas digitales con mayor confianza.",
    "That is why our work starts with education, grows through community agents, and connects to reforestation and measurable impact. The goal is not a single feature. It is a working ecosystem people can participate in with clarity.":
      "Por eso nuestro trabajo comienza con la educación, crece mediante agentes comunitarios y se conecta con la reforestación y un impacto medible. El objetivo no es una sola función, sino un ecosistema funcional en el que las personas puedan participar con claridad.",
    "CeloHT is a community-driven, open-source initiative built on top of the Celo ecosystem. It exists to expand financial inclusion through three permanent pillars: education, a decentralized network of community agents, and reforestation. This website is the public place to understand the mission, programs, safeguards, and progress. CeloHT is rooted in Haiti, with Haiti as its starting point and real-world context, while its open-source infrastructure is designed for broader applicability as the ecosystem develops.":
      "CeloHT es una iniciativa comunitaria de código abierto creada sobre el ecosistema Celo. Existe para ampliar la inclusión financiera mediante tres pilares permanentes: educación, una red descentralizada de agentes comunitarios y reforestación. Este sitio es el espacio público para comprender la misión, los programas, las garantías y los avances. CeloHT nace en Haití, con Haití como punto de partida y contexto real, mientras que su infraestructura de código abierto está diseñada para aplicarse más ampliamente a medida que crece el ecosistema.",
    "Why CeloHT": "Por qué CeloHT",
    "Digital tools only work when people can actually enter them.":
      "Las herramientas digitales solo funcionan cuando las personas pueden utilizarlas.",
    "A Haitian approach to practical digital infrastructure.":
      "Un enfoque haitiano de la infraestructura digital práctica.",
    "Open-source ecosystem": "Ecosistema de código abierto",
    "Public infrastructure that can be inspected, discussed, and improved.":
      "Infraestructura pública que puede inspeccionarse, debatirse y mejorar.",
    "Three pillars. One mission.": "Tres pilares. Una misión.",
    "Education, local access, and long-term resilience.":
      "Educación, acceso local y resiliencia a largo plazo.",
    "Start with understanding.": "Empiece por comprender.",
    "Put people in the loop.": "Incluya a las personas.",
    "Build for the long term.": "Construya para el largo plazo.",
    "Web3 infrastructure built in Haiti, designed for real-world access everywhere.":
      "Infraestructura Web3 creada en Haití, diseñada para brindar acceso real en cualquier lugar.",
    "Building the Future of Digital Access.":
      "Construyendo el futuro del acceso digital.",
    "CeloHT is an open-source Web3 initiative rooted in Haiti. It connects education, wallet access, community agents, digital payments, and reforestation through practical infrastructure that can evolve beyond a single geography.":
      "CeloHT es una iniciativa Web3 de código abierto nacida en Haití. Conecta educación, acceso a billeteras, agentes comunitarios, pagos digitales y reforestación mediante una infraestructura práctica que puede crecer más allá de una sola región.",
    "CeloHT is an open-source initiative developing accessible digital infrastructure across education, financial access, community networks, and environmental sustainability.":
      "CeloHT es una iniciativa de código abierto que desarrolla infraestructura digital accesible en educación, acceso financiero, redes comunitarias y sostenibilidad ambiental.",
    Search: "Buscar",
    "Search the site": "Buscar en el sitio",
    "Search pages…": "Buscar páginas…",
    "No pages match": "No hay páginas que coincidan con",
    "Close search": "Cerrar búsqueda",
    "Read the CeloHT story": "Leer la historia de CeloHT",
    "Explore Projects & Public Infrastructure":
      "Explorar proyectos e infraestructura pública",
    "Open CeloHT dApp": "Abrir la dApp de CeloHT",
    "Explore the infrastructure": "Explorar la infraestructura",
    Documentation: "Documentación",
    "Haitian-led": "Dirigido por haitianos",
    "Built in public": "Construido en público",
    "Product preview": "Vista previa del producto",
    "Open ecosystem": "Ecosistema abierto",
    About: "Acerca de",
    "About CeloHT": "Acerca de CeloHT",
    Mission: "Misión",
    Vision: "Visión",
    Governance: "Gobernanza",
    Transparency: "Transparencia",
    Contact: "Contacto",
    Education: "Educación",
    Technology: "Tecnología",
    Projects: "Proyectos",
    Community: "Comunidad",
    "Read our mission": "Leer nuestra misión",
    "Read our vision": "Leer nuestra visión",
    "Built from within the community it serves":
      "Creado desde la comunidad a la que sirve",
    "A community initiative, not a company":
      "Una iniciativa comunitaria, no una empresa",
    "Clarity first": "Claridad primero",
    "What CeloHT is not": "Lo que CeloHT no es",
    Origin: "Origen",
    "From Léogâne outward": "Desde Léogâne hacia el exterior",
    "Want the full picture?": "¿Quieres ver el panorama completo?",
    "Keep reading": "Seguir leyendo",
  },
};

export function translateText(text: string, locale: Locale): string {
  const key = text.replace(/\s+/g, " ").trim();
  return (
    (locale === "pt" ? portugueseTranslations[key] : undefined) ??
    translations[locale][key] ??
    homeTranslations[locale]?.[key] ??
    sharedTranslations[locale]?.[key] ??
    treeGuideTranslations[locale]?.[key] ??
    searchTranslations[locale]?.[key] ??
    contentPageTranslations[locale]?.[key] ??
    corePageTranslations[locale]?.[key] ??
    technicalPageTranslations[locale]?.[key] ??
    text
  );
}

const normalizedTranslationKeys = new WeakMap<
  Record<string, string>,
  Set<string>
>();

function hasDictionaryTranslation(
  dictionary: Record<string, string>,
  key: string,
): boolean {
  if (dictionary[key] !== undefined) return true;

  let keys = normalizedTranslationKeys.get(dictionary);
  if (!keys) {
    keys = new Set(
      Object.keys(dictionary).map((source) =>
        source.replace(/\s+/g, " ").trim(),
      ),
    );
    normalizedTranslationKeys.set(dictionary, keys);
  }
  return keys.has(key);
}

export function hasTranslation(text: string, locale: Locale): boolean {
  const key = text.replace(/\s+/g, " ").trim();
  const found = [
    translations[locale],
    homeTranslations[locale],
    sharedTranslations[locale],
    treeGuideTranslations[locale],
    searchTranslations[locale],
    contentPageTranslations[locale],
    corePageTranslations[locale],
    technicalPageTranslations[locale],
  ].some(
    (dictionary) =>
      dictionary !== undefined && hasDictionaryTranslation(dictionary, key),
  );
  return (
    found ||
    (locale === "pt" &&
      hasDictionaryTranslation(portugueseTranslations, key)) ||
    (key.startsWith("- ") && hasTranslation(key.slice(2), locale))
  );
}
