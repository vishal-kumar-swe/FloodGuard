import { useCallback, useEffect, useMemo, useState, useRef } from "react";
import { getRegions } from "../services/api";
import { RISK, LEVELS } from "../utils/risk";
import SituationBanner from "../components/SituationBanner";
import RegionRow from "../components/RegionRow";
import RegionDetail from "../components/RegionDetail";

const REFRESH_MS = 30000;

export default function Home() {
  const [regions, setRegions] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [filter, setFilter] = useState("all");
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);
  const [updatedAt, setUpdatedAt] = useState(null);
  const detailRef = useRef(null);

  const load = useCallback(async () => {
    setRefreshing(true);
    try {
      setRegions(await getRegions());
      setUpdatedAt(new Date());
      setError(null);
    } catch {
      setError(
        "Could not load flood data. Check your connection, then refresh.",
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    load();
    const id = setInterval(load, REFRESH_MS);
    return () => clearInterval(id);
  }, [load]);

  const sorted = useMemo(
    () =>
      [...regions].sort(
        (a, b) =>
          RISK[b.riskLevel].rank - RISK[a.riskLevel].rank ||
          b.probability - a.probability,
      ),
    [regions],
  );

  const visible = sorted.filter(
    (r) =>
      (filter === "all" || r.riskLevel === filter) &&
      r.name.toLowerCase().includes(query.toLowerCase()),
  );
  const selected = visible.find((r) => r.id === selectedId) ?? visible[0];
  const count = (level) => regions.filter((r) => r.riskLevel === level).length;

  if (loading) return <p className="p-6">Loading flood data…</p>;

  if (error && regions.length === 0) {
    return (
      <div className="mx-auto max-w-6xl p-6">
        <p className="font-medium text-severe">{error}</p>
        <button
          onClick={load}
          className="mt-3 rounded bg-ink px-4 py-2 text-white"
        >
          Try again
        </button>
      </div>
    );
  }

  const handleSelect = (id) => {
    setSelectedId(id);
    if (window.innerWidth < 1024) {
      const reduce = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      detailRef.current?.scrollIntoView({
        behavior: reduce ? "auto" : "smooth",
        block: "start",
      });
    }
  };

  return (
    <>
      <SituationBanner
        regions={regions}
        updatedAt={updatedAt}
        refreshing={refreshing}
        onRefresh={load}
      />

      {error && (
        <p className="bg-ink px-4 py-2 text-center text-sm text-white">
          {error} Showing the last data received.
        </p>
      )}

      <div className="mx-auto grid max-w-6xl gap-6 px-4 py-6 lg:grid-cols-[1fr_360px]">
        <section aria-label="Monitored regions">
          <div className="mb-4 flex flex-wrap items-center gap-2">
            {["all", ...LEVELS].map((l) => (
              <button
                key={l}
                onClick={() => setFilter(l)}
                aria-pressed={filter === l}
                className={`rounded-full border px-3 py-1 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${
                  filter === l
                    ? "border-ink bg-ink text-white"
                    : "border-ink/30 bg-white hover:border-ink"
                }`}
              >
                {l === "all"
                  ? `All (${regions.length})`
                  : `${RISK[l].label} (${count(l)})`}
              </button>
            ))}
            <label className="w-full sm:ml-auto sm:w-auto">
              <span className="sr-only">Search regions</span>
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search a region"
                className="w-full rounded border border-ink/30 bg-white px-3 py-1.5 text-sm focus-visible:outline-2 focus-visible:outline-ink sm:w-auto"
              />
            </label>
          </div>

          {visible.length === 0 ? (
            <p className="bg-white p-6 text-sm">
              No regions match. Clear the search or choose another filter.
            </p>
          ) : (
            <div className="space-y-2">
              {visible.map((r) => (
                <RegionRow
                  key={r.id}
                  region={r}
                  selected={selected?.id === r.id}
                  onSelect={handleSelect}
                />
              ))}
            </div>
          )}
        </section>

        <aside
          ref={detailRef}
          className="scroll-mt-4 self-start lg:sticky lg:top-6"
          aria-label="Region details"
        >
          {selected && <RegionDetail region={selected} />}
        </aside>
      </div>
    </>
  );
}
