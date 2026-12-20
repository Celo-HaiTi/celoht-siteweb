"use client";

import { LocalizedText } from "@/components/LocalizedText";
import { LocalizedLink } from "@/components/LocalizedLink";
import { usePathname } from "next/navigation";
import { getLocaleFromPathname, translateText } from "@/lib/i18n";

type Crumb = { label: string; href?: string };

export function Breadcrumbs({
  items,
  homeLabel = "Home",
}: {
  items: Crumb[];
  homeLabel?: string;
}) {
  const pathname = usePathname();
  const locale = getLocaleFromPathname(pathname);
  return (
    <nav
      aria-label={translateText("Breadcrumb", locale)}
      className="mx-auto max-w-6xl px-4 pt-6 text-sm sm:px-6"
    >
      <ol className="flex flex-wrap items-center gap-1 text-muted">
        <li>
          <LocalizedLink href="/" className="hover:text-navy-900">
            <LocalizedText>{homeLabel}</LocalizedText>
          </LocalizedLink>
        </li>
        {items.map((item, index) => (
          <li key={item.label} className="flex items-center gap-1">
            <span aria-hidden="true">/</span>
            {item.href && index < items.length - 1 ? (
              <LocalizedLink href={item.href} className="hover:text-navy-900">
                <LocalizedText>{item.label}</LocalizedText>
              </LocalizedLink>
            ) : (
              <span aria-current="page" className="text-navy-900">
                <LocalizedText>{item.label}</LocalizedText>
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
