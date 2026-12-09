import { RISK } from "../utils/risk";

export default function RiverGauge({ level, warning, danger, risk }) {
  const max = danger * 1.3;
  const pct = (v) => Math.min(100, (v / max) * 100);

  return (
    <div>
      <div
        role="img"
        aria-label={`River level ${level} metres. Warning level ${warning} metres. Danger level ${danger} metres.`}
        className="relative h-2.5 rounded-sm bg-ink/10"
      >
        <div
          className={`absolute inset-y-0 left-0 rounded-sm ${RISK[risk].band} transition-all duration-500`}
          style={{ width: `${pct(level)}%` }}
        />
        <span
          className="absolute -inset-y-1 w-px bg-ink/50"
          style={{ left: `${pct(warning)}%` }}
        />
        <span
          className="absolute -inset-y-1 w-0.5 bg-ink"
          style={{ left: `${pct(danger)}%` }}
        />
      </div>
      <div className="mt-1.5 flex flex-wrap justify-between gap-x-3 text-xs text-ink/70 tabular-nums">
        <span>{level} m</span>
        <span>
          Warning {warning} m · Danger {danger} m
        </span>
      </div>
    </div>
  );
}
