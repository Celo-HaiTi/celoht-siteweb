"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { getLocaleFromPathname, localeHtml } from "@/lib/i18n";

export function LocaleDocument() {
  const pathname = usePathname();

  useEffect(() => {
    const locale = getLocaleFromPathname(pathname);
    document.documentElement.lang = localeHtml[locale];
  }, [pathname]);

  return null;
}
