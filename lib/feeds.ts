// Live feeds, all from Open-Meteo (free, no key). Each function runs on the
// server; Next.js caches the result for `revalidate` seconds, so the first
// visitor after the window triggers a fresh pull.
//
// Every function returns null on failure so one dead feed never breaks the
// page. The UI shows "unavailable" instead.

import type { City } from "./types";

const HOUR = 3600;
/** Today plus four days. The air quality forecast reaches about five days. */
export const OUTLOOK_DAYS = 5;

export interface DailyWeather {
  date: string; // YYYY-MM-DD
  weatherCode: number;
  tempMax: number;
  tempMin: number;
  feelsLikeMax: number;
  rainMm: number;
  rainChance: number | null; // max % chance over the day
}

export interface WeatherReading {
  time: string; // ISO, local to the city
  temperature: number;
  feelsLike: number;
  visibility: number | null; // metres, now
  weatherCode: number;
  days: DailyWeather[];
  /** Hourly visibility in metres, keyed by local ISO hour ("2026-12-07T13:00"). */
  hourlyVisibility: { time: string; metres: number | null }[];
}

export interface AirSeries {
  /** Hourly local times, starting 24 hours before today so running means work. */
  time: string[];
  pm25: (number | null)[];
  pm10: (number | null)[];
  no2: (number | null)[];
  o3: (number | null)[];
  so2: (number | null)[];
}

export interface FloodReading {
  discharge: number; // m³/s, today
  dischargeMean: number; // long-term mean for this day of year
  date: string;
}

export async function fetchWeather(city: City): Promise<WeatherReading | null> {
  const url =
    `https://api.open-meteo.com/v1/forecast` +
    `?latitude=${city.latitude}&longitude=${city.longitude}` +
    `&current=temperature_2m,apparent_temperature,visibility,weather_code` +
    `&hourly=visibility` +
    `&daily=weather_code,temperature_2m_max,temperature_2m_min,apparent_temperature_max,precipitation_sum,precipitation_probability_max` +
    `&forecast_days=${OUTLOOK_DAYS}&timezone=${encodeURIComponent(city.timezone)}`;
  try {
    const res = await fetch(url, { next: { revalidate: HOUR } });
    if (!res.ok) return null;
    const j = await res.json();
    const d = j.daily;
    const days: DailyWeather[] = d.time.map((date: string, i: number) => ({
      date,
      weatherCode: d.weather_code[i],
      tempMax: d.temperature_2m_max[i],
      tempMin: d.temperature_2m_min[i],
      feelsLikeMax: d.apparent_temperature_max[i],
      rainMm: d.precipitation_sum?.[i] ?? 0,
      rainChance: d.precipitation_probability_max?.[i] ?? null,
    }));
    return {
      time: j.current.time,
      temperature: j.current.temperature_2m,
      feelsLike: j.current.apparent_temperature,
      visibility: j.current.visibility ?? null,
      weatherCode: j.current.weather_code,
      days,
      hourlyVisibility: j.hourly.time.map((t: string, i: number) => ({ time: t, metres: j.hourly.visibility[i] ?? null })),
    };
  } catch {
    return null;
  }
}

/**
 * Hourly pollutant concentrations (µg/m³) for the five pollutants the UK
 * Daily Air Quality Index uses. We ask for yesterday too, because the index
 * uses 24-hour and 8-hour running means.
 */
export async function fetchAir(city: City): Promise<AirSeries | null> {
  const url =
    `https://air-quality-api.open-meteo.com/v1/air-quality` +
    `?latitude=${city.latitude}&longitude=${city.longitude}` +
    `&hourly=pm2_5,pm10,nitrogen_dioxide,ozone,sulphur_dioxide` +
    `&past_days=1&forecast_days=${OUTLOOK_DAYS}&timezone=${encodeURIComponent(city.timezone)}`;
  try {
    const res = await fetch(url, { next: { revalidate: HOUR } });
    if (!res.ok) return null;
    const h = (await res.json()).hourly;
    return { time: h.time, pm25: h.pm2_5, pm10: h.pm10, no2: h.nitrogen_dioxide, o3: h.ozone, so2: h.sulphur_dioxide };
  } catch {
    return null;
  }
}

/**
 * River flood signal from Open-Meteo's flood API (GloFAS model). Compares
 * today's modelled river discharge near the city with the long-term mean
 * for this day of year.
 */
export async function fetchFlood(city: City): Promise<FloodReading | null> {
  const url =
    `https://flood-api.open-meteo.com/v1/flood` +
    `?latitude=${city.latitude}&longitude=${city.longitude}` +
    `&daily=river_discharge,river_discharge_mean&forecast_days=1`;
  try {
    const res = await fetch(url, { next: { revalidate: 6 * HOUR } });
    if (!res.ok) return null;
    const j = await res.json();
    const d = j.daily?.river_discharge?.[0];
    const m = j.daily?.river_discharge_mean?.[0];
    if (typeof d !== "number" || typeof m !== "number") return null;
    return { discharge: d, dischargeMean: m, date: j.daily.time[0] };
  } catch {
    return null;
  }
}
