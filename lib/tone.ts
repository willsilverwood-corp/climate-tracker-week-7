import type { Level, VerdictKind } from "./conditions";

// Tailwind classes per level. Moderate is yellow, so it uses dark text.
export const LEVEL_TONE: Record<Level, { box: string; chip: string; bar: string }> = {
  good: { box: "bg-level-good-tint", chip: "bg-level-good text-white", bar: "bg-level-good" },
  moderate: { box: "bg-level-moderate-tint", chip: "bg-level-moderate text-ink", bar: "bg-level-moderate" },
  high: { box: "bg-level-high-tint", chip: "bg-level-high text-ink", bar: "bg-level-high" },
  extreme: { box: "bg-level-extreme-tint", chip: "bg-level-extreme text-white", bar: "bg-level-extreme" },
  unknown: { box: "bg-level-unknown-tint", chip: "bg-level-unknown text-white", bar: "bg-level-unknown" },
};

export const VERDICT_LEVEL: Record<VerdictKind, Level> = {
  outdoor: "good",
  mixed: "moderate",
  indoor: "high",
  unknown: "unknown",
};
