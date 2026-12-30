"use client";

import { LocalizedLink } from "@/components/LocalizedLink";

import Image from "next/image";
import {
  ArrowRight,
  BookOpen,
  Coins,
  Globe2,
  Leaf,
  UsersRound,
  WalletCards,
} from "lucide-react";
import { DAPP_URL, assetPath } from "@/lib/constants";
import { LiveInfoBar } from "@/components/LiveInfoBar";
import { LocalizedText } from "@/components/LocalizedText";
import { usePathname } from "next/navigation";
import { getLocaleFromPathname, translateText } from "@/lib/i18n";

const orbitItems = [
  {
    icon: BookOpen,
    label: "Learn",
    className: "celoht-orbit-chip celoht-orbit-chip-1 left-0 top-8",
  },
  {
    icon: UsersRound,
    label: "Agents",
    className: "celoht-orbit-chip celoht-orbit-chip-2 right-0 top-10",
  },
  {
    icon: Leaf,
    label: "Impact",
    className: "celoht-orbit-chip celoht-orbit-chip-3 bottom-6 left-5",
  },
  {
    icon: Coins,
    label: "Payments",
    className: "celoht-orbit-chip celoht-orbit-chip-4 bottom-7 right-8",
  },
];

export function Hero() {
  const pathname = usePathname();
  const locale = getLocaleFromPathname(pathname);
  return (
    <>
      <LiveInfoBar />
      <section
        aria-labelledby="hero-title"
        className="relative isolate overflow-hidden border-b border-navy-800 bg-navy-950 text-parchment-50"
      >
        <div
          className="pointer-events-none absolute inset-0 z-0"
          aria-hidden="true"
        >
          <Image
            src={assetPath("/sitadel.webp")}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-[center_38%]"
          />
          <div className="absolute inset-0 bg-navy-950/25" />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-950/95 via-navy-950/78 to-navy-950/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-950/75 via-transparent to-navy-950/15" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_72%_38%,rgba(247,208,70,0.12),transparent_38%)]" />
        </div>
        <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-12 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-[1.12fr_0.88fr] lg:gap-16 lg:py-24">
          <div className="relative z-10">
            <div className="celoht-hero-reveal inline-flex items-center gap-2 rounded-full border border-gold-300/25 bg-gold-500/8 px-3 py-1.5 font-mono text-[0.62rem] uppercase tracking-[0.22em] text-gold-300">
              <span
                className="h-1.5 w-1.5 rounded-full bg-gold-300"
                aria-hidden="true"
              />
              CeloHT
            </div>

            <h1
              id="hero-title"
              className="celoht-hero-reveal celoht-hero-reveal-2 mt-5 max-w-3xl font-display text-5xl font-bold leading-[0.96] tracking-[-0.05em] text-parchment-50 sm:text-6xl lg:text-7xl"
            >
              <LocalizedText>
                Advancing Digital Access Through Open Technology
              </LocalizedText>
            </h1>

            <p className="celoht-hero-reveal celoht-hero-reveal-3 mt-6 max-w-2xl text-lg leading-8 text-parchment-100/75">
              <LocalizedText>
                CeloHT is a Haiti-rooted open-source initiative. We share
                practical education and digital tools for payments, community
                support, reforestation, and everyday use.
              </LocalizedText>
            </p>

            <div className="celoht-hero-reveal celoht-hero-reveal-4 mt-8 flex flex-wrap gap-3">
              <LocalizedLink
                href={DAPP_URL}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex min-h-12 items-center gap-2 rounded-full border border-gold-300/50 bg-gold-500 px-6 py-3 text-sm font-bold text-navy-950 shadow-[0_12px_30px_rgba(248,211,79,0.2)] transition-all duration-300 hover:-translate-y-0.5 hover:border-gold-300 hover:bg-gold-300 hover:text-navy-950"
              >
                <LocalizedText>Open CeloHT dApp</LocalizedText>
                <ArrowRight
                  size={16}
                  aria-hidden="true"
                  className="transition-transform group-hover:translate-x-0.5"
                />
              </LocalizedLink>
              <LocalizedLink
                href="/technology"
                className="group inline-flex min-h-12 items-center gap-2 rounded-full border border-parchment-100/30 bg-white/3 px-6 py-3 text-sm font-semibold text-parchment-50 transition-all duration-300 hover:-translate-y-0.5 hover:border-gold-300 hover:text-gold-300"
              >
                <LocalizedText>Explore the infrastructure</LocalizedText>
              </LocalizedLink>
            </div>
            <div className="celoht-hero-reveal celoht-hero-reveal-5 mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-parchment-100/65">
              <span className="inline-flex items-center gap-2 rounded-full border border-forest-500/25 bg-forest-500/8 px-2.5 py-1">
                <span className="h-1.5 w-1.5 rounded-full bg-forest-400" />{" "}
                <LocalizedText>Haitian-led</LocalizedText>
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-gold-500/25 bg-gold-500/8 px-2.5 py-1">
                <span className="h-1.5 w-1.5 rounded-full bg-gold-400" />{" "}
                <LocalizedText>Built in public</LocalizedText>
              </span>
              <LocalizedLink
                href="/documentation"
                className="inline-flex items-center gap-1.5 underline-offset-4 hover:underline"
              >
                <BookOpen size={14} aria-hidden="true" />{" "}
                <LocalizedText>Documentation</LocalizedText>
              </LocalizedLink>
            </div>
          </div>

          <div className="celoht-hero-visual relative flex min-h-[22rem] items-center justify-center overflow-hidden rounded-[1.75rem] border border-parchment-100/20 bg-navy-950/35 p-4 backdrop-blur-[2px] lg:min-h-[30rem]">
            <div className="absolute left-5 right-5 top-5 flex items-center justify-between border-b border-parchment-100/10 pb-3 font-mono text-[0.55rem] uppercase tracking-[0.18em] text-parchment-100/45 sm:left-7 sm:right-7 sm:top-7">
              <span>{translateText("Product preview", locale)}</span>
              <span className="inline-flex items-center gap-2 text-forest-400">
                <span
                  className="h-1.5 w-1.5 rounded-full bg-forest-400"
                  aria-hidden="true"
                />
                {translateText("Open ecosystem", locale)}
              </span>
            </div>
            <div className="absolute inset-0 opacity-90">
              <div className="celoht-halo-ring absolute inset-x-10 top-10 h-52 rounded-full border border-gold-400/25" />
              <div className="celoht-halo-ring celoht-halo-ring-2 absolute inset-x-16 top-16 h-40 rounded-full border border-parchment-100/15" />
              <div className="celoht-halo-ring celoht-halo-ring-3 absolute left-1/2 top-1/2 h-[20rem] w-[20rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-parchment-100/12" />
            </div>

            <div className="relative flex h-full w-full max-w-md items-center justify-center">
              {orbitItems.map(({ icon: Icon, label, className }) => {
                const IconComponent = Icon;
                return (
                  <div
                    key={label}
                    className={`absolute flex items-center gap-2 rounded-full border border-parchment-100/15 bg-navy-900/80 px-3 py-2 text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-parchment-100/80 shadow-lg shadow-navy-950/40 ${className}`}
                  >
                    <IconComponent
                      size={12}
                      aria-hidden="true"
                      className="text-gold-300"
                    />
                    {translateText(label, locale)}
                  </div>
                );
              })}

              <div className="relative z-10 flex items-center justify-center">
                <div
                  className="celoht-core-glow absolute h-28 w-28 rounded-full border border-gold-300/30 bg-gold-500/10 blur-2xl"
                  aria-hidden="true"
                />
                <div className="celoht-logo-mark relative flex h-36 w-36 items-center justify-center overflow-hidden rounded-full border border-gold-300/30 bg-[radial-gradient(circle_at_32%_28%,#fff5be_0%,#f7dc70_20%,#d39c1d_58%,#8d5f08_100%)] shadow-[0_20px_70px_rgba(247,208,70,0.34)]">
                  <div
                    className="absolute inset-3 rounded-full border border-navy-950/20"
                    aria-hidden="true"
                  />
                  <Image
                    src={assetPath("/celoht-logo.webp")}
                    alt={translateText("CeloHT logo", locale)}
                    width={128}
                    height={128}
                    priority
                    sizes="(max-width: 639px) 9rem, 12rem"
                    className="relative z-10 h-full w-full object-cover"
                  />
                </div>
              </div>

              <div className="celoht-badge-drift absolute bottom-6 left-1/2 -translate-x-1/2 rounded-full border border-parchment-100/15 bg-navy-950/80 px-4 py-2 text-center shadow-[0_10px_28px_rgba(2,8,20,0.35)] backdrop-blur-sm">
                <p className="font-mono text-[0.58rem] uppercase tracking-[0.22em] text-gold-300">
                  CeloHT
                </p>
                <div className="mt-2 flex items-center justify-center gap-2 text-[0.56rem] uppercase tracking-[0.18em] text-parchment-100/70">
                  <Globe2
                    size={12}
                    aria-hidden="true"
                    className="text-forest-400"
                  />
                  Haiti
                </div>
              </div>

              <LocalizedLink
                href={DAPP_URL}
                target="_blank"
                rel="noreferrer"
                aria-label={translateText("Open CeloHT wallet access", locale)}
                className="celoht-wallet-orbit group absolute left-1/2 top-1/2 inline-flex items-center gap-2 rounded-full border border-forest-500/30 bg-forest-500/10 px-3 py-1.5 text-[0.56rem] font-semibold uppercase tracking-[0.14em] text-forest-300 shadow-[0_12px_24px_rgba(24,119,86,0.22)] transition-all duration-300 hover:-translate-y-0.5 hover:border-gold-300 hover:text-gold-300"
              >
                <WalletCards size={12} aria-hidden="true" />
                {translateText("Wallet access", locale)}
              </LocalizedLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
