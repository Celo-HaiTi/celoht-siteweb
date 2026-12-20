"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentProps } from "react";
import { getLocaleFromPathname, localizedHref } from "@/lib/i18n";

export function LocalizedLink({
  href,
  ...props
}: Omit<ComponentProps<typeof Link>, "href"> & { href: string }) {
  const pathname = usePathname();
  const locale = getLocaleFromPathname(pathname);
  return <Link {...props} href={localizedHref(href, locale)} />;
}
