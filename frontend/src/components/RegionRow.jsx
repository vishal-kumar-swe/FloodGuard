import { RISK, TREND } from "../utils/risk";
import RiverGauge from "./RiverGauge";

export default function RegionRow({ region, selected, onSelect }) {
  const cfg = RISK[region.riskLevel];

  return (
    <button
      onClick={() => onSelect(region.id)}
      aria-pressed={selected}
      className={`block w-full border-l-4 ${cfg.border} bg-white px-4 py-4 text-left transition-colors hover:bg-white/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${
        selected ? "bg-white shadow-md ring-1 ring-ink/30" : ""
      }`}
    >
      <div className="flex items-baseline justify-between gap-3">
        <h3 className="text-lg font-semibold">{region.name}</h3>
        <span
          className={`rounded px-2 py-0.5 text-sm font-semibold ${cfg.soft} ${cfg.text}`}
        >
          {cfg.label}
        </span>
      </div>

      <p className="mt-1 text-sm text-ink/70 tabular-nums">
        {Math.round(region.probability * 100)}% flood probability ·{" "}
        {TREND[region.trend]}
      </p>

      <div className="mt-3">
        <RiverGauge
          level={region.factors.river_level_m}
          warning={region.warning_m}
          danger={region.danger_m}
          risk={region.riskLevel}
        />
      </div>
    </button>
  );
}
