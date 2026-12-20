import { LocalizedText } from "@/components/LocalizedText";

type Stat = { value: string; label: string };

export function StatGrid({ stats }: { stats: Stat[] }) {
  return (
    <dl className="grid grid-cols-2 gap-6 sm:grid-cols-4">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="celoht-surface celoht-metric-card rounded-2xl border border-parchment-100/15 p-5 sm:p-6"
        >
          <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-parchment-100/55">
            <LocalizedText>{stat.label}</LocalizedText>
          </dt>
          <dd className="mt-3 font-display text-4xl font-bold tracking-tight text-gold-300 sm:text-5xl">
            <LocalizedText>{stat.value}</LocalizedText>
          </dd>
        </div>
      ))}
    </dl>
  );
}
