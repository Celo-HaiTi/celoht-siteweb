"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { getLocaleFromPathname, translateText } from "@/lib/i18n";

export function LocalizedNav({
  label,
  className,
  children,
}: {
  label: string;
  className: string;
  children: ReactNode;
}) {
  const locale = getLocaleFromPathname(usePathname());
  return (
    <nav aria-label={translateText(label, locale)} className={className}>
      {children}
    </nav>
  );
}
