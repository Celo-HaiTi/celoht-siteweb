"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { getLocaleFromPathname, translateText } from "@/lib/i18n";

function translateChildren(
  children: ReactNode,
  locale: ReturnType<typeof getLocaleFromPathname>,
): ReactNode {
  if (typeof children === "string") return translateText(children, locale);
  if (Array.isArray(children)) {
    return children.map((child) => translateChildren(child, locale));
  }
  return children;
}

export function LocalizedText({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const locale = getLocaleFromPathname(pathname);
  return <>{translateChildren(children, locale)}</>;
}
