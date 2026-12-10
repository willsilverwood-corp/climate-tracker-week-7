import Link from "next/link";

export function SiteHeader({ current }: { current: "home" | "checked" }) {
  const link = (href: string, label: string, active: boolean) => (
    <Link
      href={href}
      className={`border-b-4 px-3 py-3 font-semibold text-ink hover:border-ink ${active ? "border-accent" : "border-transparent"}`}
    >
      {label}
    </Link>
  );
  return (
    <header className="warp-bar mb-4">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-6 px-4">
        <Link href="/" className="py-3 font-heading text-xl font-bold uppercase tracking-wider text-ink">
          London Climate Tracker
        </Link>
        <nav className="flex">
          {link("/", "Today", current === "home")}
          {link("/how-its-checked", "How it's checked", current === "checked")}
        </nav>
      </div>
    </header>
  );
}
