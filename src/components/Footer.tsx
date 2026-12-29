"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  assetPath,
  GITHUB_ORG_URL,
  INSTAGRAM_URL,
  LINKEDIN_URL,
  MEDIUM_URL,
  TIKTOK_URL,
} from "@/lib/constants";
import { footerNav } from "@/lib/nav";
import { getLocaleFromPathname, localizedHref, type Locale } from "@/lib/i18n";

const footerLabels: Record<Locale, Record<string, string>> = {
  en: {},
  pt: {
    Organization: "Organização",
    Projects: "Projetos",
    Community: "Comunidade",
    Support: "Apoio",
    Legal: "Legal",
    "Connect With Us": "Conecte-se conosco",
    "All rights reserved.": "Todos os direitos reservados.",
  },
  fr: {
    Organization: "Organisation",
    Projects: "Projets",
    Community: "Communauté",
    Support: "Aide",
    Legal: "Informations légales",
    "Connect With Us": "Nous contacter",
    "All rights reserved.": "Tous droits réservés.",
  },
  ht: {
    Organization: "Òganizasyon",
    Projects: "Pwojè",
    Community: "Kominote",
    Support: "Sipò",
    Legal: "Legal",
    "Connect With Us": "Kontakte nou",
    "All rights reserved.": "Tout dwa rezève.",
  },
  es: {
    Organization: "Organización",
    Projects: "Proyectos",
    Community: "Comunidad",
    Support: "Apoyo",
    Legal: "Legal",
    "Connect With Us": "Conecta con nosotros",
    "All rights reserved.": "Todos los derechos reservados.",
  },
};

const navItemLabels: Record<Locale, Record<string, string>> = {
  en: {},
  pt: {
    About: "Sobre",
    Mission: "Missão",
    Vision: "Visão",
    Governance: "Governança",
    Transparency: "Transparência",
    "2026 Year-End Report": "Relatório de final de ano de 2026",
    Roadmap: "Roteiro",
    Pillars: "Pilares",
    Education: "Educação",
    "Agent Network": "Rede de agentes",
    Reforestation: "Reflorestamento",
    Community: "Comunidade",
    Partners: "Parceiros",
    Documentation: "Documentação",
    Blog: "Blog",
    News: "Notícias",
    FAQ: "Perguntas frequentes",
    Support: "Apoio",
    Contact: "Contato",
    Donate: "Doar",
    "Media Kit": "Kit de imprensa",
    "Privacy Policy": "Política de privacidade",
    Terms: "Termos",
    Cookies: "Cookies",
    Security: "Segurança",
    "Code of Conduct": "Código de conduta",
    Accessibility: "Acessibilidade",
  },
  fr: {
    About: "À propos",
    Mission: "Mission",
    Vision: "Vision",
    Governance: "Gouvernance",
    Transparency: "Transparence",
    Roadmap: "Feuille de route",
    Education: "Éducation",
    "Agent Network": "Réseau d'agents",
    Reforestation: "Reboisement",
    Community: "Communauté",
    Partners: "Partenaires",
    Documentation: "Documentation",
    Blog: "Blog",
    News: "Actualités",
    FAQ: "FAQ",
    Support: "Aide",
    Contact: "Contact",
    Donate: "Faire un don",
    "Media Kit": "Kit média",
    "Privacy Policy": "Politique de confidentialité",
    Terms: "Conditions d'utilisation",
    Cookies: "Cookies",
    Security: "Sécurité",
    "Code of Conduct": "Code de conduite",
    Accessibility: "Accessibilité",
    Pillars: "Piliers",
  },
  ht: {
    About: "Sou CeloHT",
    Mission: "Misyon",
    Vision: "Vizyon",
    Governance: "Gouvènans",
    Transparency: "Transparans",
    Roadmap: "Fèy wout",
    Education: "Edukasyon",
    "Agent Network": "Rezo ajan",
    Reforestation: "Rebwa",
    Community: "Kominote",
    Partners: "Patnè",
    Documentation: "Dokimantasyon",
    Blog: "Blog",
    News: "Nouvèl",
    FAQ: "Kesyon yo",
    Support: "Sipò",
    Contact: "Kontak",
    Donate: "Fè don",
    "Media Kit": "Dosye medya",
    "Privacy Policy": "Konfidansyalite",
    Terms: "Tèm itilizasyon",
    Cookies: "Kuki",
    Security: "Sekirite",
    "Code of Conduct": "Kòd konpòtman",
    Accessibility: "Aksesibilite",
    Pillars: "Poto",
  },
  es: {
    About: "Acerca de",
    Mission: "Misión",
    Vision: "Visión",
    Governance: "Gobernanza",
    Transparency: "Transparencia",
    Roadmap: "Hoja de ruta",
    Education: "Educación",
    "Agent Network": "Red de agentes",
    Reforestation: "Reforestación",
    Community: "Comunidad",
    Partners: "Socios",
    Documentation: "Documentación",
    Blog: "Blog",
    News: "Noticias",
    FAQ: "Preguntas frecuentes",
    Support: "Ayuda",
    Contact: "Contacto",
    Donate: "Donar",
    "Media Kit": "Kit de prensa",
    "Privacy Policy": "Privacidad",
    Terms: "Términos",
    Cookies: "Cookies",
    Security: "Seguridad",
    "Code of Conduct": "Código de conducta",
    Accessibility: "Accesibilidad",
    Pillars: "Pilares",
  },
};

type SocialLink = {
  label: string;
  href: string;
  icon: string;
  color?: string;
  multicolor?: boolean;
};

const socialLinks: SocialLink[] = [
  {
    label: "GitHub",
    href: GITHUB_ORG_URL,
    icon: "/social/github.svg",
    color: "#ffffff",
  },
  {
    label: "Instagram",
    href: INSTAGRAM_URL,
    icon: "/social/instagram.svg",
    color:
      "linear-gradient(45deg, #feda75 0%, #fa7e1e 25%, #d62976 50%, #962fbf 75%, #4f5bd5 100%)",
  },
  {
    label: "LinkedIn",
    href: LINKEDIN_URL,
    icon: "/social/linkedin.svg",
    color: "#0a66c2",
  },
  {
    label: "TikTok",
    href: TIKTOK_URL,
    icon: "/social/tiktok.svg",
    multicolor: true,
  },
  {
    label: "Medium",
    href: MEDIUM_URL,
    icon: "/social/medium.svg",
    color: "#ffffff",
  },
];

export function Footer() {
  const pathname = usePathname();
  const locale = getLocaleFromPathname(pathname);
  return (
    <footer className="relative mt-28 border-t border-parchment-100/10 bg-navy-950 text-parchment-100">
      <div className="mx-auto max-w-7xl px-4 pb-12 pt-20 sm:px-6 lg:px-8">
        <div className="rounded-[2rem] border border-parchment-100/10 bg-[radial-gradient(circle_at_top_left,_rgba(251,191,36,0.12),_transparent_35%),linear-gradient(180deg,rgba(12,27,44,0.98),rgba(7,21,37,0.98))] p-6 shadow-[0_30px_90px_rgba(1,8,18,0.28)] sm:p-8 lg:p-10">
          <div className="mb-10 border-b border-parchment-100/10 pb-8">
            <Link
              href={localizedHref("/", locale)}
              className="group inline-flex items-center gap-3 rounded-xl"
            >
              <Image
                src={assetPath("/celoht-logo.webp")}
                alt="CeloHT"
                width={44}
                height={44}
                sizes="44px"
                className="rounded-2xl ring-1 ring-gold-300/25 transition-transform duration-300 group-hover:scale-105"
              />
              <span className="font-display text-xl font-bold tracking-tight text-parchment-50 transition-colors group-hover:text-gold-300 sm:text-2xl">
                CeloHT
              </span>
            </Link>
          </div>
          <div className="grid gap-10 lg:grid-cols-1 lg:items-start">
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
              {footerNav.map((group) => (
                <div key={group.heading}>
                  <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-300">
                    {footerLabels[locale][group.heading] ?? group.heading}
                  </h3>
                  <ul className="mt-4 space-y-3">
                    {group.items.map((item) => (
                      <li key={item.href}>
                        <Link
                          href={localizedHref(item.href, locale)}
                          className="text-sm text-parchment-100/70 transition-colors duration-200 hover:text-gold-300"
                        >
                          {navItemLabels[locale][item.label] ?? item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}

              <div className="sm:col-span-2 lg:col-span-1">
                <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-300">
                  {footerLabels[locale]["Connect With Us"]}
                </h3>
                <div className="mt-4 flex flex-wrap gap-2.5">
                  {socialLinks.map(
                    ({ label, href, icon, color, multicolor }) => (
                      <a
                        key={label}
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={label}
                        className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-parchment-100/10 bg-navy-900/80 text-parchment-100/80 transition-all duration-200 hover:-translate-y-0.5 hover:border-gold-400/50 hover:bg-gold-500/10 hover:text-gold-300"
                      >
                        {multicolor ? (
                          <span
                            aria-hidden="true"
                            className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white"
                          >
                            <Image
                              src={assetPath(icon)}
                              alt=""
                              width={16}
                              height={16}
                              className="h-4 w-4"
                            />
                          </span>
                        ) : (
                          <span
                            aria-hidden="true"
                            className="h-4 w-4 shrink-0"
                            style={{
                              background: color,
                              maskImage: `url("${assetPath(icon)}")`,
                              WebkitMaskImage: `url("${assetPath(icon)}")`,
                              maskRepeat: "no-repeat",
                              WebkitMaskRepeat: "no-repeat",
                              maskPosition: "center",
                              WebkitMaskPosition: "center",
                              maskSize: "contain",
                              WebkitMaskSize: "contain",
                            }}
                          />
                        )}
                      </a>
                    ),
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-parchment-100/10 pt-6 text-sm text-parchment-100/60">
          <p className="text-center sm:text-left">
            © 2026 CeloHT.{" "}
            {locale === "fr"
              ? "Tous droits réservés."
              : locale === "ht"
                ? "Tout dwa rezève."
                : locale === "es"
                  ? "Todos los derechos reservados."
                  : "All rights reserved."}
          </p>
        </div>
      </div>
    </footer>
  );
}
