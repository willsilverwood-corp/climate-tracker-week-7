import { VERDICT_TEXT, viewLevel, type DayOutlook } from "@/lib/conditions";
import { LEVEL_TONE, VERDICT_LEVEL } from "@/lib/tone";
import { describeWeather } from "@/lib/weather";

export function ForecastStrip({ days, timezone }: { days: DayOutlook[]; timezone: string }) {
  if (days.length === 0) {
    return <p className="bg-surface p-4 text-sm">The forecast is unavailable right now.</p>;
  }
  return (
    <ol className="grid grid-cols-2 gap-px bg-line sm:grid-cols-3 md:grid-cols-5">
      {days.map((d, i) => {
        const w = describeWeather(d.weatherCode);
        const t = LEVEL_TONE[VERDICT_LEVEL[d.verdict]];
        const view = d.view ? viewLevel(d.view.metres) : null;
        return (
          <li key={d.date} className="flex flex-col bg-paper">
            <div className={`h-1.5 ${t.bar}`} />
            <div className="flex flex-1 flex-col gap-1 p-3">
              <p className="font-bold">{i === 0 ? "Today" : dayName(d.date, timezone)}</p>
              <p className="text-3xl" aria-hidden>{w.icon}</p>
              <p className="text-sm text-muted">{w.label}</p>
              <p className="text-lg font-bold">
                {Math.round(d.tempMax)}° <span className="font-normal text-muted">{Math.round(d.tempMin)}°</span>
              </p>
              <p className="text-sm">Rain {d.rainChance ?? "–"}%</p>
              <p className="text-sm">Air {d.daqi ? `${d.daqi.index}/10` : "–"}</p>
              <p className="text-sm">View {view ? view.short : "–"}</p>
              <p className={`mt-auto pt-2 text-sm font-semibold`}>
                <span className={`inline-block px-1.5 py-0.5 ${t.chip}`}>{VERDICT_TEXT[d.verdict].title}</span>
              </p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}

function dayName(date: string, timezone: string): string {
  return new Date(date + "T12:00:00Z").toLocaleDateString("en-GB", { weekday: "short", day: "numeric", timeZone: timezone });
}
