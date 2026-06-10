import Icon from "./Icon";

const heroImg =
  "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=1100&q=80";
const heroImg2 =
  "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=700&q=80";

export default function Hero({ onOpenCoach }: { onOpenCoach: () => void }) {
  return (
    <section
      id="top"
      className="relative overflow-hidden pt-32 pb-20 sm:pt-40"
    >
      {/* background glow */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-24 left-1/4 h-72 w-72 rounded-full bg-brand-500/20 blur-3xl" />
        <div className="absolute top-40 right-10 h-72 w-72 rounded-full bg-accent-500/20 blur-3xl" />
      </div>

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-2">
        <div className="animate-fade-up">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-brand-300">
            <Icon name="spark" className="h-4 w-4" />
            AI-powered training
          </span>
          <h1 className="mt-6 font-display text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
            Train smarter,
            <br />
            <span className="text-gradient">not just harder.</span>
          </h1>
          <p className="mt-6 max-w-lg text-lg text-slate-300">
            Build muscle with proven, science-based workouts for every muscle group,
            dial in your nutrition with precision calculators, and get instant answers
            from your personal AI coach — all in one place.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#train"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-500 to-accent-500 px-7 py-3 text-sm font-semibold text-ink-900 shadow-lg shadow-brand-500/25 transition hover:brightness-110"
            >
              Start training
              <Icon name="arrow" className="h-4 w-4" />
            </a>
            <button
              onClick={onOpenCoach}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-7 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              <Icon name="chat" className="h-4 w-4" />
              Talk to the AI Coach
            </button>
          </div>

          <dl className="mt-12 grid max-w-md grid-cols-3 gap-6">
            {[
              { k: "8", v: "Muscle groups" },
              { k: "7", v: "Smart calculators" },
              { k: "24/7", v: "AI coaching" },
            ].map((s) => (
              <div key={s.v}>
                <dt className="font-display text-3xl font-extrabold text-white">{s.k}</dt>
                <dd className="mt-1 text-sm text-slate-400">{s.v}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative animate-fade-up [animation-delay:120ms]">
          <div className="relative mx-auto max-w-md">
            <img
              src={heroImg}
              alt="Athlete performing a heavy strength-training lift"
              loading="eager"
              className="aspect-[4/5] w-full rounded-3xl object-cover shadow-2xl ring-1 ring-white/10"
            />
            <img
              src={heroImg2}
              alt="Athlete training back muscles with pull exercises"
              loading="lazy"
              className="animate-float-slow absolute -bottom-8 -left-8 hidden w-44 rounded-2xl object-cover shadow-xl ring-1 ring-white/10 sm:block"
            />
            <div className="glass absolute -right-4 top-8 hidden rounded-2xl border border-white/10 p-4 sm:block">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent-500/20 text-accent-400">
                  <Icon name="flame" className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-display text-xl font-bold leading-none text-white">2,480</p>
                  <p className="text-xs text-slate-400">kcal target / day</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
