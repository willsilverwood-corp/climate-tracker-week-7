// Turns raw readings into levels, conditions and the outdoor/indoor verdict.
// IMPORTANT: apart from the UK air index bands, every threshold here is the
// SITE'S OWN level, not an official alert. The site says so on the page.

import type { AirSeries, DailyWeather, FloodReading, WeatherReading } from "./feeds";
import { daqiDayMax, daqiNow, POLLUTANT_NAMES, type DaqiReading } from "./daqi";
import type { Condition } from "./types";

export type Level = "good" | "moderate" | "high" | "extreme" | "unknown";

export interface Panel {
  key: "heat" | "air" | "rain" | "view";
  label: string;
  value: string; // big number
  unit: string;
  level: Level;
  headline: string;
  detail: string;
  conditions: Condition[]; // live conditions this reading triggers
  observedAt: string | null;
  note?: string;
}

// ---------- Heat: "feels like" °C (site's own levels) ----------
// 30 = hot, 35 = warning territory, 40 = extreme. UK heat-health alerts are
// decided case by case by UKHSA and the Met Office, so we can't recreate them.
export const HEAT = { hot: 30, warning: 35, extreme: 40, cold: -15 };

export function heatPanel(w: WeatherReading | null): Panel {
  if (!w) return unavailable("heat", "Heat", "Temperature unavailable right now.");
  const today = w.days[0];
  const t = Math.max(w.feelsLike, today?.feelsLikeMax ?? w.feelsLike);
  let level: Level = "good";
  let headline = "Comfortable";
  let conditions: Condition[] = [];
  if (t >= HEAT.extreme) {
    level = "extreme"; headline = "Extreme heat"; conditions = ["heat-extreme", "heat-high"];
  } else if (t >= HEAT.warning) {
    level = "high"; headline = "Very hot"; conditions = ["heat-high"];
  } else if (t >= HEAT.hot) {
    level = "moderate"; headline = "Hot"; conditions = ["heat-high"];
  } else if (w.feelsLike <= HEAT.cold) {
    level = "high"; headline = "Extreme cold"; conditions = ["cold-extreme"];
  } else if (w.feelsLike < 5) {
    headline = "Cold: wrap up";
  }
  return {
    key: "heat", label: "Heat", value: fmt(w.feelsLike), unit: "°C feels like", level, headline,
    detail: `Actual ${fmt(w.temperature)}°C. Today's peak feels like ${fmt(today?.feelsLikeMax ?? w.feelsLike)}°C.`,
    conditions, observedAt: w.time,
    note: "Heat levels are this site's own, not an official heat alert.",
  };
}

// ---------- Air: UK Daily Air Quality Index ----------
export function airPanel(air: AirSeries | null, now: string | null): Panel {
  const r = air && now ? daqiNow(air, now) : null;
  if (!r) return unavailable("air", "Air", "Air quality unavailable right now.");
  const { level, conditions } = airLevel(r.index);
  return {
    key: "air", label: "Air", value: String(r.index), unit: "out of 10 (UK index)", level,
    headline: r.band,
    detail: r.index >= 4
      ? `Highest pollutant: ${POLLUTANT_NAMES[r.worst]}.`
      : "Low pollution. Carry on with outdoor plans.",
    conditions, observedAt: r.time,
    note: "Estimated from modelled readings using the UK index bands.",
  };
}

function airLevel(index: number): { level: Level; conditions: Condition[] } {
  if (index >= 10) return { level: "extreme", conditions: ["air-high", "air-moderate"] };
  if (index >= 7) return { level: "high", conditions: ["air-high", "air-moderate"] };
  if (index >= 4) return { level: "moderate", conditions: ["air-moderate"] };
  return { level: "good", conditions: [] };
}

// ---------- Rain and flood ----------
// Rain: today's forecast total in mm. 5+ is a wet day, 25+ heavy, 50+ very
// heavy. River: discharge vs the long-term normal for today; 2× is well
// above normal, 5× is flood territory.
export function rainPanel(w: WeatherReading | null, f: FloodReading | null): Panel {
  if (!w && !f) return unavailable("rain", "Rain and flood", "Rain and river data unavailable right now.");
  const today = w?.days[0];
  const mm = today?.rainMm ?? 0;
  const ratio = f && f.dischargeMean > 0 ? f.discharge / f.dischargeMean : null;
  let level: Level = "good";
  let headline = "Dry";
  const conditions: Condition[] = [];
  if (mm >= 50 || (ratio !== null && ratio >= 5)) {
    level = "extreme"; headline = ratio !== null && ratio >= 5 ? "River far above normal" : "Very heavy rain";
    conditions.push("rain-heavy", "flood-risk");
  } else if (mm >= 25 || (ratio !== null && ratio >= 2)) {
    level = "high"; headline = ratio !== null && ratio >= 2 ? "River above normal" : "Heavy rain";
    conditions.push("rain-heavy", "flood-risk");
  } else if (mm >= 5) {
    level = "moderate"; headline = "Wet day"; conditions.push("rain-heavy");
  } else if (mm > 0) {
    headline = "Light showers possible";
  }
  const chance = today?.rainChance != null ? ` ${today.rainChance}% chance of rain.` : "";
  const river = ratio !== null ? ` River flow ${ratio.toFixed(1)}× normal for today.` : " River data unavailable.";
  return {
    key: "rain", label: "Rain and flood", value: fmt(mm), unit: "mm today", level, headline,
    detail: `Forecast total for today.${chance}${river}`,
    conditions, observedAt: w?.time ?? (f ? f.date : null),
  };
}

// ---------- View check: visibility (site's own levels) ----------
// 20 km+ clear, 10–20 km fair, 1–10 km hazy, under 1 km fog.
export const VIEW = { clear: 20000, fair: 10000, fog: 1000 };

export function viewLevel(metres: number): { level: Level; headline: string; short: string } {
  if (metres >= VIEW.clear) return { level: "good", headline: "Clear views", short: "Clear" };
  if (metres >= VIEW.fair) return { level: "moderate", headline: "Fair: far landmarks may look hazy", short: "Fair" };
  if (metres >= VIEW.fog) return { level: "high", headline: "Hazy: poor for views", short: "Hazy" };
  return { level: "extreme", headline: "Fog: no views", short: "Fog" };
}

/** Clearest daytime (9am–5pm) visibility on one date, with its hour. */
export function clearestDaytime(w: WeatherReading, date: string): { metres: number; hour: string } | null {
  let best: { metres: number; hour: string } | null = null;
  for (const h of w.hourlyVisibility) {
    if (!h.time.startsWith(date) || h.metres === null) continue;
    const hr = Number(h.time.slice(11, 13));
    if (hr < 9 || hr > 17) continue;
    if (!best || h.metres > best.metres) best = { metres: h.metres, hour: h.time.slice(11, 16) };
  }
  return best;
}

export function viewPanel(w: WeatherReading | null): Panel {
  if (!w || w.visibility === null) return unavailable("view", "View check", "Visibility unavailable right now.");
  const { level, headline } = viewLevel(w.visibility);
  const best = clearestDaytime(w, w.days[0]?.date ?? w.time.slice(0, 10));
  return {
    key: "view", label: "View check", value: km(w.visibility), unit: "km visibility", level, headline,
    detail: best
      ? `Clearest daytime hour: ${best.hour}, about ${km(best.metres)} km. For Primrose Hill and high viewpoints.`
      : "For Primrose Hill and high viewpoints.",
    conditions: [], observedAt: w.time,
    note: "View levels are this site's own.",
  };
}

// ---------- Verdict: outdoor day or indoor day (site's own rules) ----------
export type VerdictKind = "outdoor" | "mixed" | "indoor" | "unknown";

export interface DayOutlook {
  date: string;
  weatherCode: number;
  tempMax: number;
  tempMin: number;
  rainChance: number | null;
  rainMm: number;
  daqi: DaqiReading | null;
  view: { metres: number; hour: string } | null;
  verdict: VerdictKind;
  reasons: string[];
}

export const VERDICT_TEXT: Record<VerdictKind, { title: string; line: string }> = {
  outdoor: { title: "Outdoor day", line: "Good for parks, walks and viewpoints." },
  mixed: { title: "Outdoor, with a backup", line: "Fine to go out, but have an indoor plan ready." },
  indoor: { title: "Indoor day", line: "Plan museums and indoor time; keep outdoor time short." },
  unknown: { title: "No verdict right now", line: "Some live readings are unavailable." },
};

/**
 * Indoor day if any of: feels like 35°C+, air index 7+, 10 mm+ of rain, or
 * the river well above normal (today only).
 * Outdoor with a backup if any of: feels like 30°C+, air index 4–6, 2 mm+ of
 * rain, or a 60%+ chance of rain.
 * Otherwise an outdoor day.
 */
export function judgeDay(d: DailyWeather, daqi: DaqiReading | null, floodRatio: number | null): { verdict: VerdictKind; reasons: string[] } {
  const indoor: string[] = [];
  const mixed: string[] = [];
  if (d.feelsLikeMax >= HEAT.warning) indoor.push(`Feels like up to ${fmt(d.feelsLikeMax)}°C`);
  else if (d.feelsLikeMax >= HEAT.hot) mixed.push(`Hot: feels like up to ${fmt(d.feelsLikeMax)}°C`);
  if (daqi && daqi.index >= 7) indoor.push(`Air pollution ${daqi.band} (${daqi.index}/10)`);
  else if (daqi && daqi.index >= 4) mixed.push(`Air pollution Moderate (${daqi.index}/10)`);
  if (d.rainMm >= 10) indoor.push(`About ${fmt(d.rainMm)} mm of rain`);
  else if (d.rainMm >= 2) mixed.push(`Some rain: about ${fmt(d.rainMm)} mm`);
  else if (d.rainChance !== null && d.rainChance >= 60) mixed.push(`Rain likely (${d.rainChance}% chance)`);
  if (floodRatio !== null && floodRatio >= 2) indoor.push("River well above normal");
  if (indoor.length) return { verdict: "indoor", reasons: [...indoor, ...mixed] };
  if (mixed.length) return { verdict: "mixed", reasons: mixed };
  return { verdict: "outdoor", reasons: ["No heat, air or rain problems forecast"] };
}

export function outlook(w: WeatherReading | null, air: AirSeries | null, f: FloodReading | null): DayOutlook[] {
  if (!w) return [];
  const ratio = f && f.dischargeMean > 0 ? f.discharge / f.dischargeMean : null;
  return w.days.map((d, i) => {
    const daqi = air ? daqiDayMax(air, d.date) : null;
    const { verdict, reasons } = judgeDay(d, daqi, i === 0 ? ratio : null);
    return {
      date: d.date, weatherCode: d.weatherCode, tempMax: d.tempMax, tempMin: d.tempMin,
      rainChance: d.rainChance, rainMm: d.rainMm, daqi, view: clearestDaytime(w, d.date), verdict, reasons,
    };
  });
}

// ---------- Matching actions ----------
export const CONDITION_LABELS: Record<Condition, string> = {
  any: "Anytime",
  "heat-high": "When it's hot",
  "heat-extreme": "Extreme heat",
  "cold-extreme": "Extreme cold",
  "air-moderate": "When air is moderate",
  "air-high": "When air is poor",
  "rain-heavy": "Wet days",
  "flood-risk": "Flood risk",
};

export function activeConditions(panels: Panel[]): Condition[] {
  const set = new Set<Condition>(["any"]);
  panels.forEach((p) => p.conditions.forEach((c) => set.add(c)));
  return [...set];
}

// ---------- helpers ----------
function unavailable(key: Panel["key"], label: string, detail: string): Panel {
  return { key, label, value: "–", unit: "", level: "unknown", headline: "Unavailable", detail, conditions: [], observedAt: null };
}

export function fmt(n: number): string {
  return Number.isInteger(n) ? String(n) : n.toFixed(1);
}

function km(m: number): string {
  return (m / 1000).toFixed(m < 10000 ? 1 : 0);
}
