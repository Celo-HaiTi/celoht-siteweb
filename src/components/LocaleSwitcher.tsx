"use client";

import { usePathname } from "next/navigation";
import { ChevronDown, Globe2 } from "lucide-react";
import {
  localeNames,
  locales,
  switchLocalePath,
  translateText,
  type Locale,
} from "@/lib/i18n";

export function LocaleSwitcher({ fullLabel = false }: { fullLabel?: boolean }) {
  const pathname = usePathname();
  const current =
    locales.find(
      (locale) =>
        pathname === `/${locale}` || pathname.startsWith(`/${locale}/`),
    ) ?? "en";

  return (
    <label
      className={`relative inline-flex h-10 items-center gap-2 rounded-full border border-gold-300/50 bg-navy-950 px-2.5 text-xs font-semibold text-parchment-50 shadow-[0_0_0_1px_rgba(247,208,70,0.12)] transition-colors hover:border-gold-300 focus-within:outline focus-within:outline-2 focus-within:outline-gold-300 ${
        fullLabel ? "w-full justify-between px-3" : ""
      }`}
    >
      <Globe2 size={16} aria-hidden="true" className="shrink-0 text-gold-300" />
      {fullLabel ? (
        <span className="mr-auto">{translateText("Language", current)}</span>
      ) : (
        <span className="sm:hidden">{current.toUpperCase()}</span>
      )}
      <select
        value={current}
        onChange={(event) => {
          const locale = event.target.value as Locale;
          window.location.assign(switchLocalePath(pathname, locale));
        }}
        className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
        aria-label={translateText("Change language", current)}
      >
        {locales.map((locale) => (
          <option key={locale} value={locale}>
            {localeNames[locale]}
          </option>
        ))}
      </select>
      {!fullLabel && (
        <span className="hidden sm:inline">{localeNames[current]}</span>
      )}
      <ChevronDown
        size={14}
        aria-hidden="true"
        className="shrink-0 text-parchment-100/70"
      />
    </label>
  );
}
