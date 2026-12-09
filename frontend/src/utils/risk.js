export const LEVELS = ["severe", "high", "medium", "low"];

export const RISK = {
  severe: {
    rank: 3,
    label: "Severe",
    band: "bg-severe",
    text: "text-severe",
    border: "border-severe",
    soft: "bg-severe/10",
    headline: (where) => `Severe flood risk in ${where}`,
    summary:
      "Flooding is likely or under way. Follow instructions from local authorities.",
    actions: [
      "Follow evacuation orders from local authorities.",
      "Move to higher ground. Do not walk or drive through floodwater.",
      "Keep your phone charged and your emergency kit within reach.",
    ],
  },
  high: {
    rank: 2,
    label: "High",
    band: "bg-high",
    text: "text-high",
    border: "border-high",
    soft: "bg-high/10",
    headline: (where) => `High flood risk in ${where}`,
    summary: "Flooding is probable. Prepare to move to higher ground.",
    actions: [
      "Be ready to leave at short notice.",
      "Move vehicles and valuables to higher floors or ground.",
      "Check alerts at least once an hour.",
    ],
  },
  medium: {
    rank: 1,
    label: "Watch",
    band: "bg-watch",
    text: "text-watch",
    border: "border-watch",
    soft: "bg-watch/10",
    headline: (where) => `Flood watch for ${where}`,
    summary: "Conditions could worsen. Stay informed.",
    actions: [
      "Check the forecast and river levels regularly.",
      "Know your nearest higher ground and the route to it.",
      "Keep drains near your home clear.",
    ],
  },
  low: {
    rank: 0,
    label: "Low",
    band: "bg-low",
    text: "text-low",
    border: "border-low",
    soft: "bg-low/10",
    headline: () => "No significant flood risk right now",
    summary: "All monitored regions are within normal levels.",
    actions: ["No action needed.", "Check back if heavy rain is forecast."],
  },
};

export const TREND = {
  rising: "↑ Rising",
  steady: "→ Steady",
  falling: "↓ Falling",
};
