"use client";

import { usePathname } from "next/navigation";
import { getLocaleFromPathname, translateText } from "@/lib/i18n";

export function LocalizedText({ children }: { children: string }) {
  const pathname = usePathname();
  const locale = getLocaleFromPathname(pathname);
  return <>{translateText(children, locale)}</>;
}
