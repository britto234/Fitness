import { useState } from "react";
import { muscleGroups } from "../data/exercises";
import Icon from "./Icon";

export default function MuscleGroups({ onAskCoach }: { onAskCoach: (q: string) => void }) {
  const [activeId, setActiveId] = useState(muscleGroups[0].id);
  const active = muscleGroups.find((g) => g.id === activeId) ?? muscleGroups[0];

  return (
    <section id="train" className="mx-auto max-w-7xl px-5 py-20">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-sm font-semibold uppercase tracking-widest text-brand-300">
          Train every muscle
        </p>
        <h2 className="mt-3 font-display text-3xl font-extrabold sm:text-4xl">
          Target the muscles that <span className="text-gradient">matter to you</span>
        </h2>
        <p className="mt-4 text-slate-400">
          Pick a muscle group to see proven exercises, set/rep schemes and what each
          movement targets. Tap “Ask the coach” for a tailored plan.
        </p>
      </div>

      {/* group chips */}
      <div className="no-scrollbar mt-10 flex gap-2 overflow-x-auto pb-2">
        {muscleGroups.map((g) => (
          <button
            key={g.id}
            onClick={() => setActiveId(g.id)}
            className={`shrink-0 rounded-full px-5 py-2 text-sm font-semibold transition ${
              g.id === activeId
                ? "bg-gradient-to-r from-brand-500 to-accent-500 text-ink-900"
                : "border border-white/10 bg-white/5 text-slate-300 hover:bg-white/10"
            }`}
          >
            {g.name}
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-8 overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] lg:grid-cols-2">
        <div className="relative min-h-72">
          <img
            key={active.image}
            src={active.image}
            alt={`Athlete training ${active.name.toLowerCase()} muscles`}
            loading="lazy"
            className="h-full w-full animate-fade-up object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink-900 via-ink-900/30 to-transparent" />
          <div className="absolute bottom-0 left-0 p-6">
            <p className="text-xs font-semibold uppercase tracking-widest text-accent-400">
              {active.tagline}
            </p>
            <h3 className="font-display text-3xl font-extrabold text-white">{active.name}</h3>
          </div>
        </div>

        <div className="p-6 sm:p-8">
          <p className="text-slate-300">{active.description}</p>
          <ul className="mt-6 space-y-3">
            {active.exercises.map((ex) => (
              <li
                key={ex.name}
                className="flex items-center justify-between gap-4 rounded-xl border border-white/5 bg-white/[0.03] px-4 py-3"
              >
                <div className="flex items-center gap-3">
                  <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand-500/15 text-brand-300">
                    <Icon name="dumbbell" className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="font-semibold text-white">{ex.name}</p>
                    <p className="text-xs text-slate-400">{ex.focus}</p>
                  </div>
                </div>
                <span className="shrink-0 rounded-md bg-white/5 px-2.5 py-1 text-xs font-semibold text-slate-200">
                  {ex.sets}
                </span>
              </li>
            ))}
          </ul>

          <button
            onClick={() =>
              onAskCoach(`Give me a complete ${active.name.toLowerCase()} workout`)
            }
            className="mt-6 inline-flex items-center gap-2 rounded-full border border-brand-400/30 bg-brand-500/10 px-5 py-2.5 text-sm font-semibold text-brand-200 transition hover:bg-brand-500/20"
          >
            <Icon name="spark" className="h-4 w-4" />
            Ask the coach about {active.name.toLowerCase()}
          </button>
        </div>
      </div>
    </section>
  );
}
