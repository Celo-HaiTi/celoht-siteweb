"use client";

import { usePathname } from "next/navigation";
import { getLocaleFromPathname, translateText } from "@/lib/i18n";

export function SkipLink() {
  const pathname = usePathname();
  const locale = getLocaleFromPathname(pathname);
  return (
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-gold-500 focus:px-4 focus:py-2 focus:text-navy-950 focus:shadow-lg"
    >
      {translateText("Skip to main content", locale)}
    </a>
  );
}
