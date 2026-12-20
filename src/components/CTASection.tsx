import { LocalizedLink } from "@/components/LocalizedLink";
import { LocalizedText } from "@/components/LocalizedText";

type Props = {
  title: string;
  description: string;
  primary: { label: string; href: string };
  secondary?: { label: string; href: string };
  external?: boolean;
};

export function CTASection({
  title,
  description,
  primary,
  secondary,
  external,
}: Props) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
      <div className="relative isolate overflow-hidden rounded-[2rem] border border-gold-300/25 bg-[radial-gradient(circle_at_85%_15%,rgba(111,196,155,0.16),transparent_28%),linear-gradient(145deg,#102d46,#091a2d)] px-6 py-16 text-center text-parchment-50 shadow-[0_30px_90px_rgba(1,8,18,0.38)] sm:px-16 sm:py-20">
        <div
          className="celoht-grid pointer-events-none absolute inset-0 opacity-40"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -right-16 -top-32 h-72 w-72 rounded-full bg-gold-500/10 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative">
          <h2 className="mx-auto max-w-4xl font-display text-4xl font-semibold leading-[1.02] tracking-[-0.045em] text-balance sm:text-5xl lg:text-6xl">
            <LocalizedText>{title}</LocalizedText>
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-parchment-100/75">
            <LocalizedText>{description}</LocalizedText>
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            {external ? (
              <a
                href={primary.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-12 items-center rounded-full bg-gold-500 px-7 py-3 text-sm font-bold text-navy-950 shadow-[0_12px_30px_rgba(248,211,79,0.18)] transition-all hover:-translate-y-0.5 hover:bg-gold-300"
              >
                <LocalizedText>{primary.label}</LocalizedText>
              </a>
            ) : (
              <LocalizedLink
                href={primary.href}
                className="inline-flex min-h-12 items-center rounded-full bg-gold-500 px-7 py-3 text-sm font-bold text-navy-950 shadow-[0_12px_30px_rgba(248,211,79,0.18)] transition-all hover:-translate-y-0.5 hover:bg-gold-300"
              >
                <LocalizedText>{primary.label}</LocalizedText>
              </LocalizedLink>
            )}
            {secondary && (
              <LocalizedLink
                href={secondary.href}
                className="inline-flex min-h-12 items-center rounded-full border border-parchment-100/25 bg-white/[0.04] px-7 py-3 text-sm font-semibold text-parchment-50 transition-all hover:-translate-y-0.5 hover:border-gold-300 hover:bg-gold-500/10 hover:text-gold-300"
              >
                <LocalizedText>{secondary.label}</LocalizedText>
              </LocalizedLink>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
