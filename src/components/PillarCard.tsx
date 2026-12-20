import { LocalizedLink } from "@/components/LocalizedLink";

import type { ReactNode } from "react";
import { LocalizedText } from "@/components/LocalizedText";

type Props = {
  number: string;
  title: string;
  description: string;
  href: string;
  accent: "gold" | "forest" | "navy";
  icon: ReactNode;
};

const accentClasses: Record<Props["accent"], string> = {
  gold: "border-gold-500/40 hover:border-gold-500",
  forest: "border-forest-500/40 hover:border-forest-500",
  navy: "border-navy-600/40 hover:border-navy-600",
};

export function PillarCard({
  number,
  title,
  description,
  href,
  accent,
  icon,
}: Props) {
  return (
    <LocalizedLink
      href={href}
      className={`celoht-surface group flex min-h-72 flex-col rounded-2xl border p-6 text-parchment-50 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_28px_60px_rgba(1,8,18,0.3)] ${accentClasses[accent]}`}
    >
      <div className="flex items-center justify-between">
        <span
          aria-hidden="true"
          className="flex h-12 w-12 items-center justify-center rounded-2xl border border-gold-300/15 bg-gold-500/10 text-2xl"
        >
          {icon}
        </span>
        <span className="font-mono text-xs tracking-[0.16em] text-parchment-100/45">
          {number}
        </span>
      </div>
      <h3 className="mt-8 font-display text-2xl font-semibold tracking-tight">
        <LocalizedText>{title}</LocalizedText>
      </h3>
      <p className="mt-3 flex-1 text-sm leading-7 text-parchment-100/70">
        <LocalizedText>{description}</LocalizedText>
      </p>
      <span className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-gold-300 transition-all group-hover:gap-3">
        <LocalizedText>Learn more</LocalizedText>
        <span aria-hidden="true">→</span>
      </span>
    </LocalizedLink>
  );
}
