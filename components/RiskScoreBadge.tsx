type RiskLevel = "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";

const LEVEL_CONFIG: Record<
  RiskLevel,
  { label: string; bg: string; border: string; text: string }
> = {
  LOW: {
    label: "Low risk",
    bg: "bg-risklow/15",
    border: "border-risklow/60",
    text: "text-risklow"
  },
  MEDIUM: {
    label: "Medium risk",
    bg: "bg-riskmedium/15",
    border: "border-riskmedium/60",
    text: "text-riskmedium"
  },
  HIGH: {
    label: "High risk",
    bg: "bg-riskhigh/15",
    border: "border-riskhigh/60",
    text: "text-riskhigh"
  },
  CRITICAL: {
    label: "Critical risk",
    bg: "bg-riskcritical/15",
    border: "border-riskcritical/60",
    text: "text-riskcritical"
  }
};

interface RiskScoreBadgeProps {
  score: number;
  level: RiskLevel;
}

export default function RiskScoreBadge({ score, level }: RiskScoreBadgeProps) {
  const levelKey: RiskLevel = level || "LOW";
  const config = LEVEL_CONFIG[levelKey] ?? LEVEL_CONFIG.LOW;

  return (
    <div
      className={`inline-flex items-center gap-3 rounded-lg border px-3 py-2 text-sm ${config.bg} ${config.border}`}
    >
      <div className="flex flex-col leading-tight">
        <span className={`text-xs font-semibold uppercase tracking-wide ${config.text}`}>
          {config.label}
        </span>
        <span className="text-[11px] text-slate-300">
          Heuristic score based on employee like control signals.
        </span>
      </div>
      <span className={`text-xl font-semibold tabular-nums ${config.text}`}>
        {Number.isFinite(score) ? Math.round(score) : 0}
        <span className="ml-0.5 text-[11px] text-slate-400">/100</span>
      </span>
    </div>
  );
}
