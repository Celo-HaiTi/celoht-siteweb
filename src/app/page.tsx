import type { Metadata } from "next";
import Image from "next/image";

import {
  ArrowRight,
  ArrowDownToLine,
  ArrowUpFromLine,
  BookOpen,
  Code2,
  Globe2,
  Leaf,
  LockKeyhole,
  Scale,
  Sprout,
  UsersRound,
  WalletCards,
} from "lucide-react";
import { Hero } from "@/components/Hero";
import { Section } from "@/components/Section";
import { StatGrid } from "@/components/StatGrid";
import { assetPath, GITHUB_ORG_URL, DAPP_URL } from "@/lib/constants";
import {
  absoluteSiteUrl,
  localizedLanguageAlternates,
  serializeJsonLd,
} from "@/lib/seo";
import { publicProjects } from "@/lib/open-source-professional";
import { LocalizedText } from "@/components/LocalizedText";
import { LocalizedLink } from "@/components/LocalizedLink";
import { LocalizedNav } from "@/components/LocalizedNav";

export const metadata: Metadata = {
  title: "CeloHT | Advancing Digital Access Through Open Technology",
  description:
    "Celo-HaiTi advances digital access through open technology, building practical tools for education, financial access, and community participation.",
  alternates: {
    canonical: "/",
    languages: localizedLanguageAlternates("/"),
  },
  openGraph: {
    title: "CeloHT | Advancing Digital Access Through Open Technology",
    description:
      "Celo-HaiTi advances digital access through open technology, building practical tools for education, financial access, and community participation.",
    url: absoluteSiteUrl("/"),
  },
  twitter: {
    card: "summary_large_image",
    title: "CeloHT | Advancing Digital Access Through Open Technology",
    description:
      "Celo-HaiTi advances digital access through open technology, building practical tools for education, financial access, and community participation.",
  },
};

const siteUrl = absoluteSiteUrl("/");
const organizationId = `${siteUrl}#organization`;
const websiteId = `${siteUrl}#website`;
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": organizationId,
      name: "Celo-HaiTi",
      alternateName: "CeloHT",
      url: siteUrl,
      slogan: "Advancing Digital Access Through Open Technology.",
      description:
        "Celo-HaiTi advances digital access through open technology, building practical tools for education, financial access, and community participation.",
      logo: {
        "@type": "ImageObject",
        url: absoluteSiteUrl("/celoht-logo.png", false),
      },
      sameAs: [GITHUB_ORG_URL],
    },
    {
      "@type": "WebSite",
      "@id": websiteId,
      url: siteUrl,
      name: "CeloHT",
      publisher: { "@id": organizationId },
      inLanguage: ["en", "fr", "ht", "es", "pt-BR"],
    },
    {
      "@type": "WebPage",
      "@id": `${siteUrl}#webpage`,
      url: siteUrl,
      name: "CeloHT | Advancing Digital Access Through Open Technology",
      description: metadata.description,
      isPartOf: { "@id": websiteId },
      about: { "@id": organizationId },
      inLanguage: "en",
    },
  ],
};

const ecosystemPaths = [
  {
    icon: BookOpen,
    label: "Education",
    title: "Start with understanding.",
    copy: "Financial literacy, blockchain fundamentals, and digital security education delivered primarily in Haitian Creole.",
    href: "/education",
    iconClass: "text-gold-300",
  },
  {
    icon: UsersRound,
    label: "Agent Network",
    title: "Put people in the loop.",
    copy: "A trained, community-rooted network helps users access digital payment tools and local support with confidence.",
    href: "/agent-network",
    iconClass: "text-parchment-100",
  },
  {
    icon: Leaf,
    label: "Reforestation",
    title: "Care for the land.",
    copy: "CeloHT supports reforestation work in Léogâne, with local participation and practical needs such as water and nursery care.",
    href: "/reforestation",
    iconClass: "text-forest-400",
  },
];

export default function HomePage() {
  return (
    <div className="celoht-home-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />

      <Hero />

      <section className="bg-white">
        <Section
          eyebrow={<LocalizedText>Why CeloHT</LocalizedText>}
          title={
            <LocalizedText>Digital tools need to fit real life.</LocalizedText>
          }
        >
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <p className="font-display text-3xl leading-tight text-ink dark:text-parchment-50 sm:text-4xl">
              <LocalizedText>A practical, Haitian approach.</LocalizedText>
            </p>
            <div className="max-w-2xl space-y-5 text-base leading-7 text-ink-soft dark:text-parchment-100/70">
              <p>
                <LocalizedText>
                  CeloHT exists because access is not only about software. It is
                  about literacy, trust, local support, and a path that makes
                  sense in everyday life. We build the conditions for people to
                  understand, use, and benefit from digital tools with more
                  confidence.
                </LocalizedText>
              </p>
              <p>
                <LocalizedText>
                  That is why our work starts with education, grows through
                  community agents, and connects to reforestation and measurable
                  impact. The goal is not a single feature. It is a working
                  ecosystem people can participate in with clarity.
                </LocalizedText>
              </p>
              <LocalizedLink
                href="/about"
                className="group inline-flex items-center gap-2 font-semibold text-ink underline-offset-4 hover:underline dark:text-parchment-50"
              >
                <LocalizedText>Read the CeloHT story</LocalizedText>
                <ArrowRight
                  size={16}
                  aria-hidden="true"
                  className="transition-transform group-hover:translate-x-1"
                />
              </LocalizedLink>
            </div>
          </div>
        </Section>
      </section>

      <section className="bg-white">
        <Section
          eyebrow={<LocalizedText>Open-source ecosystem</LocalizedText>}
          title={
            <LocalizedText>
              Public infrastructure that can be inspected, discussed, and
              improved.
            </LocalizedText>
          }
        >
          <div className="grid gap-6 lg:grid-cols-[1fr_1.4fr] lg:items-end">
            <p className="max-w-xl text-base leading-7 text-ink-soft dark:text-parchment-100/70">
              <LocalizedText>
                CeloHT is not only a public website or an application. Its
                documentation, backend, indexer, data layer, governance tools,
                research, and community resources are developed in public.
              </LocalizedText>
            </p>
            <div className="grid gap-px overflow-hidden border border-navy-700/15 bg-navy-700/15 sm:grid-cols-3 dark:border-parchment-100/10 dark:bg-parchment-100/10">
              {publicProjects.slice(0, 3).map((project) => (
                <div
                  key={project.name}
                  className="bg-white p-5 dark:bg-navy-950"
                >
                  <p className="font-display font-semibold">{project.name}</p>
                  <p className="mt-2 text-xs leading-5 text-ink-soft dark:text-parchment-100/65">
                    <LocalizedText>{project.role}</LocalizedText>
                  </p>
                </div>
              ))}
            </div>
          </div>
          <LocalizedLink
            href="/projects"
            className="mt-8 inline-flex items-center gap-2 font-semibold text-ink underline-offset-4 hover:underline dark:text-parchment-50"
          >
            <LocalizedText>
              Explore Projects &amp; Public Infrastructure
            </LocalizedText>
            <ArrowRight size={16} aria-hidden="true" />
          </LocalizedLink>
        </Section>
      </section>

      <section className="border-y border-navy-700/10 bg-navy-950 text-parchment-50 dark:border-parchment-100/10">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
          <div className="max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-gold-300">
              <LocalizedText>Three pillars. One mission.</LocalizedText>
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold sm:text-5xl">
              <LocalizedText>
                Education, local access, and long-term resilience.
              </LocalizedText>
            </h2>
          </div>
          <div className="mt-12 grid gap-px overflow-hidden border border-parchment-100/15 bg-parchment-100/15 sm:grid-cols-2 lg:grid-cols-3">
            {ecosystemPaths.map((item) => {
              const Icon = item.icon;
              return (
                <LocalizedLink
                  key={item.label}
                  href={item.href}
                  className="celoht-pillar-card group bg-navy-950 p-6 transition-colors hover:bg-navy-800 sm:p-7"
                >
                  <Icon
                    size={24}
                    strokeWidth={1.5}
                    className={item.iconClass}
                    aria-hidden="true"
                  />
                  <p className="mt-12 font-mono text-[0.68rem] uppercase tracking-[0.18em] text-parchment-100/45">
                    <LocalizedText>{item.label}</LocalizedText>
                  </p>
                  <h3 className="mt-3 font-display text-2xl font-semibold">
                    <LocalizedText>{item.title}</LocalizedText>
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-parchment-100/65">
                    <LocalizedText>{item.copy}</LocalizedText>
                  </p>
                  <span className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-gold-300">
                    <LocalizedText>Explore</LocalizedText>{" "}
                    <ArrowRight
                      size={15}
                      aria-hidden="true"
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </span>
                </LocalizedLink>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-y border-parchment-100 bg-parchment-100/60">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-20">
          <div className="mb-8 max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-gold-800">
              <LocalizedText>The CeloHT product layer</LocalizedText>
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold sm:text-5xl">
              <LocalizedText>
                A usable platform for learning, wallets, payments, and community
                participation.
              </LocalizedText>
            </h2>
          </div>

          <div className="grid items-center gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:gap-16">
            <div className="rounded-[1.75rem] border border-navy-700/15 bg-white p-6 shadow-[0_24px_80px_rgba(2,12,24,0.08)] sm:p-8">
              <p className="font-mono text-[0.62rem] uppercase tracking-[0.2em] text-gold-800">
                <LocalizedText>Product foundations</LocalizedText>
              </p>
              <ul className="mt-6 space-y-4">
                {[
                  "Connect a wallet in a familiar mobile-first flow.",
                  "Learn through practical education and wallet onboarding.",
                  "Use trusted local support through the agent network.",
                  "Participate in reforestation and community impact programs.",
                ].map((point) => (
                  <li
                    key={point}
                    className="flex gap-3 text-sm leading-6 text-ink-soft"
                  >
                    <span
                      className="mt-1 inline-flex h-2.5 w-2.5 shrink-0 rounded-full bg-gold-500"
                      aria-hidden="true"
                    />
                    <span>
                      <LocalizedText>{point}</LocalizedText>
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 rounded-[1.4rem] border border-gold-300/25 bg-[linear-gradient(145deg,rgba(248,211,79,0.12),rgba(13,33,55,0.82))] p-4 shadow-sm">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="font-mono text-[0.56rem] uppercase tracking-[0.16em] text-gold-300">
                      <LocalizedText>CeloHT · Finance</LocalizedText>
                    </p>
                    <p className="mt-2 text-sm leading-6 text-parchment-100/80">
                      <LocalizedText>
                        A premium access layer for learning, wallets, and
                        real-world participation.
                      </LocalizedText>
                    </p>
                  </div>
                  <span className="celoht-demo-badge rounded-full border border-gold-300/30 bg-gold-500/10 px-2.5 py-1.5 font-mono text-[0.5rem] uppercase tracking-[0.12em] text-gold-300">
                    <LocalizedText>Live preview</LocalizedText>
                  </span>
                </div>
              </div>
              <p className="mt-4 rounded-xl border border-navy-700/10 bg-parchment-100/40 px-4 py-3 text-xs leading-5 text-ink-soft">
                <LocalizedText>
                  Illustrative product preview. Displayed balances,
                  transactions, activities, and indicators demonstrate intended
                  interface functionality. They are not records of actual user
                  transactions or verified real-world impact.
                </LocalizedText>
              </p>

              <LocalizedLink
                href="/dapp"
                className="mt-8 inline-flex items-center gap-2 font-semibold text-ink underline-offset-4 hover:underline"
              >
                <LocalizedText>Learn more about the platform</LocalizedText>
                <ArrowRight size={16} aria-hidden="true" />
              </LocalizedLink>
            </div>

            <div className="celoht-phone-stage flex justify-center lg:justify-end">
              <div className="celoht-phone-shell relative w-full max-w-[20.5rem] rounded-[3rem] border border-white/20 bg-[#111b2b] p-2 shadow-[0_30px_90px_rgba(2,12,24,0.36)] ring-1 ring-white/10 sm:max-w-[22rem] sm:p-2.5 md:max-w-[23rem] lg:max-w-[24rem]">
                <div
                  className="celoht-phone-frame pointer-events-none absolute inset-0 rounded-[3rem] border border-gold-300/10"
                  aria-hidden="true"
                />

                <div className="celoht-phone-screen relative overflow-hidden rounded-[2.45rem] border border-white/10 bg-gradient-to-b from-[#081827] via-[#0c1f31] to-[#071525] shadow-inner">
                  <div
                    className="celoht-island absolute left-1/2 top-3 z-20 h-6 w-24 -translate-x-1/2 rounded-full bg-[#040b13] shadow-[inset_0_1px_2px_rgba(255,255,255,0.12),_0_0_12px_rgba(111,196,155,0.08)]"
                    aria-hidden="true"
                  />

                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(248,211,79,0.15),_transparent_32%),radial-gradient(circle_at_bottom,_rgba(111,196,155,0.12),_transparent_38%)]" />
                  <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#071525] to-transparent opacity-90" />

                  <div className="relative z-10 flex h-full flex-col overflow-y-auto px-2.5 pb-2.5 pt-7 sm:px-3 sm:pb-3">
                    <div className="flex items-center justify-between text-[0.52rem] font-medium text-parchment-100/60">
                      <span className="font-mono tracking-[0.2em]">09:41</span>
                      <span className="inline-flex items-center gap-1 rounded-full border border-forest-400/20 bg-forest-400/10 px-1.25 py-0.5 text-[0.42rem] font-medium uppercase tracking-[0.12em] text-forest-300">
                        <LockKeyhole size={9} aria-hidden="true" />{" "}
                        <LocalizedText>Wallet connected</LocalizedText>
                      </span>
                    </div>

                    <div className="mt-3 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        <div className="flex h-8 w-8 items-center justify-center overflow-hidden rounded-full border border-gold-300/30 bg-[linear-gradient(135deg,rgba(248,211,79,0.2),rgba(13,33,55,0.75))]">
                          <Image
                            src={assetPath("/celoht-logo.webp")}
                            alt="CeloHT"
                            width={32}
                            height={32}
                            sizes="32px"
                            className="h-full w-full rounded-full object-cover"
                          />
                        </div>
                        <div>
                          <p className="font-display text-sm font-semibold leading-none text-parchment-50">
                            CeloHT
                          </p>
                          <p className="mt-1 font-mono text-[0.48rem] uppercase tracking-[0.16em] text-parchment-100/60">
                            <LocalizedText>Finance</LocalizedText>
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        className="min-w-0 max-w-full whitespace-normal break-words rounded-full border border-parchment-100/15 bg-parchment-100/5 px-2.5 py-1.5 text-center text-[0.5rem] font-medium uppercase tracking-[0.12em] text-parchment-100/75 transition-colors hover:border-gold-300/40 hover:text-gold-300"
                      >
                        <LocalizedText>Apps</LocalizedText>
                      </button>
                    </div>

                    <div className="mt-2.5 rounded-[1.08rem] border border-gold-300/20 bg-[linear-gradient(135deg,rgba(248,211,79,0.12),rgba(31,56,77,0.92),rgba(9,21,35,0.98))] p-2.25 shadow-[0_14px_26px_rgba(248,211,79,0.10),0_16px_28px_rgba(5,13,24,0.22)] ring-1 ring-white/5 backdrop-blur-[1px]">
                      <div className="flex items-center justify-between gap-2">
                        <div>
                          <p className="font-mono text-[0.52rem] uppercase tracking-[0.16em] text-parchment-100/55">
                            <LocalizedText>Connected wallet</LocalizedText>
                          </p>
                          <p className="mt-1 font-mono text-[0.52rem] text-parchment-50/90">
                            0xAC4F2AE7…9c94Bb66
                          </p>
                        </div>
                        <span className="rounded-full border border-gold-300/20 bg-gold-500/10 px-1.75 py-0.75 text-[0.42rem] font-medium uppercase tracking-[0.12em] text-gold-300">
                          <LocalizedText>Connected</LocalizedText>
                        </span>
                      </div>
                    </div>

                    <div className="mt-2.5 rounded-[1.18rem] border border-parchment-100/10 bg-[linear-gradient(180deg,rgba(17,43,64,0.86),rgba(10,27,43,0.98),rgba(6,17,29,1))] p-2.25 shadow-[0_16px_28px_rgba(5,13,24,0.30),inset_0_1px_0_rgba(255,255,255,0.06)] ring-1 ring-white/5">
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-2">
                          <span
                            className="inline-flex h-2.5 w-2.5 rounded-full bg-forest-400 shadow-[0_0_0_5px_rgba(111,196,155,0.12)]"
                            aria-hidden="true"
                          />
                          <p className="font-mono text-[0.52rem] uppercase tracking-[0.16em] text-parchment-100/70">
                            Celo Sepolia
                          </p>
                        </div>
                        <span className="rounded-full border border-gold-300/20 bg-gold-500/10 px-1.5 py-0.5 font-mono text-[0.46rem] uppercase tracking-[0.12em] text-gold-300">
                          <LocalizedText>Live</LocalizedText>
                        </span>
                      </div>

                      <p className="mt-3 font-mono text-[0.5rem] uppercase tracking-[0.16em] text-parchment-100/55">
                        <LocalizedText>Portfolio balance</LocalizedText>
                      </p>
                      <div className="mt-2 flex items-end justify-between gap-3">
                        <p className="font-display text-[2.05rem] font-semibold leading-none text-parchment-50">
                          $0.00
                        </p>
                        <p className="font-mono text-[0.46rem] uppercase tracking-[0.14em] text-gold-300">
                          USDm
                        </p>
                      </div>
                      <p className="mt-2 text-[0.56rem] leading-4 text-parchment-100/60">
                        <LocalizedText>
                          ≈ Local currency estimate unavailable until a price
                          feed is configured.
                        </LocalizedText>
                      </p>
                    </div>

                    <div className="mt-2.5 grid grid-cols-2 gap-1.5">
                      <div className="rounded-[1.02rem] border border-parchment-100/10 bg-navy-900/55 p-2.5 shadow-sm">
                        <p className="font-mono text-[0.46rem] uppercase tracking-[0.14em] text-parchment-100/50">
                          CELO
                        </p>
                        <p className="mt-1.5 font-display text-lg font-semibold leading-none text-parchment-50">
                          0.85
                        </p>
                        <p className="mt-1 text-[0.42rem] uppercase tracking-[0.12em] text-parchment-100/55">
                          Celo Sepolia
                        </p>
                      </div>

                      <div className="rounded-[1.02rem] border border-parchment-100/10 bg-navy-900/55 p-2.5 shadow-sm">
                        <p className="font-mono text-[0.46rem] uppercase tracking-[0.14em] text-parchment-100/50">
                          USDm
                        </p>
                        <p className="mt-1.5 font-display text-lg font-semibold leading-none text-parchment-50">
                          0.00
                        </p>
                        <p className="mt-1 text-[0.42rem] uppercase tracking-[0.12em] text-parchment-100/55">
                          <LocalizedText>Stable value</LocalizedText>
                        </p>
                      </div>
                    </div>

                    <div className="mt-3 grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        className="inline-flex min-w-0 max-w-full flex-wrap items-center justify-center gap-1 whitespace-normal rounded-xl border border-gold-300/25 bg-gold-500/12 px-2 py-2 text-[0.56rem] font-semibold text-gold-300 transition-all hover:border-gold-300 hover:bg-gold-500/18 active:scale-95"
                      >
                        <ArrowUpFromLine
                          size={13}
                          aria-hidden="true"
                          className="shrink-0"
                        />
                        <span className="min-w-0 break-words text-center leading-tight">
                          <LocalizedText>Send</LocalizedText>
                        </span>
                      </button>
                      <button
                        type="button"
                        className="inline-flex min-w-0 max-w-full flex-wrap items-center justify-center gap-1 whitespace-normal rounded-xl border border-parchment-100/15 bg-parchment-100/5 px-2 py-2 text-[0.56rem] font-semibold text-parchment-50 transition-all hover:border-gold-300/40 hover:text-gold-300 active:scale-95"
                      >
                        <ArrowDownToLine
                          size={13}
                          aria-hidden="true"
                          className="shrink-0"
                        />
                        <span className="min-w-0 break-words text-center leading-tight">
                          <LocalizedText>Receive</LocalizedText>
                        </span>
                      </button>
                    </div>

                    <div className="mt-2.5 rounded-[1rem] border border-parchment-100/10 bg-navy-900/50 p-2 shadow-sm">
                      <div className="flex items-center justify-between gap-2">
                        <p className="font-mono text-[0.5rem] uppercase tracking-[0.14em] text-parchment-100/55">
                          <LocalizedText>Timeline</LocalizedText>
                        </p>
                        <span className="inline-flex items-center gap-1.5 text-[0.46rem] uppercase tracking-[0.12em] text-parchment-100/60">
                          <span
                            className="h-1.5 w-1.5 rounded-full bg-forest-400"
                            aria-hidden="true"
                          />
                          <LocalizedText>Live</LocalizedText>
                        </span>
                      </div>

                      <div className="mt-3 space-y-2.5">
                        {[
                          {
                            label: "Received",
                            amount: "+$250.00",
                            meta: "Jean • 10:42 AM",
                          },
                          {
                            label: "Sent",
                            amount: "-$75.00",
                            meta: "Marie • 09:12 AM",
                          },
                          {
                            label: "Pending",
                            amount: "-$35.00",
                            meta: "Agent payment • 07:54 AM",
                          },
                        ].map((item) => (
                          <div
                            key={item.label}
                            className="flex items-center justify-between gap-3 rounded-xl border border-parchment-100/8 bg-parchment-100/[0.02] p-2"
                          >
                            <div>
                              <p className="font-mono text-[0.46rem] uppercase tracking-[0.12em] text-parchment-100/55">
                                <LocalizedText>{item.label}</LocalizedText>
                              </p>
                              <p className="mt-1 text-[0.54rem] text-parchment-100/70">
                                <LocalizedText>{item.meta}</LocalizedText>
                              </p>
                            </div>
                            <p
                              className={`font-display text-sm font-semibold ${
                                item.amount.startsWith("+")
                                  ? "text-gold-300"
                                  : item.amount.startsWith("-")
                                    ? "text-parchment-100"
                                    : "text-gold-300"
                              }`}
                            >
                              {item.amount}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="mt-2.5 grid grid-cols-2 gap-1.5 md:grid-cols-4">
                      {[
                        ["USDm transferred", "$1,280.50"],
                        ["Illustrative transactions", "18"],
                        ["Education progress", "72%"],
                        ["Illustrative tree indicator", "640"],
                      ].map(([label, value]) => (
                        <div
                          key={label}
                          className="min-h-[4.75rem] rounded-[0.9rem] border border-white/10 bg-[linear-gradient(180deg,rgba(17,39,58,0.9),rgba(9,22,37,0.96))] p-2 text-center shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]"
                        >
                          <p className="font-display text-[0.8rem] font-semibold leading-tight text-parchment-50 sm:text-base">
                            {value}
                          </p>
                          <p className="mt-1 text-[0.38rem] leading-[1.15] text-parchment-100/60 sm:text-[0.47rem]">
                            <LocalizedText>{label}</LocalizedText>
                          </p>
                        </div>
                      ))}
                    </div>

                    <LocalizedNav
                      label="CeloHT preview navigation"
                      className="sticky bottom-0 z-20 mt-auto grid grid-cols-5 gap-1.5 rounded-t-[1.15rem] border border-white/10 bg-[linear-gradient(180deg,rgba(7,21,37,0.92),rgba(10,27,43,0.98))] p-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_-12px_28px_rgba(2,12,24,0.38)] backdrop-blur-sm"
                    >
                      {[
                        { icon: WalletCards, label: "Wallet", href: "/dapp" },
                        { icon: BookOpen, label: "Learn", href: "/education" },
                        {
                          icon: UsersRound,
                          label: "Agents",
                          href: "/agent-network",
                        },
                        {
                          icon: Sprout,
                          label: "Reforest",
                          href: "/reforestation",
                        },
                      ].map(({ icon: NavIcon, label, href }, index) => {
                        return (
                          <LocalizedLink
                            key={label}
                            href={href}
                            aria-current={index === 0 ? "page" : undefined}
                            className={`flex min-h-[3.25rem] min-w-0 flex-col items-center justify-center gap-0.5 rounded-[0.95rem] border px-1 text-center text-[0.42rem] font-semibold uppercase tracking-[0.08em] transition-all duration-200 sm:min-h-[3.75rem] sm:text-[0.5rem] ${
                              index === 0
                                ? "border-gold-300/35 bg-[linear-gradient(180deg,rgba(248,211,79,0.18),rgba(17,39,58,0.72))] text-gold-300 shadow-[0_10px_20px_rgba(248,211,79,0.12)]"
                                : "border-parchment-100/10 bg-[linear-gradient(180deg,rgba(17,39,58,0.44),rgba(9,22,37,0.7))] text-parchment-100/60 hover:border-gold-300/30 hover:bg-[linear-gradient(180deg,rgba(17,39,58,0.68),rgba(9,22,37,0.9))] hover:text-parchment-50"
                            }`}
                          >
                            <NavIcon
                              size={15}
                              aria-hidden="true"
                              className="shrink-0"
                            />
                            <span className="min-w-0 max-w-full break-words leading-tight">
                              <LocalizedText>{label}</LocalizedText>
                            </span>
                          </LocalizedLink>
                        );
                      })}
                      <a
                        href={new URL("/governance/", DAPP_URL).toString()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex min-h-[3.25rem] flex-col items-center justify-center gap-0.5 rounded-[0.95rem] border border-parchment-100/10 bg-[linear-gradient(180deg,rgba(17,39,58,0.44),rgba(9,22,37,0.7))] px-1 text-[0.42rem] font-semibold uppercase tracking-[0.08em] text-parchment-100/60 transition-all duration-200 hover:border-gold-300/30 hover:bg-[linear-gradient(180deg,rgba(17,39,58,0.68),rgba(9,22,37,0.9))] hover:text-parchment-50 sm:min-h-[3.75rem] sm:text-[0.5rem]"
                      >
                        <Scale size={15} aria-hidden="true" />
                        <LocalizedText>Governance</LocalizedText>
                      </a>
                    </LocalizedNav>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <Section
          eyebrow={<LocalizedText>How it works</LocalizedText>}
          title={
            <LocalizedText>
              Learn, access, participate, create impact.
            </LocalizedText>
          }
        >
          <div className="grid gap-4 md:grid-cols-5">
            {[
              {
                label: "Learn",
                text: "Build basic understanding in Haitian Creole.",
              },
              {
                label: "Access",
                text: "Use wallet-compatible tools in a trusted setup.",
              },
              {
                label: "Use",
                text: "Send, receive, and participate in local flows.",
              },
              {
                label: "Build",
                text: "Support community action and local entrepreneurship.",
              },
              {
                label: "Impact",
                text: "Contribute to measurable environmental and social progress.",
              },
            ].map((step) => (
              <div
                key={step.label}
                className="celoht-step-card rounded-2xl border border-navy-700/15 bg-parchment-100/30 p-5"
              >
                <h3 className="font-display text-2xl font-semibold text-ink">
                  <LocalizedText>{step.label}</LocalizedText>
                </h3>
                <p className="mt-2 text-sm leading-6 text-ink-soft">
                  <LocalizedText>{step.text}</LocalizedText>
                </p>
              </div>
            ))}
          </div>
        </Section>
      </section>

      <section className="border-y border-parchment-100 bg-white">
        <Section
          eyebrow={<LocalizedText>Impact, honestly reported</LocalizedText>}
          title={<LocalizedText>Progress you can inspect</LocalizedText>}
        >
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
            <p className="max-w-md text-base leading-7 text-ink-soft dark:text-parchment-100/70">
              <LocalizedText>
                CeloHT publishes what is known, distinguishes plans from
                results, and keeps evidence tied to real milestones rather than
                inflated claims.
              </LocalizedText>
            </p>
            <StatGrid
              stats={[
                { value: "Phase 1", label: "Current roadmap phase" },
                { value: "Léogâne", label: "Pilot region" },
                { value: "Creole-first", label: "Curriculum language" },
                { value: "3", label: "Permanent pillars" },
              ]}
            />
          </div>
          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm text-ink-soft dark:text-parchment-100/60">
            <span>
              <LocalizedText>Education</LocalizedText>
            </span>
            <span>
              <LocalizedText>Agent network</LocalizedText>
            </span>
            <span>
              <LocalizedText>Reforestation</LocalizedText>
            </span>
            <LocalizedLink
              href="/impact"
              className="font-semibold underline-offset-4 hover:underline"
            >
              <LocalizedText>See the impact framework →</LocalizedText>
            </LocalizedLink>
          </div>
        </Section>
      </section>

      <section className="border-y border-navy-700/10 bg-navy-950 text-parchment-50 dark:border-parchment-100/10">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-gold-300">
              <Globe2 size={15} aria-hidden="true" />{" "}
              <LocalizedText>Open and transparent</LocalizedText>
            </p>
            <h2 className="mt-4 font-display text-3xl font-semibold sm:text-5xl">
              <LocalizedText>
                Public work, clear standards, accountable growth.
              </LocalizedText>
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-7 text-parchment-100/70">
              <LocalizedText>
                The project makes its mission, governance, security
                expectations, and open-source work visible so people can
                evaluate the ecosystem with context rather than hype.
              </LocalizedText>
            </p>
          </div>
          <div className="mt-10 grid gap-px overflow-hidden border border-parchment-100/15 bg-parchment-100/15 sm:grid-cols-2 lg:grid-cols-5">
            {[
              {
                icon: WalletCards,
                title: "CeloHT DApp",
                copy: "The product layer for payments and participation.",
                href: DAPP_URL,
                external: true,
              },
              {
                icon: BookOpen,
                title: "Documentation",
                copy: "Public explanations of the project and its technology.",
                href: "/documentation",
              },
              {
                icon: UsersRound,
                title: "Community",
                copy: "How people get involved and learn together.",
                href: "/community",
              },
              {
                icon: Leaf,
                title: "Impact",
                copy: "What is measured and how progress is explained.",
                href: "/impact",
              },
              {
                icon: Code2,
                title: "Open Source",
                copy: "Independent access to the public code and project methods.",
                href: "/open-source",
              },
            ].map((item) => {
              const Icon = item.icon;
              const content = (
                <>
                  <Icon
                    size={24}
                    strokeWidth={1.5}
                    className="text-gold-300"
                    aria-hidden="true"
                  />
                  <h3 className="mt-8 font-display text-xl font-semibold">
                    <LocalizedText>{item.title}</LocalizedText>
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-parchment-100/65">
                    <LocalizedText>{item.copy}</LocalizedText>
                  </p>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-gold-300">
                    <LocalizedText>Explore</LocalizedText>{" "}
                    <ArrowRight size={15} aria-hidden="true" />
                  </span>
                </>
              );
              if (item.external) {
                return (
                  <a
                    key={item.title}
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="celoht-pillar-card group bg-navy-950 p-6 transition-colors hover:bg-navy-800"
                  >
                    {content}
                  </a>
                );
              }
              return (
                <LocalizedLink
                  key={item.title}
                  href={item.href}
                  className="celoht-pillar-card group bg-navy-950 p-6 transition-colors hover:bg-navy-800"
                >
                  {content}
                </LocalizedLink>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
