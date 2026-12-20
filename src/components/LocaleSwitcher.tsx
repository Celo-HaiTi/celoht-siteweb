"use client";

import { usePathname } from "next/navigation";
import {
  localeNames,
  locales,
  switchLocalePath,
  type Locale,
} from "@/lib/i18n";

export function LocaleSwitcher() {
  const pathname = usePathname();
  const current =
    locales.find(
      (locale) =>
        pathname === `/${locale}` || pathname.startsWith(`/${locale}/`),
    ) ?? "en";

  return (
    <label className="relative inline-flex items-center">
      <span className="sr-only">Choose language</span>
      <select
        value={current}
        onChange={(event) => {
          const locale = event.target.value as Locale;
          window.location.assign(switchLocalePath(pathname, locale));
        }}
        className="h-10 max-w-[7.5rem] rounded-full border border-parchment-100/25 bg-navy-950/70 px-3 py-2 text-xs font-semibold text-parchment-50 outline-none transition-colors hover:border-gold-300"
        aria-label="Choose language"
      >
        {locales.map((locale) => (
          <option key={locale} value={locale}>
            {localeNames[locale]}
          </option>
        ))}
      </select>
    </label>
  );
}
