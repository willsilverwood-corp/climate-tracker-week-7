// Pale ghosts drifting behind the page. Pure decoration: hidden from screen
// readers, never catch clicks, and sit behind every card so they can't cover
// a reading or a piece of advice. Motion stops for prefers-reduced-motion.

type Ghost = { left: string; top: string; size: string; drift: string };

const GHOSTS: Ghost[] = [
  { left: "left-[4%]", top: "top-[18%]", size: "w-24 md:w-32", drift: "ghost-drift-a" },
  { left: "left-[78%]", top: "top-[8%]", size: "w-20 md:w-28", drift: "ghost-drift-b" },
  { left: "left-[62%]", top: "top-[55%]", size: "w-28 md:w-40", drift: "ghost-drift-c" },
  { left: "left-[12%]", top: "top-[70%]", size: "w-16 md:w-24", drift: "ghost-drift-b" },
  { left: "left-[40%]", top: "top-[30%]", size: "w-14 md:w-20", drift: "ghost-drift-a" },
];

export function Ghosts() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {GHOSTS.map((g, i) => (
        <div key={i} className={`absolute ${g.left} ${g.top} ${g.size} ${g.drift}`}>
          <GhostShape />
        </div>
      ))}
    </div>
  );
}

function GhostShape() {
  return (
    <svg viewBox="0 0 100 130" className="ghost-glow h-auto w-full">
      {/* Body: a sheet with a rounded head and a ragged, wavering hem. */}
      <path
        className="fill-ink"
        d="M50 4C24 4 10 24 10 50v62c0 6 6 8 10 3l8-9 8 11c3 4 7 4 10 0l4-6 4 6c3 4 7 4 10 0l8-11 8 9c4 5 10 3 10-3V50C90 24 76 4 50 4z"
      />
      {/* Hollow eyes and a long, open mouth. */}
      <ellipse className="fill-paper" cx="36" cy="46" rx="7" ry="11" />
      <ellipse className="fill-paper" cx="64" cy="46" rx="7" ry="11" />
      <ellipse className="fill-paper" cx="50" cy="76" rx="6" ry="12" />
    </svg>
  );
}
