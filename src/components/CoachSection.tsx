import Icon from "./Icon";

const prompts = [
  "How much protein should I eat to build muscle?",
  "Give me a complete back workout",
  "I'm 80kg and 180cm — what's my BMI?",
  "Build me a 4 day training split",
  "100kg for 5 reps — what's my 1RM?",
  "How do I lose fat without losing muscle?",
];

export default function CoachSection({ onAskCoach }: { onAskCoach: (q: string) => void }) {
  return (
    <section id="coach" className="border-y border-white/5 bg-white/[0.02] py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-2">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-brand-300">
            <Icon name="chat" className="h-4 w-4" />
            Your AI Coach
          </span>
          <h2 className="mt-5 font-display text-3xl font-extrabold sm:text-4xl">
            A coach in your pocket, <span className="text-gradient">24/7</span>
          </h2>
          <p className="mt-4 max-w-lg text-slate-300">
            Ask anything about training, form or nutrition. The coach understands your
            numbers — tell it your weight, height or lifts and it calculates real
            answers instantly. No sign-up, no waiting.
          </p>

          <ul className="mt-6 space-y-3">
            {[
              "Personalised calorie, macro & protein targets",
              "Exercise recommendations for any muscle group",
              "Estimates your 1RM and training percentages",
              "Custom weekly splits for your schedule",
            ].map((f) => (
              <li key={f} className="flex items-center gap-3 text-slate-200">
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand-500/15 text-brand-300">
                  <Icon name="check" className="h-4 w-4" />
                </span>
                {f}
              </li>
            ))}
          </ul>

          <button
            onClick={() => onAskCoach("")}
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-500 to-accent-500 px-7 py-3 text-sm font-semibold text-ink-900 shadow-lg shadow-brand-500/25 transition hover:brightness-110"
          >
            <Icon name="spark" className="h-4 w-4" />
            Open the AI Coach
          </button>
        </div>

        <div className="rounded-3xl border border-white/10 bg-ink-800/60 p-6">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
            Try asking
          </p>
          <div className="mt-4 grid gap-3">
            {prompts.map((p) => (
              <button
                key={p}
                onClick={() => onAskCoach(p)}
                className="group flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-left text-sm text-slate-200 transition hover:border-brand-400/40 hover:bg-white/[0.06]"
              >
                <span className="flex items-center gap-3">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-gradient-to-br from-brand-500/20 to-accent-500/20 text-brand-300">
                    <Icon name="chat" className="h-4 w-4" />
                  </span>
                  {p}
                </span>
                <Icon
                  name="arrow"
                  className="h-4 w-4 shrink-0 text-slate-500 transition group-hover:translate-x-0.5 group-hover:text-brand-300"
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
