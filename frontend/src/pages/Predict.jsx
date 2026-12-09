import { useState } from "react";
import PageContainer from "../components/PageContainer";
import { regions } from "../services/mockData";
import { RISK } from "../utils/risk";

export default function Predict() {
  const [selectedId, setSelectedId] = useState("");
  const [result, setResult] = useState(null);

  function handleSubmit(e) {
    e.preventDefault();

    const selectedRegion = regions.find(
      (region) => region.id === Number(selectedId),
    );

    if (!selectedRegion) return;

    setResult(selectedRegion);
  }

  function handleRegionChange(id) {
    setSelectedId(String(id));
    setResult(null);
  }

  const risk = result ? RISK[result.riskLevel] : null;

  return (
    <PageContainer>
      {/* Page heading */}
      <div className="mb-8">
        <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-high">
          Risk assessment
        </p>

        <h1 className="text-3xl font-bold text-ink">Check flood risk</h1>

        <p className="mt-2 text-ink/70">
          Select a monitored region to view its estimated flood probability and
          contributing factors.
        </p>
      </div>

      {/* Location selection */}
      <section className="grid gap-5 lg:grid-cols-5">
        <div className="rounded-lg border border-ink/10 bg-white p-5 sm:p-6 lg:col-span-3">
          <h2 className="text-lg font-bold text-ink">Select a location</h2>

          <p className="mt-1 text-sm text-ink/60">
            Choose one of the currently monitored regions.
          </p>

          <form
            onSubmit={handleSubmit}
            className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-end"
          >
            <div className="flex-1">
              <label
                htmlFor="region"
                className="mb-2 block text-sm font-semibold text-ink"
              >
                Region
              </label>

              <select
                id="region"
                value={selectedId}
                onChange={(e) => handleRegionChange(e.target.value)}
                className="w-full rounded-md border border-ink/20 bg-white px-3 py-3 text-ink outline-none transition focus:border-ink focus:ring-2 focus:ring-ink/10"
                required
              >
                <option value="">Choose a monitored region</option>

                {regions.map((region) => (
                  <option key={region.id} value={region.id}>
                    {region.name}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="submit"
              className="rounded-md bg-ink px-6 py-3 font-semibold text-white transition hover:bg-ink/90"
            >
              Check flood risk
            </button>
          </form>
        </div>

        {/* Available regions */}
        <div className="rounded-lg border border-ink/10 bg-white p-5 sm:p-6 lg:col-span-2">
          <h2 className="text-lg font-bold text-ink">Monitored regions</h2>

          <p className="mt-1 text-sm text-ink/60">
            Select a region for a quick assessment.
          </p>

          <div className="mt-4 flex flex-wrap gap-2">
            {regions.map((region) => (
              <button
                key={region.id}
                type="button"
                onClick={() => handleRegionChange(region.id)}
                className={`rounded-md border px-3 py-2 text-sm transition ${
                  selectedId === String(region.id)
                    ? "border-ink bg-ink text-white"
                    : "border-ink/15 bg-white text-ink hover:bg-paper"
                }`}
              >
                {region.name}
              </button>
            ))}
          </div>

          <p className="mt-4 text-xs text-ink/50">
            {regions.length} regions currently available in demo data.
          </p>
        </div>
      </section>

      {/* Prediction result */}
      {result && (
        <section className="mt-7 overflow-hidden rounded-lg border border-ink/10 bg-white">
          {/* Result heading */}
          <div className={`border-l-4 ${risk.border} ${risk.soft} p-5 sm:p-6`}>
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="text-sm font-medium text-ink/60">
                  Estimated flood risk
                </p>

                <h2 className="mt-1 text-2xl font-bold text-ink">
                  {result.name}
                </h2>
              </div>

              <span
                className={`rounded-md px-3 py-1.5 text-sm font-semibold ${risk.soft} ${risk.text}`}
              >
                {risk.label} risk
              </span>
            </div>

            <div className="mt-5">
              <p className="text-4xl font-bold text-ink">
                {Math.round(result.probability * 100)}%
              </p>

              <p className="mt-1 text-sm text-ink/60">
                Estimated flood probability
              </p>
            </div>

            <p className="mt-4 max-w-3xl text-sm leading-6 text-ink/80">
              {risk.summary}
            </p>
          </div>

          <div className="grid gap-7 p-5 sm:p-6 lg:grid-cols-5">
            {/* Contributing factors */}
            <div className="lg:col-span-3">
              <h3 className="text-lg font-bold text-ink">
                Contributing factors
              </h3>

              <p className="mt-1 text-sm text-ink/60">
                Environmental measurements associated with this region.
              </p>

              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                {[
                  {
                    label: "Rainfall",
                    value: result.factors.rainfall_mm,
                    unit: "mm",
                    icon: "Rainfall",
                  },
                  {
                    label: "River level",
                    value: result.factors.river_level_m,
                    unit: "m",
                    icon: "Water level",
                  },
                  {
                    label: "Elevation",
                    value: result.factors.elevation_m,
                    unit: "m",
                    icon: "Elevation",
                  },
                ].map((factor) => (
                  <div
                    key={factor.label}
                    className="rounded-lg border border-ink/10 bg-paper/50 p-4"
                  >
                    <p className="text-xs font-medium text-ink/60">
                      {factor.label}
                    </p>

                    <p className="mt-2 text-2xl font-bold text-ink">
                      {factor.value}
                      <span className="ml-1 text-sm font-medium text-ink/60">
                        {factor.unit}
                      </span>
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Recommended actions */}
            <div className="lg:col-span-2">
              <h3 className="text-lg font-bold text-ink">
                Recommended actions
              </h3>

              <ul className="mt-4 space-y-3">
                {risk.actions.map((action, index) => (
                  <li
                    key={action}
                    className="flex gap-3 text-sm leading-6 text-ink/80"
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-paper text-xs font-semibold text-ink">
                      {index + 1}
                    </span>

                    {action}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="border-t border-ink/10 px-5 py-4 sm:px-6">
            <p className="text-xs leading-5 text-ink/60">
              Demo data only. These estimates are illustrative, not live
              predictions. Always follow official warnings from local
              authorities.
            </p>
          </div>
        </section>
      )}
    </PageContainer>
  );
}
