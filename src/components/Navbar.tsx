import { useEffect, useState } from "react";
import Icon from "./Icon";

const links = [
  { href: "#train", label: "Train" },
  { href: "#programs", label: "Programs" },
  { href: "#calculators", label: "Calculators" },
  { href: "#coach", label: "AI Coach" },
];

export default function Navbar({ onOpenCoach }: { onOpenCoach: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled ? "glass border-b border-white/5 py-2" : "py-4"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5">
        <a href="#top" className="flex items-center gap-2 font-display text-lg font-extrabold">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-brand-400 to-accent-500 text-ink-900">
            <Icon name="dumbbell" className="h-5 w-5" />
          </span>
          Fit<span className="text-gradient">Forge</span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-slate-300 transition hover:text-white"
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="hidden md:block">
          <button
            onClick={onOpenCoach}
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-500 to-accent-500 px-5 py-2 text-sm font-semibold text-ink-900 shadow-lg shadow-brand-500/20 transition hover:brightness-110"
          >
            <Icon name="spark" className="h-4 w-4" />
            Ask the AI Coach
          </button>
        </div>

        <button
          className="grid h-10 w-10 place-items-center rounded-lg border border-white/10 text-slate-200 md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          <Icon name={open ? "close" : "menu"} className="h-5 w-5" />
        </button>
      </nav>

      {open && (
        <div className="glass mx-4 mt-2 rounded-2xl border border-white/10 p-4 md:hidden">
          <div className="flex flex-col gap-1">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-200 hover:bg-white/5"
              >
                {l.label}
              </a>
            ))}
            <button
              onClick={() => {
                setOpen(false);
                onOpenCoach();
              }}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-brand-500 to-accent-500 px-5 py-2 text-sm font-semibold text-ink-900"
            >
              <Icon name="spark" className="h-4 w-4" />
              Ask the AI Coach
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
