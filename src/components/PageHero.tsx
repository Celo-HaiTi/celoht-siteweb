import { LocalizedText } from "@/components/LocalizedText";

type Props = {
  eyebrow: string;
  title: string;
  lead: string;
  tone?: "navy" | "forest" | "gold";
  simple?: boolean;
};

const toneClasses: Record<NonNullable<Props["tone"]>, string> = {
  navy: "text-gold-500",
  forest: "text-forest-400",
  gold: "text-gold-300",
};

export function PageHero({
  eyebrow,
  title,
  lead,
  tone = "navy",
  simple = false,
}: Props) {
  return (
    <div
      className={`relative isolate overflow-hidden text-parchment-50 ${
        simple
          ? "bg-navy-950"
          : "border-b border-parchment-100/10 bg-[linear-gradient(135deg,#071525_0%,#0b1d31_58%,#071525_100%)]"
      }`}
    >
      {!simple && (
        <>
          <div
            className="celoht-grid pointer-events-none absolute inset-0 opacity-60"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -right-32 -top-40 h-[28rem] w-[28rem] rounded-full bg-gold-500/10 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-48 left-1/3 h-[24rem] w-[24rem] rounded-full bg-forest-500/10 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold-500/60 to-transparent"
            aria-hidden="true"
          />
        </>
      )}
      <div className="relative mx-auto max-w-7xl px-4 pb-20 pt-16 sm:px-6 sm:pb-24 sm:pt-20 lg:pb-28 lg:pt-24">
        <p
          className={`font-mono text-[0.68rem] font-semibold uppercase tracking-[0.18em] ${toneClasses[tone]} ${
            simple
              ? ""
              : "inline-flex items-center gap-2 rounded-full border border-parchment-100/10 bg-white/[0.04] px-3.5 py-2"
          }`}
        >
          {!simple && (
            <span
              className="h-1.5 w-1.5 rounded-full bg-current shadow-[0_0_12px_currentColor]"
              aria-hidden="true"
            />
          )}
          <LocalizedText>{eyebrow}</LocalizedText>
        </p>
        <h1 className="mt-7 max-w-5xl font-display text-5xl font-bold leading-[0.96] tracking-[-0.05em] text-balance sm:text-6xl lg:text-7xl">
          <LocalizedText>{title}</LocalizedText>
        </h1>
        <p className="mt-8 max-w-3xl text-lg leading-8 text-parchment-100/75 sm:text-xl sm:leading-9">
          <LocalizedText>{lead}</LocalizedText>
        </p>
      </div>
    </div>
  );
}
