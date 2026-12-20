import localizedRoutes from "@/lib/localized-routes.json";
import { homeTranslations } from "@/lib/translations-home";
import { sharedTranslations } from "@/lib/translations-shared";
import { treeGuideTranslations } from "@/lib/translations-tree-guide";
import { searchTranslations } from "@/lib/translations-search";
import { contentPageTranslations } from "@/lib/translations-content-pages";
import { corePageTranslations } from "@/lib/translations-core-pages";
import { technicalPageTranslations } from "@/lib/translations-technical-pages";

export type Locale = "en" | "fr" | "ht" | "es";

export const locales: Locale[] = ["en", "fr", "ht", "es"];

export const routeSlugs: Record<
  string,
  Record<Locale, string>
> = localizedRoutes;

const routeKeysByLocale: Record<Locale, Record<string, string>> = {
  en: {},
  fr: {},
  ht: {},
  es: {},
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
};

export const localeHtml: Record<Locale, string> = {
  en: "en",
  fr: "fr",
  ht: "ht",
  es: "es",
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
  const localePrefix = path.match(/^\/(en|fr|ht|es)(?=\/|$)/);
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
  fr: {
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
    "CeloHT is an open-source Web3 initiative rooted in Haiti. It connects education, wallet access, community agents, digital payments, and reforestation through practical infrastructure that can evolve beyond a single geography.":
      "CeloHT est une initiative Web3 open source née en Haïti. Elle relie l’éducation, l’accès aux portefeuilles, les agents communautaires, les paiements numériques et le reboisement grâce à une infrastructure pratique qui peut dépasser une seule région.",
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
    Language: "Lang",
    "Change language": "Chanje lang",
    "Primary navigation": "Navigasyon prensipal",
    "Mobile navigation": "Navigasyon mobil",
    "Open menu": "Louvri meni a",
    "Close menu": "Fèmen meni a",
    "Skip to main content": "Ale dirèkteman nan kontni prensipal la",
    Breadcrumb: "Fil Ariane",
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
    "Back to home": "Retounen nan akèy",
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
      "Se poutèt sa travay nou an kòmanse ak edikasyon, grandi gras ak ajan kominote yo, epi konekte ak rebwazman ak yon enpak ki ka mezire. Objektif la pa yon sèl fonksyon; se yon ekosistèm ki fonksyone epi moun ka patisipe ladan l avèk klate.",
    "CeloHT is a community-driven, open-source initiative built on top of the Celo ecosystem. It exists to expand financial inclusion through three permanent pillars: education, a decentralized network of community agents, and reforestation. This website is the public place to understand the mission, programs, safeguards, and progress. CeloHT is rooted in Haiti, with Haiti as its starting point and real-world context, while its open-source infrastructure is designed for broader applicability as the ecosystem develops.":
      "CeloHT se yon inisyativ kominote ak sous louvri ki bati sou ekosistèm Celo. Li egziste pou elaji enklizyon finansye a atravè twa poto pèmanan: edikasyon, yon rezo ajan kominote desantralize, ak rebwazman. Sit sa a se kote piblik la pou konprann misyon an, pwogram yo, pwoteksyon yo ak pwogrè yo. CeloHT rasin li an Ayiti, Ayiti se pwen depa ak kontèks lavi reyèl li, pandan enfrastrikti sous louvri li fèt pou ka sèvi pi lwen pandan ekosistèm nan ap grandi.",
    "Why CeloHT": "Poukisa CeloHT",
    "Digital tools only work when people can actually enter them.":
      "Zouti dijital yo sèlman sèvi lè moun ka reyèlman itilize yo.",
    "A Haitian approach to practical digital infrastructure.":
      "Yon apwòch ayisyen pou yon enfrastrikti dijital pratik.",
    "Open-source ecosystem": "Ekosistèm sous louvri",
    "Public infrastructure that can be inspected, discussed, and improved.":
      "Yon enfrastrikti piblik moun ka verifye, diskite ak amelyore.",
    "Three pillars. One mission.": "Twa poto. Yon sèl misyon.",
    "Education, local access, and long-term resilience.":
      "Edukasyon, aksè lokal ak rezistans alontèm.",
    "Start with understanding.": "Kòmanse ak konpreyansyon.",
    "Put people in the loop.": "Mete moun yo nan pwosesis la.",
    "Build for the long term.": "Bati pou tan kap vini an.",
    "Web3 infrastructure built in Haiti, designed for real-world access everywhere.":
      "Enfrastrikti Web3 bati an Ayiti, fèt pou moun ka jwenn aksè reyèl nenpòt kote.",
    "CeloHT is an open-source Web3 initiative rooted in Haiti. It connects education, wallet access, community agents, digital payments, and reforestation through practical infrastructure that can evolve beyond a single geography.":
      "CeloHT se yon inisyativ Web3 sous louvri ki soti an Ayiti. Li konekte edikasyon, aksè nan bous, ajan kominote yo, peman dijital ak rebwa atravè yon enfrastrikti pratik ki ka elaji pi lwen pase yon sèl rejyon.",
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
    "Clarity first": "Klate an premye",
    "What CeloHT is not": "Sa CeloHT pa ye",
    Origin: "Orijin",
    "From Léogâne outward": "Soti Leogàn pou gaye",
    "Want the full picture?": "Ou vle wè tout foto a?",
    "Keep reading": "Kontinye li",
  },
  es: {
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
    "CeloHT is an open-source Web3 initiative rooted in Haiti. It connects education, wallet access, community agents, digital payments, and reforestation through practical infrastructure that can evolve beyond a single geography.":
      "CeloHT es una iniciativa Web3 de código abierto nacida en Haití. Conecta educación, acceso a billeteras, agentes comunitarios, pagos digitales y reforestación mediante una infraestructura práctica que puede crecer más allá de una sola región.",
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
    found || (key.startsWith("- ") && hasTranslation(key.slice(2), locale))
  );
}
