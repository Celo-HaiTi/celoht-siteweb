import localizedRoutes from "@/lib/localized-routes.json";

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
  return translations[locale][text] ?? text;
}
