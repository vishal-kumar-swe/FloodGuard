import { RISK, LEVELS } from "../utils/risk";

export default function SituationBanner({
  regions,
  updatedAt,
  refreshing,
  onRefresh,
}) {
  const level =
    LEVELS.find((l) => regions.some((r) => r.riskLevel === l)) ?? "low";
  const cfg = RISK[level];
  const affected = regions.filter((r) => r.riskLevel === level);
  const where =
    affected.length === 1 ? affected[0].name : `${affected.length} regions`;
  const urgent = level === "severe" || level === "high";

  return (
    <section
      role="status"
      aria-live="polite"
      className={`${cfg.soft} border-b-4 ${cfg.border} transition-colors duration-700`}
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="flex items-center gap-2 text-sm font-semibold">
            <span
              className={`h-3 w-3 rounded-full ${cfg.band} ${urgent ? "motion-safe:animate-pulse" : ""}`}
              aria-hidden="true"
            />
            Current status: {cfg.label}
          </p>
          <h1 className="mt-2 max-w-2xl text-3xl font-bold leading-tight md:text-4xl">
            {cfg.headline(where)}
          </h1>
          <p className="mt-2 max-w-xl text-base text-ink/80">{cfg.summary}</p>
        </div>

        <div className="text-sm text-ink/80 md:text-right">
          <p className="tabular-nums">
            {updatedAt
              ? `Updated ${updatedAt.toLocaleTimeString()}`
              : "Loading…"}
          </p>
          <button
            onClick={onRefresh}
            disabled={refreshing}
            className="mt-2 rounded border border-ink/40 bg-white px-3 py-1.5 font-medium text-ink hover:bg-ink/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink disabled:opacity-60"
          >
            {refreshing ? "Refreshing…" : "Refresh now"}
          </button>
        </div>
      </div>
    </section>
  );
}
