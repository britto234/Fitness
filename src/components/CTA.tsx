import Icon from "./Icon";

export default function CTA({ onOpenCoach }: { onOpenCoach: () => void }) {
  return (
    <section className="mx-auto max-w-7xl px-5 py-20">
      <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-brand-500/15 via-ink-800 to-accent-500/15 p-10 text-center sm:p-16">
        <div className="pointer-events-none absolute -top-20 left-1/2 h-60 w-60 -translate-x-1/2 rounded-full bg-brand-500/20 blur-3xl" />
        <h2 className="relative font-display text-3xl font-extrabold sm:text-4xl">
          Ready to <span className="text-gradient">forge</span> your best physique?
        </h2>
        <p className="relative mx-auto mt-4 max-w-xl text-slate-300">
          Pick a muscle group, run the numbers, and let your AI coach guide every rep.
          It's all free and right here.
        </p>
        <div className="relative mt-8 flex flex-wrap justify-center gap-4">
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
            Ask the AI Coach
          </button>
        </div>
      </div>
    </section>
  );
}
