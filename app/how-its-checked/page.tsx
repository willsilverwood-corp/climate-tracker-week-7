import type { Metadata } from "next";
import { SiteHeader } from "@/components/SiteHeader";
import { getFlaggedActions, getVerifiedActions } from "@/lib/data";
import { HEAT, VIEW } from "@/lib/conditions";
import { LEVEL_TONE } from "@/lib/tone";
import type { Level } from "@/lib/conditions";

export const metadata: Metadata = {
  title: "How it's checked | London Climate Tracker",
  description: "Where the live readings come from, how the verdict is decided, and how every family action was checked.",
};

const CHECKS = [
  { name: "Schema check", text: "Every action has all its fields filled in the right format: a category, a plain title, a summary, specifics, the conditions it applies to, and at least one source link." },
  { name: "Spot check", text: "We opened every source page and confirmed the program or advice exists and that the details match what the page says today. Where a page gave a number, we used the page's." },
  { name: "Freshness check", text: "We looked for signs a program has ended or a page is out of date: 'closed', past deadlines, old notices, or a link that no longer works." },
];

const FEEDS = [
  { what: "Heat: temperature and 'feels like'", source: "Open-Meteo forecast", url: "https://open-meteo.com/", refresh: "About hourly" },
  { what: "Rain: today's total and chance of rain", source: "Open-Meteo forecast", url: "https://open-meteo.com/", refresh: "About hourly" },
  { what: "View check: visibility", source: "Open-Meteo forecast", url: "https://open-meteo.com/", refresh: "About hourly" },
  { what: "Air: five pollutants, turned into the UK index", source: "Open-Meteo air quality (CAMS model)", url: "https://open-meteo.com/en/docs/air-quality-api", refresh: "About hourly" },
  { what: "River flow compared with normal", source: "Open-Meteo flood (GloFAS model)", url: "https://open-meteo.com/en/docs/flood-api", refresh: "Every six hours" },
];

const LEVELS: { level: Level; name: string; heat: string; air: string; view: string; means: string }[] = [
  { level: "good", name: "Green", heat: `Feels like under ${HEAT.hot}°C`, air: "Low (1–3)", view: `${VIEW.clear / 1000} km or more: clear`, means: "Nothing to plan around." },
  { level: "moderate", name: "Yellow", heat: `${HEAT.hot}°C or more: hot`, air: "Moderate (4–6)", view: `${VIEW.fair / 1000}–${VIEW.clear / 1000} km: fair`, means: "Fine to go out; take water and have a backup plan." },
  { level: "high", name: "Amber", heat: `${HEAT.warning}°C or more: very hot`, air: "High (7–9)", view: `${VIEW.fog / 1000}–${VIEW.fair / 1000} km: hazy`, means: "Plan indoor time and keep outdoor time short." },
  { level: "extreme", name: "Red", heat: `${HEAT.extreme}°C or more: extreme`, air: "Very High (10)", view: "Under 1 km: fog", means: "Stay indoors where you can and check official warnings." },
];

export default function HowItsChecked() {
  const verified = getVerifiedActions();
  const flagged = getFlaggedActions();
  const lastChecked = [...verified.map((a) => a.verification.lastChecked)].sort().at(-1);

  return (
    <>
      <SiteHeader current="checked" />
      <main className="mx-auto max-w-5xl px-4 pb-20 text-base">
        <section className="warp-floor pt-10 pb-8 text-center">
          <h1 className="warp-recede text-4xl font-bold uppercase md:text-6xl">How it&apos;s checked</h1>
          <p className="legible mx-auto mt-4 max-w-2xl text-lg text-muted">
            Where the live readings come from, how the outdoor or indoor call is made, and how every family action was checked before it went on the site.
          </p>
        </section>

        <section className="grid gap-4 sm:grid-cols-3" aria-label="Summary">
          <Stat value={verified.length} label="actions passed all three checks" />
          <Stat value={flagged.length} label="failed a check and are not shown as advice" />
          <Stat value={lastChecked ? formatDate(lastChecked) : "–"} label="when the actions were last checked" />
        </section>

        <Section id="checks" title="The three checks">
          <ol className="grid gap-4 md:grid-cols-3">
            {CHECKS.map((c, i) => (
              <li key={c.name} className="warp-slab border-t-4 border-primary bg-surface p-4">
                <p className="font-mono text-sm font-bold uppercase tracking-wide text-muted">Check {i + 1}</p>
                <h3 className="mt-1 text-lg font-bold">{c.name}</h3>
                <p className="mt-2">{c.text}</p>
              </li>
            ))}
          </ol>
          <p className="mt-4">
            Every action links to its official source and shows the date it was checked. Programs change, so check the source before relying on one.
            The actions are checked once before launch, not continuously.
          </p>
        </Section>

        <Section id="levels" title="How the levels and the verdict work">
          <p className="mb-4 max-w-3xl">
            The colours follow the Met Office idea of warning levels. <strong>Apart from the UK air index bands, these levels are this site&apos;s own, not official alerts.</strong>{" "}
            Official heat-health alerts from the UK Health Security Agency are decided case by case, so the site can&apos;t recreate them. Check the{" "}
            <A href="https://ukhsa-dashboard.data.gov.uk/weather-health-alerts">UKHSA weather health alerts</A> and{" "}
            <A href="https://weather.metoffice.gov.uk/warnings-and-advice/uk-warnings">Met Office warnings</A> for the official picture.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <thead>
                <tr className="border-b-2 border-primary">
                  <th className="py-2 pr-3">Level</th>
                  <th className="py-2 pr-3">Heat (feels like)</th>
                  <th className="py-2 pr-3">Air (UK index)</th>
                  <th className="py-2 pr-3">View (visibility)</th>
                  <th className="py-2">What it means for your day</th>
                </tr>
              </thead>
              <tbody>
                {LEVELS.map((l) => (
                  <tr key={l.level} className={`border-b border-line ${LEVEL_TONE[l.level].box}`}>
                    <td className="py-2 pr-3"><span className={`inline-block px-2 py-0.5 rounded-sm font-bold ${LEVEL_TONE[l.level].chip}`}>{l.name}</span></td>
                    <td className="py-2 pr-3">{l.heat}</td>
                    <td className="py-2 pr-3">{l.air}</td>
                    <td className="py-2 pr-3">{l.view}</td>
                    <td className="py-2">{l.means}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <h3 className="mt-6 text-lg font-bold">The outdoor or indoor call</h3>
          <ul className="mt-2 ml-5 list-disc space-y-1">
            <li><strong>Indoor day</strong> if any of: feels like {HEAT.warning}°C or more, air index 7 or more, 10 mm of rain or more, or the river well above normal (today only).</li>
            <li><strong>Outdoor, with a backup</strong> if any of: feels like {HEAT.hot}°C or more, air index 4 to 6, 2 mm of rain or more, or a 60% or higher chance of rain.</li>
            <li><strong>Outdoor day</strong> otherwise.</li>
          </ul>
          <p className="mt-3">
            Rain: 5 mm in a day counts as a wet day, 25 mm as heavy. River flow at twice its normal level for the date counts as flood risk.
          </p>
        </Section>

        <Section id="air" title="About the air number">
          <p className="max-w-3xl">
            The air reading uses the UK&apos;s <A href="https://uk-air.defra.gov.uk/air-pollution/daqi?view=more-info">Daily Air Quality Index</A> (1 to 10), which is set by the highest of five pollutants:
            fine particles (PM2.5), particles (PM10), nitrogen dioxide, ozone and sulphur dioxide. We work it out from modelled readings using Defra&apos;s published bands,
            averaging over the same periods where we can (24 hours for particles, 8 hours for ozone). <strong>It&apos;s an estimate, not Defra&apos;s own reading.</strong>{" "}
            For the official forecast use <A href="https://check-air-quality.service.gov.uk/">Check air quality</A>.
          </p>
        </Section>

        <Section id="feeds" title="Where the live readings come from">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px] border-collapse text-left">
              <thead>
                <tr className="border-b-2 border-primary">
                  <th className="py-2 pr-3">Reading</th>
                  <th className="py-2 pr-3">Source</th>
                  <th className="py-2">How often it updates</th>
                </tr>
              </thead>
              <tbody>
                {FEEDS.map((f) => (
                  <tr key={f.what} className="border-b border-line">
                    <td className="py-2 pr-3">{f.what}</td>
                    <td className="py-2 pr-3"><A href={f.url}>{f.source}</A></td>
                    <td className="py-2">{f.refresh}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3">
            All feeds are free and need no key. Readings are modelled for central London, so conditions in your exact spot may differ. If a feed is down, its panel says
            &quot;Unavailable&quot; and the rest of the page keeps working.
          </p>
        </Section>

        <Section id="flagged" title={`Entries that failed a check (${flagged.length})`}>
          <p className="mb-4">These are kept for the record and never shown as advice.</p>
          <ul className="space-y-4">
            {flagged.map((a) => (
              <li key={a.id} className="warp-slab border-t-4 border-level-unknown bg-surface p-4">
                <p className="font-mono text-sm font-bold uppercase tracking-wide text-muted">{a.category}</p>
                <h3 className="mt-1 text-lg font-bold">{a.title}</h3>
                <p className="mt-2"><strong>Why it failed:</strong> {a.verification.flag_reason}</p>
                <p className="mt-2 text-muted">
                  Checked {formatDate(a.verification.lastChecked)}. Source tried:{" "}
                  {a.sources.map((s, i) => (
                    <span key={s.url}>{i > 0 && "; "}<A href={s.url}>{s.title}</A></span>
                  ))}
                </p>
              </li>
            ))}
          </ul>
        </Section>

        <p className="mt-10 text-muted">
          No AI runs on this site. AI helped research the actions and write the code; every action was checked against its official source.
        </p>
      </main>
    </>
  );
}

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section className="mt-10" aria-labelledby={id}>
      <h2 id={id} className="mb-4 border-b-2 border-primary pb-1 text-2xl font-bold">{title}</h2>
      {children}
    </section>
  );
}

function Stat({ value, label }: { value: number | string; label: string }) {
  return (
    <div className="warp-slab border-t-4 border-accent bg-surface p-4">
      <p className="font-heading text-4xl font-bold tracking-tight">{value}</p>
      <p className="mt-1">{label}</p>
    </div>
  );
}

function A({ href, children }: { href: string; children: React.ReactNode }) {
  return <a href={href} target="_blank" rel="noopener noreferrer" className="text-accent underline underline-offset-2">{children}</a>;
}

function formatDate(ymd: string): string {
  return new Date(ymd + "T12:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}
