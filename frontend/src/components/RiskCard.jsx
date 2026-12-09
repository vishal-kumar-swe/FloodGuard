const styles = {
  low: {
    label: "Low",
    badge: "bg-green-100 text-green-800",
    bar: "bg-green-500",
    icon: "✅",
  },
  medium: {
    label: "Medium",
    badge: "bg-yellow-100 text-yellow-800",
    bar: "bg-yellow-500",
    icon: "⚠️",
  },
  high: {
    label: "High",
    badge: "bg-orange-100 text-orange-800",
    bar: "bg-orange-500",
    icon: "🟠",
  },
  severe: {
    label: "Severe",
    badge: "bg-red-100 text-red-800",
    bar: "bg-red-600",
    icon: "🚨",
  },
};

export default function RiskCard({ region }) {
  const s = styles[region.riskLevel];
  const percent = Math.round(region.probability * 100);

  return (
    <div className="rounded-xl bg-white p-4 shadow">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">{region.name}</h3>
        <span
          className={`rounded-full px-3 py-1 text-sm font-medium ${s.badge}`}
        >
          {s.icon} {s.label}
        </span>
      </div>

      <div className="mt-4">
        <div className="flex justify-between text-sm text-slate-600">
          <span>Flood probability</span>
          <span>{percent}%</span>
        </div>
        <div className="mt-1 h-2 w-full rounded-full bg-slate-200">
          <div
            className={`h-2 rounded-full ${s.bar}`}
            style={{ width: `${percent}%` }}
          />
        </div>
      </div>

      <dl className="mt-4 grid grid-cols-3 gap-2 text-center text-sm">
        <div>
          <dt className="text-slate-500">Rainfall</dt>
          <dd className="font-medium">{region.factors.rainfall_mm} mm</dd>
        </div>
        <div>
          <dt className="text-slate-500">River level</dt>
          <dd className="font-medium">{region.factors.river_level_m} m</dd>
        </div>
        <div>
          <dt className="text-slate-500">Elevation</dt>
          <dd className="font-medium">{region.factors.elevation_m} m</dd>
        </div>
      </dl>

      <p className="mt-4 text-xs text-slate-400">
        Updated: {new Date(region.updatedAt).toLocaleString()}
      </p>
    </div>
  );
}
