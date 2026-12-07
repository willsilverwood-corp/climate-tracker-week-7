import { VERDICT_TEXT, type DayOutlook } from "@/lib/conditions";
import { LEVEL_TONE, VERDICT_LEVEL } from "@/lib/tone";

export function VerdictCard({ day }: { day: DayOutlook | null }) {
  const kind = day?.verdict ?? "unknown";
  const t = LEVEL_TONE[VERDICT_LEVEL[kind]];
  const text = VERDICT_TEXT[kind];
  return (
    <section className={`${t.box}`} aria-label="Today's verdict">
      <div className={`h-2 ${t.bar}`} />
      <div className="p-5 md:p-6">
        <p className="text-sm font-bold uppercase tracking-wide text-muted">Today in London</p>
        <h2 className="mt-1 text-4xl font-bold tracking-tight md:text-5xl">{text.title}</h2>
        <p className="mt-2 text-lg">{text.line}</p>
        {day && (
          <ul className="mt-3 flex flex-wrap gap-2 text-sm">
            {day.reasons.map((r) => (
              <li key={r} className="bg-paper px-2 py-1 font-medium">{r}</li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
