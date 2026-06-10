import Icon, { type IconName } from "./Icon";

const img = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=700&q=80`;

const programs: {
  title: string;
  level: string;
  weeks: string;
  days: string;
  image: string;
  icon: IconName;
  points: string[];
}[] = [
  {
    title: "Foundation Strength",
    level: "Beginner",
    weeks: "8 weeks",
    days: "3 days / week",
    image: img("photo-1581009146145-b5ef050c2e1e"),
    icon: "target",
    points: ["Full-body compounds", "Master the basics", "Build the habit"],
  },
  {
    title: "Hypertrophy Builder",
    level: "Intermediate",
    weeks: "12 weeks",
    days: "5 days / week",
    image: img("photo-1532384748853-8f54a8f476e2"),
    icon: "muscle",
    points: ["Push / Pull / Legs", "High-volume growth", "Progressive overload"],
  },
  {
    title: "Lean & Conditioned",
    level: "All levels",
    weeks: "6 weeks",
    days: "4 days / week",
    image: img("photo-1517836357463-d25dfeac3438"),
    icon: "flame",
    points: ["Strength + cardio", "Fat-loss focus", "Metabolic finishers"],
  },
];

export default function Programs({ onAskCoach }: { onAskCoach: (q: string) => void }) {
  return (
    <section id="programs" className="border-y border-white/5 bg-white/[0.02] py-20">
      <div className="mx-auto max-w-7xl px-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-xl">
            <p className="text-sm font-semibold uppercase tracking-widest text-brand-300">
              Programs
            </p>
            <h2 className="mt-3 font-display text-3xl font-extrabold sm:text-4xl">
              Structured plans for <span className="text-gradient">every goal</span>
            </h2>
          </div>
          <button
            onClick={() => onAskCoach("Build me a weekly training split")}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10"
          >
            <Icon name="spark" className="h-4 w-4" />
            Get a custom plan
          </button>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {programs.map((p) => (
            <article
              key={p.title}
              className="group overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] transition hover:-translate-y-1 hover:border-brand-400/40"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={p.image}
                  alt={`${p.title} training program`}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-900 to-transparent" />
                <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-ink-900/70 px-3 py-1 text-xs font-semibold text-brand-200 ring-1 ring-white/10">
                  <Icon name={p.icon} className="h-3.5 w-3.5" />
                  {p.level}
                </span>
              </div>
              <div className="p-6">
                <h3 className="font-display text-xl font-bold text-white">{p.title}</h3>
                <p className="mt-1 text-sm text-slate-400">
                  {p.weeks} · {p.days}
                </p>
                <ul className="mt-4 space-y-2">
                  {p.points.map((pt) => (
                    <li key={pt} className="flex items-center gap-2 text-sm text-slate-300">
                      <Icon name="check" className="h-4 w-4 text-brand-400" />
                      {pt}
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => onAskCoach(`Tell me about the ${p.title} program`)}
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-white/5 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  Explore program
                  <Icon name="arrow" className="h-4 w-4" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
