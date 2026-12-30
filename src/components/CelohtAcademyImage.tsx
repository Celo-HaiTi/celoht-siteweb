"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { assetPath } from "@/lib/constants";
import { getLocaleFromPathname } from "@/lib/i18n";
import { translateTechnicalPageText } from "@/lib/translations-technical-pages";

type Props = {
  simple?: boolean;
};

export function CelohtAcademyImage({ simple = false }: Props) {
  const locale = getLocaleFromPathname(usePathname());

  return (
    <figure
      className={`group relative isolate overflow-hidden ${
        simple
          ? ""
          : "rounded-[1.75rem] border border-gold-300/25 bg-navy-950 p-2 shadow-[0_24px_70px_rgba(2,12,24,0.28)] ring-1 ring-gold-300/10"
      }`}
    >
      <div
        className={`relative aspect-video overflow-hidden ${
          simple ? "" : "rounded-[1.25rem]"
        }`}
      >
        <Image
          src={assetPath("/celoht-academy.jpg")}
          alt={translateTechnicalPageText(
            "CeloHT Academy learning platform",
            locale,
          )}
          fill
          sizes="(max-width: 1024px) 100vw, 58vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
          priority
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-950/35 via-transparent to-gold-300/[0.04]"
          aria-hidden="true"
        />
      </div>
      <figcaption className="flex items-center justify-between gap-3 px-3 py-3 sm:px-4">
        <span className="font-mono text-[0.58rem] uppercase tracking-[0.16em] text-gold-300">
          {translateTechnicalPageText("CeloHT Academy", locale)}
        </span>
        <span
          className={`font-mono text-[0.5rem] uppercase tracking-[0.14em] text-gold-300 ${
            simple
              ? ""
              : "rounded-full border border-gold-300/20 bg-gold-500/10 px-2.5 py-1"
          }`}
        >
          {translateTechnicalPageText("In development", locale)}
        </span>
      </figcaption>
    </figure>
  );
}
