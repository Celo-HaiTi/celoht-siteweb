import { withPageSocialMetadata } from "@/lib/seo";
import { LocalizedLink } from "@/components/LocalizedLink";
import type { Metadata } from "next";

import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { LocalizedText } from "@/components/LocalizedText";
import { CorePageLocalizationBoundary } from "@/lib/translations-core-pages";

export const metadata: Metadata = withPageSocialMetadata({
  title: "Support",
  description:
    "How to get help with CeloHT, including general questions, bug reports, and security issues.",
  alternates: { canonical: "/support" },
});

const channels = [
  { purpose: "General questions", contact: "hello@celoht.com" },
  { purpose: "Partnerships and investors", contact: "partnerships@celoht.com" },
  { purpose: "Media and press", contact: "press@celoht.com" },
  { purpose: "Security reports (private)", contact: "security@celoht.com" },
];

export default function SupportPage() {
  return (
    <CorePageLocalizationBoundary>
      <>
        <Breadcrumbs items={[{ label: "Support" }]} />
        <PageHero
          eyebrow="Support"
          title="Get help"
          lead="The best place to go depends on what you need. Here's the fastest path for each."
        />

        <Section
          eyebrow="Requests and incidents"
          title="A clear path for every need"
        >
          <ul className="max-w-2xl space-y-2 text-sm text-ink-soft dark:text-parchment-100/70">
            <li>
              <LocalizedText>Website problem: describe it to</LocalizedText>{" "}
              <a
                href="mailto:hello@celoht.com"
                className="underline underline-offset-2"
              >
                <LocalizedText>hello@celoht.com</LocalizedText>
              </a>
              .
            </li>
            <li>
              <LocalizedText>
                DApp problem: include the relevant screen, browser, and steps
                you followed at the same address.
              </LocalizedText>
            </li>
            <li>
              <LocalizedText>
                Documentation or governance question: consult the
              </LocalizedText>{" "}
              <LocalizedLink
                href="/faq"
                className="underline underline-offset-2"
              >
                <LocalizedText>FAQ</LocalizedText>
              </LocalizedLink>{" "}
              <LocalizedText>or email hello@celoht.com.</LocalizedText>
            </li>
          </ul>
        </Section>

        <Section eyebrow="Direct contact" title="Email channels">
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

        <Section eyebrow="Response time" title="">
          <p className="max-w-2xl text-sm text-ink-soft dark:text-parchment-100/70">
            <LocalizedText>
              We aim for 3–5 business days on general questions and 48 hours on
              security reports. See
            </LocalizedText>{" "}
            <LocalizedLink
              href="/security"
              className="underline underline-offset-2"
            >
              <LocalizedText>Security</LocalizedText>
            </LocalizedLink>{" "}
            <LocalizedText>
              for the full vulnerability disclosure policy.
            </LocalizedText>
          </p>
        </Section>
      </>
    </CorePageLocalizationBoundary>
  );
}
