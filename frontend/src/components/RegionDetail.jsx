import { RISK } from "../utils/risk";

export default function RegionDetail({ region }) {
  const cfg = RISK[region.riskLevel];
  const f = region.factors;

  return (
    <div className="bg-white">
      <div className={`${cfg.soft} border-l-4 ${cfg.border} px-5 py-4`}>
        <h2 className="text-xl font-bold">{region.name}</h2>
        <p className="text-ink/80 tabular-nums">
          {cfg.label} risk · {Math.round(region.probability * 100)}% probability
        </p>
      </div>

      <div className="space-y-5 px-5 py-5">
        <section>
          <h3 className="font-semibold">What to do now</h3>
          <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm">
            {cfg.actions.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
        </section>

        <section>
          <h3 className="font-semibold">What the prediction is based on</h3>
          <dl className="mt-2 divide-y divide-ink/10 text-sm tabular-nums">
            <div className="flex justify-between py-1.5">
              <dt>Rainfall (24 h)</dt>
              <dd>{f.rainfall_mm} mm</dd>
            </div>
            <div className="flex justify-between py-1.5">
              <dt>River level</dt>
              <dd>{f.river_level_m} m</dd>
            </div>
            <div className="flex justify-between py-1.5">
              <dt>Elevation</dt>
              <dd>{f.elevation_m} m</dd>
            </div>
          </dl>
        </section>

        <p className="text-xs text-ink/60">
          Predictions are estimates. Official warnings from local authorities
          take priority.
        </p>
      </div>
    </div>
  );
}
