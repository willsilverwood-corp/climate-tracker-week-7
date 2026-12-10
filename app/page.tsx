import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { ConditionPanel } from "@/components/ConditionPanel";
import { VerdictCard } from "@/components/VerdictCard";
import { ForecastStrip } from "@/components/ForecastStrip";
import { ActionCard } from "@/components/ActionCard";
import { getCity, getVerifiedActions } from "@/lib/data";
import { fetchAir, fetchFlood, fetchWeather } from "@/lib/feeds";
import { activeConditions, airPanel, heatPanel, outlook, rainPanel, viewPanel } from "@/lib/conditions";

// Re-render at most once an hour. Feeds have their own cache windows too.
export const revalidate = 3600;

export default async function HomePage() {
  const city = getCity();
  const [weather, air, flood] = await Promise.all([fetchWeather(city), fetchAir(city), fetchFlood(city)]);
  const now = weather?.time ?? null;
  const panels = [heatPanel(weather), airPanel(air, now), rainPanel(weather, flood), viewPanel(weather)];
  const days = outlook(weather, air, flood);

  // Actions matched to a live condition come first, then the ones that always apply.
  const actions = getVerifiedActions();
  const active = activeConditions(panels);
  const matched = actions.filter((a) => a.when.some((w) => w !== "any" && active.includes(w)));
  const always = actions.filter((a) => a.when.includes("any") && !matched.includes(a));
  const todaysActions = [...matched, ...always].slice(0, 8);

  const dateLine = new Date().toLocaleDateString("en-GB", { timeZone: city.timezone, weekday: "long", day: "numeric", month: "long" });

  return (
    <>
      <SiteHeader current="home" />
      <main className="mx-auto max-w-5xl px-4 pb-20">
        <section className="warp-floor pt-10 pb-8 text-center">
          <p className="legible font-mono text-sm font-bold uppercase tracking-widest text-accent">{dateLine}</p>
          <h1 className="warp-recede mt-2 text-4xl font-bold uppercase md:text-6xl">Planning a family day out in London</h1>
          <p className="legible mx-auto mt-4 max-w-2xl text-lg text-muted">{city.tagline}</p>
        </section>

        <VerdictCard day={days[0] ?? null} />

        <section className="mt-8" aria-labelledby="now">
          <h2 id="now" className="legible border-b-2 border-primary pb-1 text-2xl font-bold">Right now</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {panels.map((p) => <ConditionPanel key={p.key} panel={p} />)}
          </div>
        </section>

        <section className="mt-10" aria-labelledby="todo">
          <h2 id="todo" className="legible border-b-2 border-primary pb-1 text-2xl font-bold">What to do today</h2>
          <p className="mt-2 mb-4 text-muted">
            {matched.length > 0
              ? `${matched.length} action${matched.length === 1 ? "" : "s"} matched to today's conditions, then tips that always apply.`
              : "Nothing unusual today, so here are the tips that always apply. Heat, air and rain actions appear here when they're needed."}
          </p>
          <div className="grid gap-4 md:grid-cols-2">
            {todaysActions.map((a) => <ActionCard key={a.id} action={a} matched={matched.includes(a)} />)}
          </div>
        </section>

        <section className="mt-10" aria-labelledby="days">
          <h2 id="days" className="legible border-b-2 border-primary pb-1 text-2xl font-bold">The next few days</h2>
          <p className="mt-2 mb-4 text-muted">Pick your outdoor days. Air is the day&apos;s highest UK index reading; view is the clearest daytime hour.</p>
          <ForecastStrip days={days} timezone={city.timezone} />
        </section>

        <p className="mt-8 text-muted">
          Verdicts, heat levels and view levels are this site&apos;s own, not official alerts.{" "}
          <Link href="/how-its-checked" className="text-accent underline underline-offset-2">See how it&apos;s checked</Link>, including links to official UK heat and weather warnings.
        </p>
      </main>
    </>
  );
}
