import type { Level, VerdictKind } from "./conditions";

// Tailwind classes per level. Every chip uses dark (paper) text on the bright level colour.
export const LEVEL_TONE: Record<Level, { box: string; chip: string; bar: string }> = {
  good: { box: "bg-level-good-tint", chip: "bg-level-good text-paper", bar: "bg-level-good" },
  moderate: { box: "bg-level-moderate-tint", chip: "bg-level-moderate text-paper", bar: "bg-level-moderate" },
  high: { box: "bg-level-high-tint", chip: "bg-level-high text-paper", bar: "bg-level-high" },
  extreme: { box: "bg-level-extreme-tint", chip: "bg-level-extreme text-paper", bar: "bg-level-extreme" },
  unknown: { box: "bg-level-unknown-tint", chip: "bg-level-unknown text-paper", bar: "bg-level-unknown" },
};

export const VERDICT_LEVEL: Record<VerdictKind, Level> = {
  outdoor: "good",
  mixed: "moderate",
  indoor: "high",
  unknown: "unknown",
};
