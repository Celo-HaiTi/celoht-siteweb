import {
  ArrowUpRight,
  Check,
  CircleDollarSign,
  Network,
  Smartphone,
  WalletCards,
} from "lucide-react";
import Image from "next/image";
import { Section } from "@/components/Section";
import { assetPath } from "@/lib/constants";
import { LocalizedText } from "@/components/LocalizedText";

const walletCards = [
  {
    title: "MiniPay",
    badge: "Mobile-first Celo Wallet",
    description:
      "MiniPay provides a lightweight, mobile-first wallet experience for accessing stablecoins and Web3 applications on Celo. CeloHT is designed to support MiniPay as part of its broader wallet connectivity infrastructure.",
    features: [
      "Celo-native wallet experience",
      "Mobile-first design",
      "Stablecoin-focused payments",
      "Web3 application connectivity",
      "Designed for accessible digital finance",
    ],
    href: "https://docs.minipay.xyz/",
    icon: Smartphone,
    logo: "/minipay-logo.svg",
    logoAlt: "MiniPay",
  },
  {
    title: "WalletConnect",
    badge: "Multi-Wallet Connectivity",
    description:
      "WalletConnect provides an interoperability layer that enables users to connect compatible Web3 wallets to CeloHT applications, creating a flexible and wallet-agnostic user experience.",
    features: [
      "Multi-wallet connectivity",
      "Secure wallet sessions",
      "Web3 interoperability",
      "Mobile and desktop support",
      "Celo application integration",
    ],
    href: "https://walletconnect.network/",
    icon: Network,
    logo: "/walletconnect-logo.svg",
    logoAlt: "WalletConnect",
  },
] as const;

export function WalletConnectivitySection() {
  return (
    <Section
      id="wallet-connectivity"
      eyebrow={<LocalizedText>Wallet infrastructure</LocalizedText>}
      title={<LocalizedText>Wallet Connectivity</LocalizedText>}
      className="relative overflow-hidden"
    >
      <p className="max-w-3xl text-lg leading-8 text-ink-soft dark:text-parchment-100/75">
        <LocalizedText>
          Wallet tools should be clear, accessible, and easy to understand.
        </LocalizedText>
      </p>
      <p className="mt-4 max-w-3xl text-sm leading-7 text-ink-soft dark:text-parchment-100/65">
        <LocalizedText>
          CeloHT works on wallet access across the Celo ecosystem. The goal is
          straightforward connections between people, CeloHT applications, and
          supported Web3 wallets.
        </LocalizedText>
      </p>

      <div className="mt-8 flex flex-col gap-4 rounded-2xl border border-gold-500/20 bg-[linear-gradient(110deg,rgba(255,212,59,0.08),rgba(10,27,48,0.72))] p-5 shadow-[0_16px_44px_rgba(2,8,20,0.16)] sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div>
          <p className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-gold-300">
            <LocalizedText>Current wallet reference</LocalizedText>
          </p>
          <p className="mt-2 text-sm leading-6 text-parchment-100/75">
            <LocalizedText>
              Valora is recommended where applicable, but it is not affiliated
              with CeloHT and is not the project&apos;s exclusive wallet. The
              wider ecosystem remains open to MiniPay, WalletConnect-compatible
              wallets, and other supported wallet experiences where appropriate.
            </LocalizedText>
          </p>
        </div>
        <a
          href="https://valoraapp.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-md border border-gold-300/40 px-4 py-2.5 text-sm font-semibold text-gold-300 transition-colors hover:border-gold-300 hover:bg-gold-500/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-300"
        >
          <Image
            src={assetPath("/valora-app-icon.webp")}
            alt=""
            width={24}
            height={24}
            className="rounded-md"
          />
          <LocalizedText>Valora wallet</LocalizedText>
          <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        {walletCards.map((card) => {
          const Icon = card.icon;
          return (
            <article
              key={card.title}
              className="group relative flex h-full min-h-[34rem] flex-col overflow-hidden rounded-2xl border border-parchment-100/12 bg-[linear-gradient(145deg,rgba(16,38,64,0.92),rgba(6,20,38,0.98))] p-6 shadow-[0_20px_60px_rgba(2,8,20,0.2)] transition-all duration-300 hover:-translate-y-1 hover:border-gold-500/45 hover:shadow-[0_24px_70px_rgba(2,8,20,0.35)] sm:p-8"
            >
              <div
                className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-gold-500/8 blur-3xl transition-opacity duration-300 group-hover:opacity-100"
                aria-hidden="true"
              />
              <div className="flex items-start justify-between gap-4">
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-gold-500/25 bg-gold-500/10 p-2.5">
                    <Image
                      src={assetPath(card.logo)}
                      alt={card.logoAlt}
                      width={120}
                      height={40}
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>
                  <div>
                    <p className="font-mono text-[0.62rem] uppercase tracking-[0.16em] text-gold-300">
                      <LocalizedText>{card.badge}</LocalizedText>
                    </p>
                    <h3 className="mt-1 font-display text-2xl font-semibold text-parchment-50">
                      {card.title}
                    </h3>
                  </div>
                </div>
                <Icon
                  className="mt-1 shrink-0 text-gold-300/80"
                  size={22}
                  aria-hidden="true"
                />
              </div>
              <p className="relative mt-7 text-sm leading-7 text-parchment-100/70">
                <LocalizedText>{card.description}</LocalizedText>
              </p>
              <ul className="relative mt-6 grid gap-3 border-t border-parchment-100/10 pt-6 text-sm text-parchment-100/80 sm:grid-cols-2">
                {card.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2">
                    <Check
                      size={16}
                      className="mt-0.5 shrink-0 text-gold-300"
                      aria-hidden="true"
                    />
                    <span>
                      <LocalizedText>{feature}</LocalizedText>
                    </span>
                  </li>
                ))}
              </ul>
              <div className="relative mt-auto pt-8">
                <a
                  href={card.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-flex min-h-11 w-fit items-center gap-2 rounded-md bg-gold-500 px-5 py-3 text-sm font-bold text-navy-950 transition-all hover:-translate-y-0.5 hover:bg-gold-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-300"
                >
                  <LocalizedText>Explore</LocalizedText> {card.title}
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </div>
            </article>
          );
        })}
      </div>

      <div className="mt-10 rounded-2xl border border-gold-500/20 bg-navy-900/65 px-5 py-7 sm:px-8">
        <p className="text-center font-mono text-[0.62rem] uppercase tracking-[0.2em] text-gold-300">
          <LocalizedText>
            One accessible path into the Celo ecosystem
          </LocalizedText>
        </p>
        <div className="mt-7 grid items-center gap-3 text-center sm:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr]">
          <div className="font-display text-lg font-semibold text-parchment-50">
            CeloHT
          </div>
          <span className="hidden text-gold-300/70 sm:block" aria-hidden="true">
            -&gt;
          </span>
          <div className="flex flex-wrap justify-center gap-2 text-sm text-parchment-100/75">
            <span className="rounded-full border border-gold-500/25 bg-gold-500/5 px-3 py-1.5">
              Valora
            </span>
            <span className="rounded-full border border-parchment-100/15 px-3 py-1.5">
              MiniPay
            </span>
            <span className="rounded-full border border-parchment-100/15 px-3 py-1.5">
              WalletConnect
            </span>
          </div>
          <span className="hidden text-gold-300/70 sm:block" aria-hidden="true">
            -&gt;
          </span>
          <div className="flex items-center justify-center gap-2 text-sm font-semibold text-parchment-50">
            <WalletCards
              size={17}
              className="text-gold-300"
              aria-hidden="true"
            />
            <LocalizedText>Celo Network</LocalizedText>
          </div>
          <span className="hidden text-gold-300/70 sm:block" aria-hidden="true">
            -&gt;
          </span>
          <div className="flex items-center justify-center gap-2 text-sm font-semibold text-parchment-50">
            <CircleDollarSign
              size={17}
              className="text-gold-300"
              aria-hidden="true"
            />
            USDm / CELO
          </div>
        </div>
      </div>
    </Section>
  );
}
