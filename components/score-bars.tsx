import type { ScoreBreakdown } from "@/lib/types";

const labels: Array<[keyof ScoreBreakdown, string]> = [
  ["projectEvidence", "Project Evidence"],
  ["technicalSkills", "Technical Skills"],
  ["roleRelevance", "Role Relevance"],
  ["shippingSignals", "Shipping Signals"],
  ["bonusSignals", "Bonus Signals"]
];

export function ScoreBars({ breakdown }: { breakdown: ScoreBreakdown }) {
  return (
    <div className="space-y-2">
      {labels.map(([key, label]) => (
        <div className="grid grid-cols-[128px_1fr_34px] items-center gap-2 text-xs" key={key}>
          <span className="font-medium text-ink-600">{label}</span>
          <span className="h-2 overflow-hidden rounded-full bg-ink-100">
            <span className="block h-full rounded-full bg-sun-400" style={{ width: `${breakdown[key]}%` }} />
          </span>
          <span className="text-right font-semibold text-ink-900">{breakdown[key]}</span>
        </div>
      ))}
    </div>
  );
}
