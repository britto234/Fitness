import Icon from "./Icon";

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-ink-900">
      <div className="mx-auto max-w-7xl px-5 py-12">
        <div className="flex flex-col items-center justify-between gap-8 md:flex-row md:items-start">
          <div className="max-w-sm text-center md:text-left">
            <a href="#top" className="flex items-center justify-center gap-2 font-display text-lg font-extrabold md:justify-start">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-brand-400 to-accent-500 text-ink-900">
                <Icon name="dumbbell" className="h-5 w-5" />
              </span>
              Fit<span className="text-gradient">Forge</span>
            </a>
            <p className="mt-3 text-sm text-slate-400">
              Train smarter with AI-guided workouts, a built-in coach, and precision
              fitness calculators. Built for lifters who want results.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-10 text-center sm:grid-cols-3 md:text-left">
            <FooterCol
              title="Train"
              links={[
                { label: "Muscle groups", href: "#train" },
                { label: "Programs", href: "#programs" },
                { label: "AI Coach", href: "#coach" },
              ]}
            />
            <FooterCol
              title="Tools"
              links={[
                { label: "BMI", href: "#calculators" },
                { label: "Calories", href: "#calculators" },
                { label: "Macros", href: "#calculators" },
              ]}
            />
            <FooterCol
              title="More"
              links={[
                { label: "Body fat", href: "#calculators" },
                { label: "1RM", href: "#calculators" },
                { label: "Hydration", href: "#calculators" },
              ]}
            />
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/5 pt-6 text-sm text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} FitForge. Built for stronger humans.</p>
          <p className="text-xs">
            Educational guidance only — not medical advice. Consult a professional
            before starting a new program.
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <div>
      <p className="font-display text-sm font-bold text-white">{title}</p>
      <ul className="mt-3 space-y-2">
        {links.map((l) => (
          <li key={l.label}>
            <a href={l.href} className="text-sm text-slate-400 transition hover:text-brand-300">
              {l.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
