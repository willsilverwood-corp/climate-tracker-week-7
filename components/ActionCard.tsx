import type { Action } from "@/lib/types";
import { CONDITION_LABELS } from "@/lib/conditions";

export function ActionCard({ action, matched }: { action: Action; matched: boolean }) {
  const tags = action.when.filter((w) => w !== "any");
  return (
    <article className={`warp-slab flex flex-col border-t-4 ${matched ? "border-accent" : "border-line"}`}>
      <div className="flex flex-1 flex-col gap-2 bg-surface p-4">
        <p className="font-mono text-sm font-bold uppercase tracking-wide text-muted">
          {action.category}
          {matched && <span className="ml-2 bg-accent px-1.5 py-0.5 text-paper">For today</span>}
        </p>
        <h3 className="text-xl font-bold leading-snug">{action.title}</h3>
        <p>{action.summary}</p>
        <ul className="ml-5 list-disc space-y-1">
          {action.details.map((d) => <li key={d}>{d}</li>)}
        </ul>
        {tags.length > 0 && (
          <p className="flex flex-wrap gap-1 pt-1 text-sm">
            {tags.map((t) => <span key={t} className="rounded-sm border border-line bg-paper px-1.5 py-0.5">{CONDITION_LABELS[t]}</span>)}
          </p>
        )}
        <div className="mt-auto space-y-1 pt-3 text-muted">
          <p>
            Source:{" "}
            {action.sources.map((s, i) => (
              <span key={s.url}>
                {i > 0 && "; "}
                <a href={s.url} target="_blank" rel="noopener noreferrer" className="text-accent underline underline-offset-2">{s.title}</a>
              </span>
            ))}
          </p>
          <p className="text-sm">Last checked {formatDate(action.verification.lastChecked)}</p>
        </div>
      </div>
    </article>
  );
}

function formatDate(ymd: string): string {
  return new Date(ymd + "T12:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}
