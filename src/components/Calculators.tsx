import { useMemo, useState } from "react";
import Icon, { type IconName } from "./Icon";
import { Field, ResultCard, Segmented, Stat } from "./ui";
import {
  ACTIVITY_FACTORS,
  GOAL_ADJUSTMENTS,
  bmi,
  bmiCategory,
  bmr,
  bodyFatCategory,
  bodyFatNavy,
  calorieTarget,
  idealWeightDevine,
  kgToLb,
  lbToKg,
  macros,
  oneRepMax,
  rmTable,
  round,
  tdee,
  waterIntakeLiters,
  type ActivityLevel,
  type Goal,
  type Sex,
} from "../lib/calculators";

type Unit = "metric" | "imperial";
type Num = number | "";

const num = (v: Num): number => (v === "" ? 0 : v);

/* ---------- shared body-metric inputs ---------- */

function useBody() {
  const [unit, setUnit] = useState<Unit>("metric");
  const [weight, setWeight] = useState<Num>(""); // displayed in chosen unit
  const [heightCm, setHeightCm] = useState<Num>("");
  const [ft, setFt] = useState<Num>("");
  const [inch, setInch] = useState<Num>("");

  const weightKg = unit === "metric" ? num(weight) : lbToKg(num(weight));
  const heightCmValue =
    unit === "metric" ? num(heightCm) : (num(ft) * 12 + num(inch)) * 2.54;

  return {
    unit,
    setUnit,
    weight,
    setWeight,
    heightCm,
    setHeightCm,
    ft,
    setFt,
    inch,
    setInch,
    weightKg,
    heightCmValue,
  };
}

function UnitToggle({ unit, onChange }: { unit: Unit; onChange: (u: Unit) => void }) {
  return (
    <Segmented
      size="sm"
      value={unit}
      onChange={onChange}
      options={[
        { value: "metric", label: "Metric" },
        { value: "imperial", label: "Imperial" },
      ]}
    />
  );
}

function HeightWeight({ body }: { body: ReturnType<typeof useBody> }) {
  const { unit, weight, setWeight, heightCm, setHeightCm, ft, setFt, inch, setInch } = body;
  return (
    <>
      <Field
        label="Weight"
        suffix={unit === "metric" ? "kg" : "lb"}
        value={weight}
        onChange={setWeight}
        placeholder={unit === "metric" ? "75" : "165"}
      />
      {unit === "metric" ? (
        <Field
          label="Height"
          suffix="cm"
          value={heightCm}
          onChange={setHeightCm}
          placeholder="178"
        />
      ) : (
        <div className="grid grid-cols-2 gap-3">
          <Field label="Height" suffix="ft" value={ft} onChange={setFt} placeholder="5" />
          <Field label="&nbsp;" suffix="in" value={inch} onChange={setInch} placeholder="10" />
        </div>
      )}
    </>
  );
}

/* ---------- BMI ---------- */

function BmiCalc() {
  const body = useBody();
  const value = bmi(body.weightKg, body.heightCmValue);
  const ready = body.weightKg > 0 && body.heightCmValue > 0;
  const cat = bmiCategory(value);
  const pct = Math.min(Math.max(((value - 12) / (40 - 12)) * 100, 0), 100);

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="space-y-4">
        <UnitToggle unit={body.unit} onChange={body.setUnit} />
        <HeightWeight body={body} />
      </div>
      <ResultCard>
        {ready ? (
          <>
            <Stat label="Your BMI" value={round(value, 1).toString()} sub={cat.label} color={cat.color} />
            <div className="mt-5 h-2.5 w-full rounded-full bg-gradient-to-r from-sky-400 via-green-400 via-40% to-red-500">
              <div className="relative">
                <span
                  className="absolute -top-1 h-4 w-4 -translate-x-1/2 rounded-full border-2 border-ink-900 bg-white shadow"
                  style={{ left: `${pct}%` }}
                />
              </div>
            </div>
            <div className="mt-3 flex justify-between text-[11px] text-slate-500">
              <span>Under</span>
              <span>Healthy</span>
              <span>Over</span>
              <span>Obese</span>
            </div>
          </>
        ) : (
          <EmptyHint text="Enter your weight and height to see your BMI." />
        )}
      </ResultCard>
    </div>
  );
}

/* ---------- Calories ---------- */

function CaloriesCalc() {
  const body = useBody();
  const [sex, setSex] = useState<Sex>("male");
  const [age, setAge] = useState<Num>("");
  const [activity, setActivity] = useState<ActivityLevel>("moderate");
  const [goal, setGoal] = useState<Goal>("maintain");

  const ready = body.weightKg > 0 && body.heightCmValue > 0 && num(age) > 0;
  const b = bmr(sex, body.weightKg, body.heightCmValue, num(age));
  const maintenance = tdee(b, activity);
  const target = calorieTarget(maintenance, goal);

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-3">
          <UnitToggle unit={body.unit} onChange={body.setUnit} />
          <Segmented
            size="sm"
            value={sex}
            onChange={setSex}
            options={[
              { value: "male", label: "Male" },
              { value: "female", label: "Female" },
            ]}
          />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <HeightWeight body={body} />
        </div>
        <Field label="Age" suffix="yrs" value={age} onChange={setAge} placeholder="30" />
        <div>
          <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-400">
            Activity
          </span>
          <select
            value={activity}
            onChange={(e) => setActivity(e.target.value as ActivityLevel)}
            className="w-full rounded-xl border border-white/10 bg-ink-900/60 px-4 py-2.5 text-white outline-none focus:border-brand-400/60"
          >
            {(Object.keys(ACTIVITY_FACTORS) as ActivityLevel[]).map((k) => (
              <option key={k} value={k} className="bg-ink-800">
                {ACTIVITY_FACTORS[k].label} — {ACTIVITY_FACTORS[k].hint}
              </option>
            ))}
          </select>
        </div>
        <div>
          <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-400">
            Goal
          </span>
          <Segmented
            value={goal}
            onChange={setGoal}
            options={[
              { value: "cut", label: "Lose" },
              { value: "maintain", label: "Maintain" },
              { value: "bulk", label: "Gain" },
            ]}
          />
        </div>
      </div>

      <ResultCard>
        {ready ? (
          <>
            <Stat
              label={`Daily target · ${GOAL_ADJUSTMENTS[goal].label}`}
              value={`${round(target)} kcal`}
              color="#22d3ee"
            />
            <div className="mt-5 grid grid-cols-2 gap-4 border-t border-white/10 pt-4">
              <Stat label="BMR" value={round(b).toString()} sub="kcal at rest" />
              <Stat label="Maintenance" value={round(maintenance).toString()} sub="kcal / day" />
            </div>
            <p className="mt-4 text-xs text-slate-500">
              Mifflin–St Jeor equation × activity factor. Adjust by ~±100 kcal weekly
              based on real progress.
            </p>
          </>
        ) : (
          <EmptyHint text="Add your sex, age, weight, height and activity to estimate calories." />
        )}
      </ResultCard>
    </div>
  );
}

/* ---------- Macros ---------- */

function MacrosCalc() {
  const body = useBody();
  const [calories, setCalories] = useState<Num>("");
  const [goal, setGoal] = useState<Goal>("maintain");

  const ready = body.weightKg > 0 && num(calories) > 0;
  const m = macros(num(calories), body.weightKg, goal);
  const ring = [
    { label: "Protein", g: m.proteinG, kcal: m.proteinKcal, color: "#22d3ee" },
    { label: "Carbs", g: m.carbsG, kcal: m.carbsKcal, color: "#38bdf8" },
    { label: "Fat", g: m.fatG, kcal: m.fatKcal, color: "#f97316" },
  ];
  const total = m.proteinKcal + m.carbsKcal + m.fatKcal || 1;

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="space-y-4">
        <UnitToggle unit={body.unit} onChange={body.setUnit} />
        <Field
          label="Weight"
          suffix={body.unit === "metric" ? "kg" : "lb"}
          value={body.weight}
          onChange={body.setWeight}
          placeholder={body.unit === "metric" ? "75" : "165"}
        />
        <Field
          label="Daily calories"
          suffix="kcal"
          value={calories}
          onChange={setCalories}
          placeholder="2400"
        />
        <div>
          <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-400">
            Goal
          </span>
          <Segmented
            value={goal}
            onChange={setGoal}
            options={[
              { value: "cut", label: "Lose" },
              { value: "maintain", label: "Maintain" },
              { value: "bulk", label: "Gain" },
            ]}
          />
        </div>
      </div>

      <ResultCard>
        {ready ? (
          <>
            <div className="flex h-3 w-full overflow-hidden rounded-full">
              {ring.map((r) => (
                <div
                  key={r.label}
                  style={{ width: `${(r.kcal / total) * 100}%`, background: r.color }}
                />
              ))}
            </div>
            <div className="mt-5 grid grid-cols-3 gap-3">
              {ring.map((r) => (
                <div key={r.label} className="rounded-xl border border-white/10 bg-white/[0.03] p-3 text-center">
                  <span
                    className="mx-auto mb-2 block h-2 w-8 rounded-full"
                    style={{ background: r.color }}
                  />
                  <p className="font-display text-2xl font-extrabold text-white">{r.g}g</p>
                  <p className="text-xs text-slate-400">{r.label}</p>
                </div>
              ))}
            </div>
            <p className="mt-4 text-xs text-slate-500">
              Protein anchored to bodyweight ({goal === "cut" ? "2.2" : goal === "bulk" ? "1.9" : "2.0"} g/kg);
              remaining calories split ~55/45 carbs/fat.
            </p>
          </>
        ) : (
          <EmptyHint text="Enter your weight and daily calories for a macro split." />
        )}
      </ResultCard>
    </div>
  );
}

/* ---------- Body Fat ---------- */

function BodyFatCalc() {
  const [sex, setSex] = useState<Sex>("male");
  const [height, setHeight] = useState<Num>("");
  const [neck, setNeck] = useState<Num>("");
  const [waist, setWaist] = useState<Num>("");
  const [hip, setHip] = useState<Num>("");

  const ready =
    num(height) > 0 &&
    num(neck) > 0 &&
    num(waist) > 0 &&
    (sex === "male" || num(hip) > 0);
  const value = bodyFatNavy(sex, num(height), num(neck), num(waist), num(hip));
  const cat = bodyFatCategory(sex, value);

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="space-y-4">
        <Segmented
          size="sm"
          value={sex}
          onChange={setSex}
          options={[
            { value: "male", label: "Male" },
            { value: "female", label: "Female" },
          ]}
        />
        <div className="grid grid-cols-2 gap-3">
          <Field label="Height" suffix="cm" value={height} onChange={setHeight} placeholder="178" />
          <Field label="Neck" suffix="cm" value={neck} onChange={setNeck} placeholder="38" />
          <Field label="Waist" suffix="cm" value={waist} onChange={setWaist} placeholder="84" />
          {sex === "female" && (
            <Field label="Hip" suffix="cm" value={hip} onChange={setHip} placeholder="96" />
          )}
        </div>
        <p className="text-xs text-slate-500">
          Measure relaxed, in cm. U.S. Navy circumference method.
        </p>
      </div>
      <ResultCard>
        {ready ? (
          <Stat label="Body fat" value={`${round(value, 1)}%`} sub={cat.label} color={cat.color} />
        ) : (
          <EmptyHint text="Enter your measurements to estimate body-fat %." />
        )}
      </ResultCard>
    </div>
  );
}

/* ---------- 1RM ---------- */

function OneRmCalc() {
  const [unit, setUnit] = useState<Unit>("metric");
  const [weight, setWeight] = useState<Num>("");
  const [reps, setReps] = useState<Num>("");
  const ready = num(weight) > 0 && num(reps) > 0 && num(reps) <= 20;
  const orm = oneRepMax(num(weight), num(reps));
  const table = useMemo(() => rmTable(orm), [orm]);
  const u = unit === "metric" ? "kg" : "lb";

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="space-y-4">
        <UnitToggle unit={unit} onChange={setUnit} />
        <Field label="Weight lifted" suffix={u} value={weight} onChange={setWeight} placeholder="100" />
        <Field label="Reps performed" suffix="reps" value={reps} onChange={setReps} placeholder="5" min={1} max={20} />
        <p className="text-xs text-slate-500">Epley formula. Most accurate at ≤ 10 reps.</p>
      </div>
      <ResultCard>
        {ready ? (
          <>
            <Stat label="Estimated 1RM" value={`${round(orm)} ${u}`} color="#f97316" />
            <div className="no-scrollbar mt-4 max-h-44 overflow-y-auto rounded-xl border border-white/10">
              <table className="w-full text-sm">
                <thead className="sticky top-0 bg-ink-800/90 text-left text-xs uppercase text-slate-400">
                  <tr>
                    <th className="px-3 py-2">%1RM</th>
                    <th className="px-3 py-2">Weight</th>
                    <th className="px-3 py-2">Reps</th>
                  </tr>
                </thead>
                <tbody>
                  {table.map((r) => (
                    <tr key={r.pct} className="border-t border-white/5">
                      <td className="px-3 py-1.5 font-semibold text-brand-300">{r.pct}%</td>
                      <td className="px-3 py-1.5 text-white">
                        {r.weight} {u}
                      </td>
                      <td className="px-3 py-1.5 text-slate-400">{r.reps}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        ) : (
          <EmptyHint text="Enter the weight and reps of a recent set (1–20 reps)." />
        )}
      </ResultCard>
    </div>
  );
}

/* ---------- Water ---------- */

function WaterCalc() {
  const [unit, setUnit] = useState<Unit>("metric");
  const [weight, setWeight] = useState<Num>("");
  const [minutes, setMinutes] = useState<Num>("");
  const weightKg = unit === "metric" ? num(weight) : lbToKg(num(weight));
  const ready = weightKg > 0;
  const liters = waterIntakeLiters(weightKg, num(minutes));

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="space-y-4">
        <UnitToggle unit={unit} onChange={setUnit} />
        <Field
          label="Weight"
          suffix={unit === "metric" ? "kg" : "lb"}
          value={weight}
          onChange={setWeight}
          placeholder={unit === "metric" ? "75" : "165"}
        />
        <Field
          label="Training today"
          suffix="min"
          value={minutes}
          onChange={setMinutes}
          placeholder="60"
        />
      </div>
      <ResultCard>
        {ready ? (
          <>
            <Stat label="Daily water target" value={`${round(liters, 1)} L`} color="#38bdf8" />
            <p className="mt-2 text-sm text-slate-400">≈ {Math.round(liters / 0.25)} glasses (250 ml)</p>
            <p className="mt-4 text-xs text-slate-500">
              ~35 ml/kg baseline + extra for training. Drink more in heat.
            </p>
          </>
        ) : (
          <EmptyHint text="Enter your weight to get a hydration target." />
        )}
      </ResultCard>
    </div>
  );
}

/* ---------- Ideal Weight ---------- */

function IdealWeightCalc() {
  const [sex, setSex] = useState<Sex>("male");
  const [unit, setUnit] = useState<Unit>("metric");
  const [heightCm, setHeightCm] = useState<Num>("");
  const [ft, setFt] = useState<Num>("");
  const [inch, setInch] = useState<Num>("");
  const h = unit === "metric" ? num(heightCm) : (num(ft) * 12 + num(inch)) * 2.54;
  const ready = h > 0;
  const idealKg = idealWeightDevine(sex, h);
  const display = unit === "metric" ? `${round(idealKg, 1)} kg` : `${round(kgToLb(idealKg))} lb`;

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="space-y-4">
        <div className="flex flex-wrap gap-3">
          <UnitToggle unit={unit} onChange={setUnit} />
          <Segmented
            size="sm"
            value={sex}
            onChange={setSex}
            options={[
              { value: "male", label: "Male" },
              { value: "female", label: "Female" },
            ]}
          />
        </div>
        {unit === "metric" ? (
          <Field label="Height" suffix="cm" value={heightCm} onChange={setHeightCm} placeholder="178" />
        ) : (
          <div className="grid grid-cols-2 gap-3">
            <Field label="Height" suffix="ft" value={ft} onChange={setFt} placeholder="5" />
            <Field label="&nbsp;" suffix="in" value={inch} onChange={setInch} placeholder="10" />
          </div>
        )}
      </div>
      <ResultCard>
        {ready ? (
          <>
            <Stat label="Reference ideal weight" value={display} color="#22d3ee" />
            <p className="mt-4 text-xs text-slate-500">
              Devine formula — a population reference, not a target. If you lift, muscle
              mass means a healthy weight can be higher.
            </p>
          </>
        ) : (
          <EmptyHint text="Enter your height for a reference ideal weight." />
        )}
      </ResultCard>
    </div>
  );
}

function EmptyHint({ text }: { text: string }) {
  return (
    <div className="flex h-full min-h-32 flex-col items-center justify-center text-center">
      <span className="grid h-12 w-12 place-items-center rounded-xl bg-white/5 text-slate-500">
        <Icon name="calculator" className="h-6 w-6" />
      </span>
      <p className="mt-3 max-w-xs text-sm text-slate-400">{text}</p>
    </div>
  );
}

/* ---------- container ---------- */

const tabs: { id: string; label: string; icon: IconName; el: ReactNodeFn }[] = [
  { id: "bmi", label: "BMI", icon: "scale", el: () => <BmiCalc /> },
  { id: "calories", label: "Calories", icon: "flame", el: () => <CaloriesCalc /> },
  { id: "macros", label: "Macros", icon: "target", el: () => <MacrosCalc /> },
  { id: "bodyfat", label: "Body Fat", icon: "heart", el: () => <BodyFatCalc /> },
  { id: "1rm", label: "1RM", icon: "dumbbell", el: () => <OneRmCalc /> },
  { id: "water", label: "Water", icon: "water", el: () => <WaterCalc /> },
  { id: "ideal", label: "Ideal Weight", icon: "bolt", el: () => <IdealWeightCalc /> },
];

type ReactNodeFn = () => React.ReactElement;

export default function Calculators() {
  const [active, setActive] = useState(tabs[0].id);
  const current = tabs.find((t) => t.id === active) ?? tabs[0];

  return (
    <section id="calculators" className="mx-auto max-w-7xl px-5 py-20">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-sm font-semibold uppercase tracking-widest text-brand-300">
          Precision tools
        </p>
        <h2 className="mt-3 font-display text-3xl font-extrabold sm:text-4xl">
          Fitness <span className="text-gradient">calculators</span>
        </h2>
        <p className="mt-4 text-slate-400">
          Seven science-based calculators to plan your training and nutrition. Switch
          between metric and imperial on each tool.
        </p>
      </div>

      <div className="mt-10 overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03]">
        <div className="no-scrollbar flex gap-1 overflow-x-auto border-b border-white/10 p-2">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setActive(t.id)}
              className={`flex shrink-0 items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
                t.id === active
                  ? "bg-gradient-to-r from-brand-500 to-accent-500 text-ink-900"
                  : "text-slate-400 hover:bg-white/5 hover:text-white"
              }`}
            >
              <Icon name={t.icon} className="h-4 w-4" />
              {t.label}
            </button>
          ))}
        </div>
        <div className="p-6 sm:p-8">
          <div key={current.id} className="animate-fade-up">
            {current.el()}
          </div>
        </div>
      </div>
    </section>
  );
}
