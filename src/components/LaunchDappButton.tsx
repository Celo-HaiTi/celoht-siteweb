"use client";

import { ArrowUpRight } from "lucide-react";
import { DAPP_URL } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { usePathname } from "next/navigation";
import { getLocaleFromPathname, translateText } from "@/lib/i18n";

type Props = {
  size?: "sm" | "md" | "lg";
  className?: string;
};

const sizeClasses = {
  sm: "px-4 py-2 text-xs",
  md: "px-5 py-2.5 text-sm",
  lg: "px-7 py-3.5 text-base",
};

export function LaunchDappButton({ size = "md", className }: Props) {
  const locale = getLocaleFromPathname(usePathname());
  const label = translateText("Open CeloHT dApp", locale);
  return (
    <a
      href={DAPP_URL}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      className={cn(
        "inline-flex min-h-11 items-center gap-1.5 rounded-full border border-gold-300/50 bg-gold-500 font-bold text-navy-950 shadow-[0_12px_28px_rgba(248,211,79,0.18)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-gold-300",
        sizeClasses[size],
        className,
      )}
    >
      {label}
      <ArrowUpRight size={size === "lg" ? 18 : 14} aria-hidden="true" />
    </a>
  );
}
