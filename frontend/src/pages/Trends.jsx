import { useState } from "react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

import PageContainer from "../components/PageContainer";
import { regions, trendData } from "../services/mockData";

export default function Trends() {
  const [selectedId, setSelectedId] = useState("1");

  const selectedRegion = regions.find(
    (region) => region.id === Number(selectedId),
  );

  const data = trendData[selectedId] || [];

  const latest = data[data.length - 1];

  const totalRainfall = data.reduce((total, item) => total + item.rainfall, 0);

  return (
    <PageContainer>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-ink">Flood trends</h1>
        <p className="mt-2 text-ink/70">
          Monitor rainfall and river-level changes across regions.
        </p>
      </div>

      <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <label htmlFor="trend-region" className="font-semibold text-ink">
          Select region
        </label>

        <select
          id="trend-region"
          value={selectedId}
          onChange={(e) => setSelectedId(e.target.value)}
          className="rounded-md border border-ink/20 bg-white px-4 py-2 text-ink outline-none focus:border-ink"
        >
          {regions.map((region) => (
            <option key={region.id} value={region.id}>
              {region.name}
            </option>
          ))}
        </select>
      </div>

      <div className="mb-6 grid gap-4 sm:grid-cols-2">
        <div className="rounded-lg border border-ink/10 bg-white p-5">
          <p className="text-sm text-ink/60">7-day rainfall</p>
          <p className="mt-2 text-3xl font-bold text-ink">{totalRainfall} mm</p>
          <p className="mt-1 text-sm text-ink/60">{selectedRegion.name}</p>
        </div>

        <div className="rounded-lg border border-ink/10 bg-white p-5">
          <p className="text-sm text-ink/60">Latest river level</p>
          <p className="mt-2 text-3xl font-bold text-ink">
            {latest.riverLevel.toFixed(1)} m
          </p>
          <p className="mt-1 text-sm text-ink/60">{selectedRegion.name}</p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-lg border border-ink/10 bg-white p-5">
          <h2 className="font-bold text-ink">Rainfall history</h2>
          <p className="mt-1 text-sm text-ink/60">
            Daily rainfall measurements (mm)
          </p>

          <div className="mt-5 h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="rainfall"
                  name="Rainfall"
                  stroke="#192D40"
                  strokeWidth={2.5}
                  dot={{ r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-lg border border-ink/10 bg-white p-5">
          <h2 className="font-bold text-ink">River level history</h2>
          <p className="mt-1 text-sm text-ink/60">
            Daily river-level measurements (m)
          </p>

          <div className="mt-5 h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="riverLevel"
                  name="River level"
                  stroke="#B9490A"
                  strokeWidth={2.5}
                  dot={{ r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <p className="mt-5 text-xs text-ink/60">
        Demo data for visualization only. These values are not verified
        historical measurements or live observations.
      </p>
    </PageContainer>
  );
}
