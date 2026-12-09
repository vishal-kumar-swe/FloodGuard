import { regions } from "./mockData";

const delay = (ms) => new Promise((res) => setTimeout(res, ms));

export async function getRegions() {
  await delay(400);
  return regions.map((r) => ({
    ...r,
    factors: {
      ...r.factors,
      river_level_m: +(
        r.factors.river_level_m +
        (Math.random() - 0.5) * 0.2
      ).toFixed(2),
    },
    updatedAt: new Date().toISOString(),
  }));
}
