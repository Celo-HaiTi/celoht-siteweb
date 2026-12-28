"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { usePathname } from "next/navigation";
import { Search, X } from "lucide-react";
import {
  getSearchableText,
  normalizeSearchText,
  searchIndex,
  searchLanguageLabels,
  type SearchLanguage,
} from "@/lib/nav";
import {
  getLocaleFromPathname,
  localizedHref,
  translateText,
} from "@/lib/i18n";

const searchUi: Record<
  SearchLanguage,
  { button: string; label: string; placeholder: string; noResults: string }
> = {
  en: {
    button: "Search",
    label: "Search CeloHT",
    placeholder: "Search pages…",
    noResults: "No pages match",
  },
  fr: {
    button: "Rechercher",
    label: "Rechercher CeloHT",
    placeholder: "Rechercher des pages…",
    noResults: "Aucune page ne correspond à",
  },
  ht: {
    button: "Chèche",
    label: "Chèche CeloHT",
    placeholder: "Chèche paj yo…",
    noResults: "Pa gen paj ki koresponn ak",
  },
  es: {
    button: "Buscar",
    label: "Buscar CeloHT",
    placeholder: "Buscar páginas…",
    noResults: "No hay páginas que coincidan con",
  },
  pt: {
    button: "Buscar",
    label: "Buscar CeloHT",
    placeholder: "Buscar páginas…",
    noResults: "Nenhuma página corresponde a",
  },
};

export function SearchDialog() {
  const router = useRouter();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const pathname = usePathname();
  const routeLanguage = getLocaleFromPathname(pathname) as SearchLanguage;
  const [languageOverride, setLanguageOverride] =
    useState<SearchLanguage | null>(null);
  const language = languageOverride ?? routeLanguage;

  const results = useMemo(() => {
    const q = normalizeSearchText(query.trim());
    if (!q) return searchIndex.slice(0, 8);
    return searchIndex
      .filter((item) => getSearchableText(item).includes(q))
      .sort((left, right) => {
        const leftMatchesLabel = normalizeSearchText(left.label).includes(q);
        const rightMatchesLabel = normalizeSearchText(right.label).includes(q);
        return Number(rightMatchesLabel) - Number(leftMatchesLabel);
      })
      .slice(0, 8);
  }, [query]);

  const ui = searchUi[language];

  const open = () => {
    dialogRef.current?.showModal();
    setQuery("");
    requestAnimationFrame(() => inputRef.current?.focus());
  };
  const close = () => dialogRef.current?.close();

  useEffect(() => {
    function onKeydown(event: KeyboardEvent) {
      const isMac = navigator.platform.toLowerCase().includes("mac");
      const modifierPressed = isMac ? event.metaKey : event.ctrlKey;
      if (modifierPressed && event.key.toLowerCase() === "k") {
        event.preventDefault();
        open();
      }
    }
    window.addEventListener("keydown", onKeydown);
    return () => window.removeEventListener("keydown", onKeydown);
  }, []);

  return (
    <>
      <button
        type="button"
        onClick={open}
        aria-label={
          language === "fr"
            ? "Rechercher sur le site"
            : language === "ht"
              ? "Chèche sou sit la"
              : language === "es"
                ? "Buscar en el sitio"
                : "Search the site"
        }
        className="hidden items-center gap-2 rounded-full border border-navy-700/20 px-4 py-2 text-sm text-ink-soft transition-colors hover:bg-navy-700/10 2xl:inline-flex dark:border-parchment-100/20 dark:text-parchment-100/80 dark:hover:bg-parchment-100/10"
      >
        <Search size={16} aria-hidden="true" />
        {ui.button}
        <kbd className="ml-2 rounded border border-current/30 px-1.5 py-0.5 font-mono text-[10px]">
          ⌘K
        </kbd>
      </button>
      <button
        type="button"
        onClick={open}
        aria-label={
          language === "fr"
            ? "Rechercher sur le site"
            : language === "ht"
              ? "Chèche sou sit la"
              : language === "es"
                ? "Buscar en el sitio"
                : "Search the site"
        }
        className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-navy-700/20 text-ink transition-colors hover:bg-navy-700/10 2xl:hidden dark:border-parchment-100/20 dark:text-parchment-100 dark:hover:bg-parchment-100/10"
      >
        <Search size={18} aria-hidden="true" />
      </button>

      <dialog
        ref={dialogRef}
        aria-label={ui.label}
        className="w-full max-w-lg rounded-xl border border-navy-700/20 bg-parchment-50 p-0 text-ink shadow-2xl backdrop:bg-navy-950/60 dark:border-parchment-100/10 dark:bg-navy-900 dark:text-parchment-100"
        onClick={(event) => {
          if (event.target === dialogRef.current) close();
        }}
      >
        <div className="flex items-center gap-3 border-b border-navy-700/10 px-4 py-3 dark:border-parchment-100/10">
          <Search
            size={18}
            aria-hidden="true"
            className="shrink-0 opacity-60"
          />
          <input
            ref={inputRef}
            type="text"
            aria-label={ui.placeholder.replace("…", "")}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={ui.placeholder}
            className="w-full bg-transparent text-sm outline-none placeholder:text-ink-soft/60"
          />
          <select
            value={language}
            onChange={(event) =>
              setLanguageOverride(event.target.value as SearchLanguage)
            }
            aria-label={translateText("Search language", language)}
            className="rounded border border-navy-700/20 bg-transparent px-2 py-1 text-xs text-ink dark:border-parchment-100/20 dark:text-parchment-100"
          >
            {(Object.keys(searchLanguageLabels) as SearchLanguage[]).map(
              (locale) => (
                <option key={locale} value={locale}>
                  {searchLanguageLabels[locale]}
                </option>
              ),
            )}
          </select>
          <button
            type="button"
            onClick={close}
            aria-label={
              language === "fr"
                ? "Fermer la recherche"
                : language === "ht"
                  ? "Fèmen rechèch la"
                  : language === "es"
                    ? "Cerrar búsqueda"
                    : "Close search"
            }
            className="rounded border border-current/30 p-1 text-ink-soft"
          >
            <X size={12} aria-hidden="true" />
          </button>
        </div>
        <ul className="max-h-80 overflow-y-auto p-2">
          {results.length === 0 && (
            <li className="px-3 py-6 text-center text-sm text-ink-soft">
              {ui.noResults} &ldquo;{query}&rdquo;.
            </li>
          )}
          {results.map((item) => {
            const href = localizedHref(item.href, routeLanguage);
            return (
              <li key={item.href}>
                <Link
                  href={href}
                  onClick={(event) => {
                    event.preventDefault();
                    close();
                    router.push(href);
                  }}
                  className="block rounded-lg px-3 py-2 hover:bg-gold-500/10 focus:bg-gold-500/10"
                >
                  <span className="block text-sm font-medium">
                    {translateText(item.label, routeLanguage)}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </dialog>
    </>
  );
}
