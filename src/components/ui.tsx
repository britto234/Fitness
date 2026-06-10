import type { ReactNode } from "react";

export function Field({
  label,
  suffix,
  value,
  onChange,
  min,
  max,
  step,
  placeholder,
}: {
  label: string;
  suffix?: string;
  value: number | "";
  onChange: (v: number | "") => void;
  min?: number;
  max?: number;
  step?: number;
  placeholder?: string;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-400">
        {label}
      </span>
      <div className="flex items-center rounded-xl border border-white/10 bg-ink-900/60 focus-within:border-brand-400/60">
        <input
          type="number"
          inputMode="decimal"
          value={value}
          min={min}
          max={max}
          step={step ?? 1}
          placeholder={placeholder}
          onChange={(e) =>
            onChange(e.target.value === "" ? "" : Number(e.target.value))
          }
          className="w-full bg-transparent px-4 py-2.5 text-white outline-none placeholder:text-slate-600"
        />
        {suffix && (
          <span className="px-3 text-sm font-medium text-slate-400">{suffix}</span>
        )}
      </div>
    </label>
  );
}

export function Segmented<T extends string>({
  options,
  value,
  onChange,
  size = "md",
}: {
  options: { value: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
  size?: "sm" | "md";
}) {
  return (
    <div className="inline-flex rounded-xl border border-white/10 bg-ink-900/60 p-1">
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          onClick={() => onChange(o.value)}
          className={`rounded-lg font-semibold transition ${
            size === "sm" ? "px-3 py-1 text-xs" : "px-4 py-1.5 text-sm"
          } ${
            value === o.value
              ? "bg-gradient-to-r from-brand-500 to-accent-500 text-ink-900"
              : "text-slate-400 hover:text-white"
          }`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

export function ResultCard({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.06] to-white/[0.02] p-6 ${className}`}
    >
      {children}
    </div>
  );
}

export function Stat({
  label,
  value,
  sub,
  color,
}: {
  label: string;
  value: string;
  sub?: string;
  color?: string;
}) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
        {label}
      </p>
      <p
        className="font-display text-3xl font-extrabold"
        style={{ color: color ?? "#fff" }}
      >
        {value}
      </p>
      {sub && <p className="mt-0.5 text-sm text-slate-400">{sub}</p>}
    </div>
  );
}
