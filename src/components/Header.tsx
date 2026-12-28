"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { primaryNav } from "@/lib/nav";
import { DAPP_URL, assetPath } from "@/lib/constants";
import { SearchDialog } from "@/components/SearchDialog";
import { LocaleSwitcher } from "@/components/LocaleSwitcher";
import {
  getLocaleFromPathname,
  localizedHref,
  translateText,
  type Locale,
} from "@/lib/i18n";

const navLabels: Record<Locale, Record<string, string>> = {
  en: {},
  fr: {
    About: "À propos",
    Technology: "Technologie",
    Projects: "Projets",
    Impact: "Impact",
    Transparency: "Transparence",
    Resources: "Ressources",
    Community: "Communauté",
  },
  ht: {
    About: "Sou CeloHT",
    Technology: "Teknoloji",
    Projects: "Pwojè",
    Impact: "Enpak",
    Transparency: "Transparans",
    Resources: "Resous",
    Community: "Kominote",
  },
  es: {
    About: "Acerca de",
    Technology: "Tecnología",
    Projects: "Proyectos",
    Impact: "Impacto",
    Transparency: "Transparencia",
    Resources: "Recursos",
    Community: "Comunidad",
  },
  pt: {
    About: "Sobre",
    Technology: "Tecnologia",
    Projects: "Projetos",
    Impact: "Impacto",
    Transparency: "Transparência",
    Resources: "Recursos",
    Community: "Comunidade",
  },
};

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [hasScrolled, setHasScrolled] = useState(false);
  const pathname = usePathname();
  const locale = getLocaleFromPathname(pathname);

  useEffect(() => {
    const handleScroll = () => setHasScrolled(window.scrollY > 12);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 border-b text-parchment-50 backdrop-blur-xl transition-[background-color,box-shadow,border-color] duration-300 ${
        hasScrolled
          ? "border-parchment-100/15 bg-navy-950/95 shadow-[0_8px_30px_rgba(1,8,18,0.18)]"
          : "border-transparent bg-navy-950/65"
      }`}
    >
      <div className="mx-auto flex w-full max-w-[90rem] items-center justify-between gap-2 px-3 py-3 sm:gap-4 sm:px-6 lg:py-4">
        <Link
          href={localizedHref("/", locale)}
          className="group flex shrink-0 items-center gap-2 rounded-md sm:gap-3"
        >
          <Image
            src={assetPath("/celoht-logo.webp")}
            alt="CeloHT"
            width={38}
            height={38}
            priority
            sizes="38px"
            className="h-auto w-[clamp(2rem,8vw,2.375rem)] max-w-full shrink-0 rounded-xl object-contain ring-1 ring-gold-300/20 transition-transform duration-300 group-hover:scale-105"
          />
          <span className="whitespace-nowrap font-display text-xl font-semibold tracking-tight text-parchment-50 transition-colors group-hover:text-gold-300">
            CeloHT
          </span>
        </Link>

        <nav
          aria-label={translateText("Primary navigation", locale)}
          className="hidden xl:block"
        >
          <ul className="flex items-center gap-1 rounded-full border border-parchment-100/10 bg-white/[0.03] p-1">
            {primaryNav.map((item) => {
              const href = localizedHref(item.href, locale);
              const active =
                pathname === href || pathname.startsWith(`${href}/`);
              return (
                <li key={href}>
                  <Link
                    href={href}
                    aria-current={active ? "page" : undefined}
                    className={`relative whitespace-nowrap rounded-full px-3.5 py-2 text-sm transition-colors ${
                      active
                        ? "bg-gold-500 font-semibold text-navy-950 shadow-[0_5px_18px_rgba(248,211,79,0.18)]"
                        : "text-parchment-100/75 hover:bg-navy-800 hover:text-parchment-50"
                    }`}
                  >
                    {navLabels[locale][item.label] ?? item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <LocaleSwitcher />
          <SearchDialog />
          <a
            href={DAPP_URL}
            target="_blank"
            rel="noreferrer"
            aria-label={translateText("Open CeloHT dApp", locale)}
            className="celoht-header-cta group relative hidden h-10 w-10 items-center justify-center gap-1.5 overflow-hidden rounded-full border border-parchment-100/25 bg-white/4 p-0 font-mono text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-parchment-50 shadow-[0_0_0_1px_rgba(255,255,255,0.08),0_10px_24px_rgba(8,18,37,0.18)] transition-all duration-300 hover:-translate-y-0.5 hover:border-gold-300 hover:text-gold-300 hover:shadow-[0_0_0_1px_rgba(247,208,70,0.25),0_18px_36px_rgba(247,208,70,0.22)] xl:inline-flex 2xl:h-auto 2xl:w-auto 2xl:px-3 2xl:py-2"
          >
            <span className="celoht-header-cta-shine" aria-hidden="true" />
            <span className="relative z-10 inline-flex items-center gap-1.5">
              <span className="hidden 2xl:inline">
                {translateText("Open CeloHT dApp", locale)}
              </span>
              <ArrowUpRight
                size={14}
                aria-hidden="true"
                className="shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </span>
          </a>
          <button
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            onClick={() => setMenuOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-parchment-100/25 text-parchment-50 transition-colors hover:border-gold-500 hover:text-gold-300 xl:hidden"
          >
            <span className="sr-only">
              {menuOpen
                ? translateText("Close menu", locale)
                : translateText("Open menu", locale)}
            </span>
            {menuOpen ? (
              <X size={20} aria-hidden="true" />
            ) : (
              <Menu size={20} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label={translateText("Mobile navigation", locale)}
          className="border-t border-parchment-100/15 bg-navy-950/95 px-4 pb-4 backdrop-blur-xl xl:hidden"
        >
          <ul className="flex flex-col gap-1 pt-2">
            <li className="px-3 py-2">
              <LocaleSwitcher fullLabel />
            </li>
            {primaryNav.map((item) => (
              <li key={item.href}>
                {(() => {
                  const href = localizedHref(item.href, locale);
                  return (
                    <Link
                      href={href}
                      aria-current={
                        pathname === href || pathname.startsWith(`${href}/`)
                          ? "page"
                          : undefined
                      }
                      onClick={() => setMenuOpen(false)}
                      className="block rounded-md px-3 py-3 text-sm text-parchment-100/75 hover:bg-navy-800 hover:text-parchment-50"
                    >
                      {navLabels[locale][item.label] ?? item.label}
                    </Link>
                  );
                })()}
              </li>
            ))}
            <li>
              <a
                href={DAPP_URL}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-md px-3 py-3 text-sm text-parchment-100/75 hover:bg-navy-800 hover:text-parchment-50"
              >
                {translateText("Open CeloHT dApp", locale)}
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
