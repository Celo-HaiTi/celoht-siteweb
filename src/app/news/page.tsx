import { withPageSocialMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { CTASection } from "@/components/CTASection";
import { DISCORD_URL } from "@/lib/constants";
import { LocalizedText } from "@/components/LocalizedText";

export const metadata: Metadata = withPageSocialMetadata({
  title: "News",
  description: "Announcements and updates from CeloHT.",
  alternates: { canonical: "/news" },
});

type NewsPost = {
  date: string;
  title: string;
  body: string;
  href?: string;
};

const posts: NewsPost[] = [
  {
    date: "2026-12-28",
    title: "CeloHT 2026 Year-End Report",
    body: "A year-end report reviewing CeloHT's 2026 activity in education, community support, reforestation, and testnet development, with lessons and priorities for 2027.",
    href: "https://medium.com/@celoht3/celoht-2026-year-end-report-7dd1a3c8a4e3",
  },
  {
    date: "2026-12-24",
    title:
      "CeloHT Academy: Building More Accessible Web3 Education in Five Languages",
    body: "An invitation to educators, developers, students, and learners to test the Academy and share feedback on its lessons, translations, assessments, accessibility, and technical functionality.",
    href: "https://medium.com/@celoht3/celoht-academy-building-more-accessible-web3-education-in-five-languages-1c77012ed706",
  },
  {
    date: "2026-07",
    title: "Official website relaunched",
    body: "CeloHT's public website has been rebuilt from the ground up, with a prominent Launch dApp entry point, full documentation portal, and a dedicated blog.",
  },
  {
    date: "2026-07",
    title: "CeloHT dApp repository published",
    body: "Five open-source smart contracts are now public, covering agent registration, certificates, donations, reforestation impact, and governance voting. The contracts have a full test suite.",
  },
  {
    date: "2026-07",
    title: "Flagship repository published",
    body: "Our public governance and documentation space now brings together the roadmap, security, and participation paths.",
  },
  {
    date: "2026-03",
    title: "Featured in Celo Forum \u2018Founders\u2019",
    body: "CeloHT was featured in a Celo Forum \u2018Founders\u2019 post, a marker of recognition within the broader Celo ecosystem.",
  },
];

export default function NewsPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "News" }]} />
      <PageHero
        eyebrow="News"
        title="Updates as they actually happen"
        lead="We post here when something real ships, not according to a content calendar. For deeper reading, see our Blog."
      />

      <Section>
        <ol className="max-w-2xl space-y-8 border-l border-navy-700/15 pl-6 dark:border-parchment-100/15">
          {posts.map((post) => (
            <li key={post.title} className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-[29px] top-1.5 h-3 w-3 rounded-full bg-gold-500"
              />
              <time className="font-mono text-xs uppercase tracking-wide text-ink-soft dark:text-parchment-100/50">
                {post.date}
              </time>
              <h2 className="mt-1 font-display text-2xl font-semibold">
                {post.href ? (
                  <a
                    href={post.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-gold-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-500 dark:hover:text-gold-300"
                  >
                    <LocalizedText>{post.title}</LocalizedText>
                  </a>
                ) : (
                  <LocalizedText>{post.title}</LocalizedText>
                )}
              </h2>
              <p className="mt-2 text-sm text-ink-soft dark:text-parchment-100/70">
                <LocalizedText>{post.body}</LocalizedText>
              </p>
            </li>
          ))}
        </ol>
      </Section>

      <CTASection
        title="Don't want to miss an update?"
        description="Join the CeloHT Discord community or follow Medium, and check the News and Blog pages regularly for public updates."
        primary={{ label: "Join Discord", href: DISCORD_URL }}
        secondary={{ label: "Read the blog", href: "/blog" }}
        external
      />
    </>
  );
}
