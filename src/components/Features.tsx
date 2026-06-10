import Icon, { type IconName } from "./Icon";

const features: { icon: IconName; title: string; body: string }[] = [
  {
    icon: "muscle",
    title: "Workouts for every muscle",
    body: "Curated, science-based exercises for chest, back, legs, shoulders, arms, core, glutes and conditioning.",
  },
  {
    icon: "chat",
    title: "Built-in AI Coach",
    body: "Ask anything — form, nutrition, programming. The coach even crunches your numbers in real time.",
  },
  {
    icon: "calculator",
    title: "Precision calculators",
    body: "BMI, BMR/TDEE, calories, macros, body fat, 1RM and hydration — all validated formulas.",
  },
  {
    icon: "target",
    title: "Goal-based plans",
    body: "Whether you're cutting, maintaining or bulking, get targets tailored to where you want to go.",
  },
];

export default function Features() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-16">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {features.map((f) => (
          <div
            key={f.title}
            className="group rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:-translate-y-1 hover:border-brand-400/40 hover:bg-white/[0.06]"
          >
            <span className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-brand-500/20 to-accent-500/20 text-brand-300 ring-1 ring-white/10">
              <Icon name={f.icon} className="h-6 w-6" />
            </span>
            <h3 className="mt-4 font-display text-lg font-bold text-white">{f.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">{f.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
