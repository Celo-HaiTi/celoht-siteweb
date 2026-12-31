import { withPageSocialMetadata } from "@/lib/seo";
import { LocalizedLink } from "@/components/LocalizedLink";
import type { Metadata } from "next";

import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { LocalizedText } from "@/components/LocalizedText";
import { CorePageLocalizationBoundary } from "@/lib/translations-core-pages";

export const metadata: Metadata = withPageSocialMetadata({
  title: "Privacy Policy",
  description:
    "What CeloHT collects, why, and the principles that govern how we handle it.",
  alternates: { canonical: "/privacy" },
});

export default function PrivacyPage() {
  return (
    <CorePageLocalizationBoundary>
      <>
        <Breadcrumbs items={[{ label: "Privacy Policy" }]} />
        <PageHero
          eyebrow="Privacy"
          title="Privacy Policy"
          lead="Last reviewed alongside our documentation repository."
        />

        <Section title="What this website collects">
          <p className="max-w-3xl text-ink-soft dark:text-parchment-100/75">
            <LocalizedText>
              This website does not use tracking cookies or third-party
              analytics. See our
            </LocalizedText>{" "}
            <LocalizedLink
              href="/cookies"
              className="underline underline-offset-2"
            >
              <LocalizedText>Cookie Policy</LocalizedText>
            </LocalizedLink>{" "}
            <LocalizedText>
              except for a local theme preference. Information shared with
              external services is subject to their own privacy policies.
            </LocalizedText>
          </p>
        </Section>

        <Section title="What the dApp collects">
          <p className="max-w-3xl text-ink-soft dark:text-parchment-100/75">
            <LocalizedText>
              The CeloHT dApp interacts with public blockchain data by nature.
              Any on-chain action (registering as an agent, donating, voting) is
              inherently public. See the dApp&rsquo;s own Privacy Policy, linked
              from the dApp itself, for full detail.
            </LocalizedText>
          </p>
        </Section>

        <Section title="Principles we follow">
          <ul className="max-w-2xl space-y-2 text-sm text-ink-soft dark:text-parchment-100/70">
            <li>
              <strong className="text-ink dark:text-parchment-100">
                <LocalizedText>Minimization</LocalizedText>
              </strong>
              :{" "}
              <LocalizedText>
                We only collect what&rsquo;s genuinely necessary.
              </LocalizedText>
            </li>
            <li>
              <strong className="text-ink dark:text-parchment-100">
                <LocalizedText>Transparency</LocalizedText>
              </strong>
              :{" "}
              <LocalizedText>
                Users are told what&rsquo;s collected and why.
              </LocalizedText>
            </li>
            <li>
              <strong className="text-ink dark:text-parchment-100">
                <LocalizedText>No data sales</LocalizedText>
              </strong>
              :{" "}
              <LocalizedText>
                CeloHT does not sell personal information to third parties.
              </LocalizedText>
            </li>
          </ul>
        </Section>

        <Section title="Contact">
          <p className="text-sm text-ink-soft dark:text-parchment-100/70">
            <LocalizedText>Privacy questions:</LocalizedText>{" "}
            <a
              href="mailto:privacy@celoht.com"
              className="underline underline-offset-2"
            >
              <LocalizedText>privacy@celoht.com</LocalizedText>
            </a>
          </p>
        </Section>
      </>
    </CorePageLocalizationBoundary>
  );
}
