import { withPageSocialMetadata } from "@/lib/seo";
import { LocalizedLink } from "@/components/LocalizedLink";
import type { Metadata } from "next";

import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { LocalizedText } from "@/components/LocalizedText";
import { CorePageLocalizationBoundary } from "@/lib/translations-core-pages";

export const metadata: Metadata = withPageSocialMetadata({
  title: "Contact",
  description:
    "Official CeloHT contact channels for general questions, partnerships, press, security, and conduct.",
  alternates: { canonical: "/contact" },
});

const channels = [
  { purpose: "General questions", contact: "hello@celoht.com" },
  { purpose: "Partnerships and investors", contact: "partnerships@celoht.com" },
  { purpose: "Media and press", contact: "press@celoht.com" },
  { purpose: "Security reports (private)", contact: "security@celoht.com" },
  { purpose: "Community conduct", contact: "conduct@celoht.com" },
];

const social = [
  { label: "GitHub", href: "https://github.com/Celo-HaiTi" },
  { label: "Instagram", href: "https://www.instagram.com/celohtofficial/" },
  { label: "TikTok", href: "https://www.tiktok.com/@celohtofficial" },
  { label: "Medium", href: "https://medium.com/@celoht3/" },
];

export default function ContactPage() {
  return (
    <CorePageLocalizationBoundary>
      <>
        <Breadcrumbs items={[{ label: "Contact" }]} />
        <PageHero
          eyebrow="Contact"
          title="Real channels, clearly labeled"
          lead="CeloHT will never ask for your seed phrase, private key, or Valora password, under any circumstance. If someone contacts you claiming to represent CeloHT and asks for that information, it's a phishing attempt."
        />

        <Section eyebrow="Official channels" title="Reach the right team">
          <div className="overflow-hidden rounded-2xl border border-navy-700/15 dark:border-parchment-100/10">
            <table className="w-full text-left text-sm">
              <thead className="bg-navy-700/5 dark:bg-parchment-100/5">
                <tr>
                  <th scope="col" className="px-5 py-3 font-medium">
                    <LocalizedText>Purpose</LocalizedText>
                  </th>
                  <th scope="col" className="px-5 py-3 font-medium">
                    <LocalizedText>Contact</LocalizedText>
                  </th>
                </tr>
              </thead>
              <tbody>
                {channels.map((channel) => (
                  <tr
                    key={channel.purpose}
                    className="border-t border-navy-700/10 dark:border-parchment-100/10"
                  >
                    <td className="px-5 py-3 text-ink-soft dark:text-parchment-100/70">
                      <LocalizedText>{channel.purpose}</LocalizedText>
                    </td>
                    <td className="px-5 py-3">
                      <a
                        href={`mailto:${channel.contact}`}
                        className="underline underline-offset-2"
                      >
                        <LocalizedText>{channel.contact}</LocalizedText>
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>

        <Section eyebrow="Connect" title="Connect With CeloHT">
          <ul className="flex flex-wrap gap-3">
            {social.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit CeloHT on ${item.label}`}
                  className="inline-flex items-center rounded-full border border-navy-700/20 px-4 py-2 text-sm hover:bg-navy-700/10 dark:border-parchment-100/20 dark:hover:bg-parchment-100/10"
                >
                  <LocalizedText>{item.label}</LocalizedText>
                </a>
              </li>
            ))}
          </ul>
        </Section>

        <Section eyebrow="Need more information?" title="">
          <p className="max-w-2xl text-sm text-ink-soft dark:text-parchment-100/70">
            <LocalizedText>Check the</LocalizedText>{" "}
            <LocalizedLink href="/faq" className="underline underline-offset-2">
              <LocalizedText>FAQ</LocalizedText>
            </LocalizedLink>{" "}
            <LocalizedText>or</LocalizedText>{" "}
            <LocalizedLink
              href="/support"
              className="underline underline-offset-2"
            >
              <LocalizedText>Support</LocalizedText>
            </LocalizedLink>{" "}
            <LocalizedText>
              before writing to us. These pages collect the available answers
              and paths.
            </LocalizedText>
          </p>
        </Section>
      </>
    </CorePageLocalizationBoundary>
  );
}
