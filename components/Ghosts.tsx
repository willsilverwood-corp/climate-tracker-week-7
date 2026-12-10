// Ghosts drifting in the dark behind the page, plus one that floats right
// across the top every so often. Pure decoration: hidden from screen readers,
// never catch clicks, and sit behind every card so they can't cover a reading
// or a piece of advice. Motion stops (and the crossing ghost hides) for
// prefers-reduced-motion.

type Ghost = { left: string; top: string; size: string; drift: string };

const GHOSTS: Ghost[] = [
  { left: "left-[3%]", top: "top-[16%]", size: "w-28 md:w-36", drift: "ghost-drift-a" },
  { left: "left-[80%]", top: "top-[6%]", size: "w-24 md:w-32", drift: "ghost-drift-b" },
  { left: "left-[60%]", top: "top-[52%]", size: "w-32 md:w-48", drift: "ghost-drift-c" },
  { left: "left-[10%]", top: "top-[68%]", size: "w-20 md:w-28", drift: "ghost-drift-b" },
  { left: "left-[38%]", top: "top-[28%]", size: "w-16 md:w-24", drift: "ghost-drift-a" },
  { left: "left-[86%]", top: "top-[78%]", size: "w-20 md:w-32", drift: "ghost-drift-c" },
  { left: "left-[28%]", top: "top-[88%]", size: "w-24 md:w-36", drift: "ghost-drift-a" },
];

export function Ghosts() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {GHOSTS.map((g, i) => (
        <div key={i} className={`absolute ${g.left} ${g.top} ${g.size} ${g.drift}`}>
          <GhostShape className="ghost-glow" />
        </div>
      ))}
      {/* The one that floats right across the top of the page. */}
      <div className="ghost-cross absolute top-[10%] left-0 w-44 md:w-64">
        <div className="ghost-bob">
          <GhostShape className="ghost-glow-strong" />
        </div>
      </div>
    </div>
  );
}

function GhostShape({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 100 150" className={`h-auto w-full ${className}`}>
      {/* A long sheet with a stretched head and a torn, trailing hem. */}
      <path
        className="fill-ink"
        d="M50 3C22 3 9 26 9 54v66l-6 22 13-11 6 15 9-16 7 18 8-17 6 19 6-19 9 16 6-18 8 14 4-17 11 11-6-23V54C91 26 78 3 50 3z"
      />
      {/* Deep, slanted eye sockets with burning pupils. */}
      <path className="fill-void" d="M24 44c6-7 16-6 19 3 2 9-3 19-10 19s-13-12-9-22z" />
      <path className="fill-void" d="M76 44c-6-7-16-6-19 3-2 9 3 19 10 19s13-12 9-22z" />
      <circle className="ghost-eye fill-haunt" cx="34" cy="54" r="3.2" />
      <circle className="ghost-eye fill-haunt" cx="66" cy="54" r="3.2" />
      {/* A long, stretched scream. */}
      <path className="fill-void" d="M50 72c-8 0-11 10-10 22 1 13 5 22 10 22s9-9 10-22c1-12-2-22-10-22z" />
    </svg>
  );
}
