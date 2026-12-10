import type { Panel } from "@/lib/conditions";
import { LEVEL_TONE } from "@/lib/tone";

export function ConditionPanel({ panel }: { panel: Panel }) {
  const t = LEVEL_TONE[panel.level];
  return (
    <section className={`warp-slab flex flex-col ${t.box}`}>
      <div className={`h-1.5 ${t.bar}`} />
      <div className="flex flex-1 flex-col gap-2 p-4">
        <h3 className="font-mono text-sm font-bold uppercase tracking-wide text-muted">{panel.label}</h3>
        <div className="flex items-baseline gap-2">
          <span className="font-heading text-5xl font-semibold">{panel.value}</span>
          <span className="text-sm text-muted">{panel.unit}</span>
        </div>
        <p><span className={`inline-block rounded-sm px-2 py-0.5 font-semibold ${t.chip}`}>{panel.headline}</span></p>
        <p>{panel.detail}</p>
        <div className="mt-auto space-y-1 pt-2 text-muted">
          {panel.note && <p>{panel.note}</p>}
          {panel.observedAt && <p className="text-sm">Reading from {formatObserved(panel.observedAt)}</p>}
        </div>
      </div>
    </section>
  );
}

function formatObserved(iso: string): string {
  // Open-Meteo gives London local time without an offset; the flood feed gives a date.
  const m = iso.match(/T(\d{2}:\d{2})/);
  return m ? `${m[1]} London time` : iso;
}
