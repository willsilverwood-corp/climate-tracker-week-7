// UK Daily Air Quality Index (DAQI), worked out from Open-Meteo's modelled
// pollutant readings using Defra's published banding:
// https://uk-air.defra.gov.uk/air-pollution/daqi?view=more-info (checked 2026-12-07)
//
// Each pollutant gets an index from 1 to 10; the overall index is the highest.
// Bands: Low 1–3, Moderate 4–6, High 7–9, Very High 10.
//
// This is an estimate, not Defra's own reading: Defra uses measured data and
// some different averaging periods (sulphur dioxide is a 15-minute mean; we
// only have hourly values, so we use those).

import type { AirSeries } from "./feeds";

// Upper limit (µg/m³) of index 1 to 9. Anything above the last is index 10.
const BANDS = {
  o3: [33, 66, 100, 120, 140, 160, 187, 213, 240], // 8-hour running mean
  no2: [67, 134, 200, 267, 334, 400, 467, 534, 600], // hourly mean
  so2: [88, 177, 266, 354, 443, 532, 710, 887, 1064], // 15-minute mean (we use hourly)
  pm25: [11, 23, 35, 41, 47, 53, 58, 64, 70], // 24-hour running mean
  pm10: [16, 33, 50, 58, 66, 75, 83, 91, 100], // 24-hour running mean
} as const;

const WINDOW_HOURS = { o3: 8, no2: 1, so2: 1, pm25: 24, pm10: 24 } as const;

type Pollutant = keyof typeof BANDS;
const POLLUTANTS: Pollutant[] = ["pm25", "pm10", "no2", "o3", "so2"];

export const POLLUTANT_NAMES: Record<Pollutant, string> = {
  pm25: "fine particles (PM2.5)",
  pm10: "particles (PM10)",
  no2: "nitrogen dioxide",
  o3: "ozone",
  so2: "sulphur dioxide",
};

export type DaqiBand = "Low" | "Moderate" | "High" | "Very High";

export function bandFor(index: number): DaqiBand {
  if (index >= 10) return "Very High";
  if (index >= 7) return "High";
  if (index >= 4) return "Moderate";
  return "Low";
}

function indexFor(p: Pollutant, value: number): number {
  const v = Math.round(value);
  const i = BANDS[p].findIndex((upper) => v <= upper);
  return i === -1 ? 10 : i + 1;
}

/** Mean of the last `n` hours up to and including `at`, ignoring gaps. */
function runningMean(values: (number | null)[], at: number, n: number): number | null {
  const slice = values.slice(Math.max(0, at - n + 1), at + 1).filter((v): v is number => typeof v === "number");
  if (slice.length === 0 || slice.length < Math.ceil(n / 2)) return null;
  return slice.reduce((a, b) => a + b, 0) / slice.length;
}

export interface DaqiReading {
  index: number;
  band: DaqiBand;
  worst: Pollutant; // the pollutant that set the index
  time: string;
}

/** DAQI at one hour of the series. */
export function daqiAt(air: AirSeries, at: number): DaqiReading | null {
  let best: DaqiReading | null = null;
  for (const p of POLLUTANTS) {
    const mean = runningMean(air[p], at, WINDOW_HOURS[p]);
    if (mean === null) continue;
    const idx = indexFor(p, mean);
    if (!best || idx > best.index) best = { index: idx, band: bandFor(idx), worst: p, time: air.time[at] };
  }
  return best;
}

/** DAQI for the hour that contains `localTime` (e.g. "2026-12-07T12:45"). */
export function daqiNow(air: AirSeries, localTime: string): DaqiReading | null {
  const hour = localTime.slice(0, 13); // "2026-12-07T12"
  const at = air.time.findIndex((t) => t.startsWith(hour));
  return at === -1 ? null : daqiAt(air, at);
}

/** Highest hourly DAQI during one local date (YYYY-MM-DD). */
export function daqiDayMax(air: AirSeries, date: string): DaqiReading | null {
  let max: DaqiReading | null = null;
  air.time.forEach((t, i) => {
    if (!t.startsWith(date)) return;
    const r = daqiAt(air, i);
    if (r && (!max || r.index > max.index)) max = r;
  });
  return max;
}
