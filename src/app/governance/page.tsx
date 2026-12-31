import { withPageSocialMetadata } from "@/lib/seo";
import { LocalizedLink } from "@/components/LocalizedLink";
import type { Metadata } from "next";

import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { CTASection } from "@/components/CTASection";
import { GITHUB_GOVERNANCE_URL } from "@/lib/constants";
import { LocalizedText } from "@/components/LocalizedText";
import { CorePageLocalizationBoundary } from "@/lib/translations-core-pages";

export const metadata: Metadata = withPageSocialMetadata({
  title: "Governance",
  description:
    "How CeloHT is governed today, and how that model is designed to evolve toward more decentralized community governance.",
  alternates: { canonical: "/governance" },
});

export default function GovernancePage() {
  return (
    <CorePageLocalizationBoundary>
      <>
        <Breadcrumbs items={[{ label: "Governance" }]} />
        <PageHero
          eyebrow="Governance"
          title="Clear accountability today, a path to decentralization"
          lead="CeloHT is meant to be governed by its community, not run top-down. This model keeps decisions transparent, accountable, and aligned with our three founding pillars."
        />

        <Section eyebrow="Structure" title="Core governance model">
          <div className="grid gap-6 sm:grid-cols-3">
            <div className="rounded-2xl border border-navy-700/15 p-6 dark:border-parchment-100/10">
              <h3 className="font-semibold">
                <LocalizedText>Founder</LocalizedText>
              </h3>
              <p className="mt-2 text-sm text-ink-soft dark:text-parchment-100/70">
                <LocalizedText>
                  Johnny Dubic is CeloHT&apos;s Founder. Founder status is
                  historical and institutional recognition. It does not create
                  automatic voting rights, governance-council membership,
                  treasury authority, veto power, or unilateral decision-making
                  authority.
                </LocalizedText>
              </p>
            </div>
            <div className="rounded-2xl border border-navy-700/15 p-6 dark:border-parchment-100/10">
              <h3 className="font-semibold">
                <LocalizedText>Proposal authors</LocalizedText>
              </h3>
              <p className="mt-2 text-sm text-ink-soft dark:text-parchment-100/70">
                <LocalizedText>
                  Individuals may propose ideas or initiate proposals in a
                  public, reviewable process. A proposal remains a proposal
                  until the documented collective process reaches a decision.
                </LocalizedText>
              </p>
            </div>
            <div className="rounded-2xl border border-navy-700/15 p-6 dark:border-parchment-100/10">
              <h3 className="font-semibold">
                <LocalizedText>Community participants</LocalizedText>
              </h3>
              <p className="mt-2 text-sm text-ink-soft dark:text-parchment-100/70">
                <LocalizedText>
                  Community members, contributors, maintainers, and
                  working-group participants review proposals, deliberate
                  publicly, and help shape the final governance outcome.
                </LocalizedText>
              </p>
            </div>
          </div>
        </Section>

        <Section
          eyebrow="Governance Council"
          title="Highest ongoing collective decision-making body"
        >
          <p className="max-w-3xl text-ink-soft dark:text-parchment-100/75">
            <LocalizedText>
              The Governance Council is the highest ongoing collective
              decision-making body in the current public governance model.
              Authority is exercised through documented process, review, and
              accountability, not unilateral founder control.
            </LocalizedText>
          </p>
        </Section>

        <Section
          eyebrow="Decision-making"
          title="Proposal, review, and collective decision"
        >
          <div className="max-w-3xl space-y-3 text-ink-soft dark:text-parchment-100/75">
            <p>
              <strong className="text-ink dark:text-parchment-100">
                <LocalizedText>Idea</LocalizedText>
              </strong>
              : <LocalizedText>A possible direction or change.</LocalizedText>
            </p>
            <p>
              <strong className="text-ink dark:text-parchment-100">
                <LocalizedText>Proposal</LocalizedText>
              </strong>
              :{" "}
              <LocalizedText>
                A public, reviewable submission that is not yet an official
                decision.
              </LocalizedText>
            </p>
            <p>
              <strong className="text-ink dark:text-parchment-100">
                <LocalizedText>Deliberation</LocalizedText>
              </strong>
              :{" "}
              <LocalizedText>
                Public discussion, review, and refinement under the documented
                governance process.
              </LocalizedText>
            </p>
            <p>
              <strong className="text-ink dark:text-parchment-100">
                <LocalizedText>Decision</LocalizedText>
              </strong>
              :{" "}
              <LocalizedText>
                A documented outcome reached through the collective governance
                process; no single person may declare it unilaterally.
              </LocalizedText>
            </p>
          </div>
        </Section>

        <Section
          eyebrow="No governance token"
          title="Role-based, not token-weighted"
        >
          <p className="max-w-3xl text-ink-soft dark:text-parchment-100/75">
            <LocalizedText>
              CeloHT does not have a native governance token and does not use
              token-weighted voting. Governance is community-driven and based on
              the published proposal and review process rather than ownership or
              token holdings. See our
            </LocalizedText>{" "}
            <LocalizedLink
              href="/no-token-policy"
              className="underline underline-offset-2"
            >
              <LocalizedText>no-token policy</LocalizedText>
            </LocalizedLink>{" "}
            <LocalizedText>for the public statement.</LocalizedText>
          </p>
        </Section>

        <Section
          eyebrow="Public implementation"
          title="The governance model is documented in public"
        >
          <p className="max-w-3xl text-ink-soft dark:text-parchment-100/75">
            <LocalizedText>
              CeloHT governance is based on transparent proposal review,
              documented deliberation, and collective decision-making. This page
              describes the public model; the repository itself should be read
              for the current status of any implementation details or process
              updates.
            </LocalizedText>
          </p>
          <a
            href={GITHUB_GOVERNANCE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex font-semibold text-ink underline-offset-4 hover:text-gold-800 hover:underline dark:text-parchment-50 dark:hover:text-gold-300"
          >
            <LocalizedText>Review the governance repository</LocalizedText>{" "}
            <span aria-hidden="true">↗</span>
          </a>
        </Section>

        <CTASection
          title="Read the full policy"
          description="The Governance page presents the current public framework, its responsibilities, and how it can evolve."
          primary={{ label: "View transparency", href: "/transparency" }}
          secondary={{ label: "See the roadmap", href: "/roadmap" }}
        />
      </>
    </CorePageLocalizationBoundary>
  );
}
