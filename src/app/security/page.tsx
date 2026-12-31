import { withPageSocialMetadata } from "@/lib/seo";
import { LocalizedLink } from "@/components/LocalizedLink";
import type { Metadata } from "next";

import { TechnicalBreadcrumbs as Breadcrumbs } from "@/lib/translations-technical-pages";
import { TechnicalPageText } from "@/lib/translations-technical-pages";
import { TechnicalPageHero as PageHero } from "@/lib/translations-technical-pages";
import { TechnicalPageSection as Section } from "@/lib/translations-technical-pages";

export const metadata: Metadata = withPageSocialMetadata({
  title: "Security",
  description:
    "How to report a vulnerability, and the security practices behind CeloHT's repositories.",
  alternates: { canonical: "/security" },
});

export default function SecurityPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Security" }]} />
      <PageHero
        eyebrow="Security"
        title="Report privately, never in a public issue"
        lead="These are the website's main protections and the confidential way to report a problem."
      />

      <Section eyebrow="Reporting" title="Where to send a vulnerability report">
        <ul className="max-w-2xl space-y-2 text-sm text-ink-soft dark:text-parchment-100/70">
          <li>
            <TechnicalPageText text={"Email:"} />{" "}
            <a
              href="mailto:security@celoht.com"
              className="underline underline-offset-2"
            >
              <TechnicalPageText text={"security@celoht.com"} />
            </a>
          </li>
          <li>
            <TechnicalPageText
              text={
                "For a sensitive issue, use the private address above and never share personal data, a private key, or a recovery phrase."
              }
            />
          </li>
        </ul>
      </Section>

      <Section eyebrow="This website" title="Practices">
        <ul className="max-w-2xl space-y-2 text-sm text-ink-soft dark:text-parchment-100/70">
          <li>
            <TechnicalPageText
              text={
                "Security headers are configured for supported hosts; static hosting uses the public host policy in"
              }
            />{" "}
            <code>
              <TechnicalPageText text={"public/_headers"} />
            </code>
            .
          </li>
          <li>
            <TechnicalPageText
              text={"No secrets committed. Environment variables only."}
            />
          </li>
          <li>
            <TechnicalPageText
              text={
                "Dependency and repository security practices are documented in the public GitHub organization and repository policies."
              }
            />
          </li>
        </ul>
      </Section>

      <Section eyebrow="The dApp and contracts" title="Practices">
        <ul className="max-w-2xl space-y-2 text-sm text-ink-soft dark:text-parchment-100/70">
          <li>
            <TechnicalPageText
              text={
                "OpenZeppelin’s audited AccessControl, Pausable, and ReentrancyGuard base contracts"
              }
            />
          </li>
          <li>
            <TechnicalPageText
              text={
                "DonationManager’s platform fee is hard-capped at 5% directly in the contract code"
              }
            />
          </li>
          <li>
            <TechnicalPageText
              text={
                "Contract deployment and test claims are maintained in the dedicated smart-contract repository, not represented as website activity."
              }
            />
          </li>
        </ul>
      </Section>

      <Section eyebrow="User protection" title="Simple, verifiable rules">
        <p className="max-w-2xl text-sm leading-6 text-ink-soft dark:text-parchment-100/70">
          <TechnicalPageText
            text={
              "CeloHT never asks for a recovery phrase, private key, or password. The"
            }
          />{" "}
          <LocalizedLink
            href="/support"
            className="underline underline-offset-2"
          >
            <TechnicalPageText text={"Support"} />
          </LocalizedLink>{" "}
          <TechnicalPageText text={"and"} />
          <LocalizedLink
            href="/contact"
            className="underline underline-offset-2"
          >
            {" "}
            <TechnicalPageText text={"Contact"} />
          </LocalizedLink>{" "}
          <TechnicalPageText
            text={"show the right channels for each request."}
          />
        </p>
      </Section>
    </>
  );
}
