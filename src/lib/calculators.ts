// Pure, well-tested fitness calculation helpers.
// All functions take plain numbers in metric units unless noted, and never throw
// on valid numeric input.

export type Sex = "male" | "female";

export type ActivityLevel =
  | "sedentary"
  | "light"
  | "moderate"
  | "active"
  | "athlete";

export const ACTIVITY_FACTORS: Record<
  ActivityLevel,
  { factor: number; label: string; hint: string }
> = {
  sedentary: { factor: 1.2, label: "Sedentary", hint: "Little or no exercise" },
  light: { factor: 1.375, label: "Light", hint: "1–3 workouts / week" },
  moderate: { factor: 1.55, label: "Moderate", hint: "3–5 workouts / week" },
  active: { factor: 1.725, label: "Active", hint: "6–7 workouts / week" },
  athlete: { factor: 1.9, label: "Athlete", hint: "Hard training / physical job" },
};

export type Goal = "cut" | "maintain" | "bulk";

export const GOAL_ADJUSTMENTS: Record<
  Goal,
  { delta: number; label: string }
> = {
  cut: { delta: -0.2, label: "Lose fat" },
  maintain: { delta: 0, label: "Maintain" },
  bulk: { delta: 0.12, label: "Build muscle" },
};

/** Body Mass Index. weightKg in kg, heightCm in cm. */
export function bmi(weightKg: number, heightCm: number): number {
  const h = heightCm / 100;
  if (h <= 0) return 0;
  return weightKg / (h * h);
}

export interface BmiCategory {
  label: string;
  color: string;
}

export function bmiCategory(value: number): BmiCategory {
  if (value < 18.5) return { label: "Underweight", color: "#38bdf8" };
  if (value < 25) return { label: "Healthy", color: "#22c55e" };
  if (value < 30) return { label: "Overweight", color: "#f59e0b" };
  return { label: "Obese", color: "#ef4444" };
}

/** Basal Metabolic Rate via Mifflin–St Jeor (kcal/day). */
export function bmr(
  sex: Sex,
  weightKg: number,
  heightCm: number,
  ageYears: number
): number {
  const base = 10 * weightKg + 6.25 * heightCm - 5 * ageYears;
  return sex === "male" ? base + 5 : base - 161;
}

/** Total Daily Energy Expenditure (kcal/day). */
export function tdee(bmrValue: number, activity: ActivityLevel): number {
  return bmrValue * ACTIVITY_FACTORS[activity].factor;
}

/** Calorie target for a goal, derived from TDEE. */
export function calorieTarget(tdeeValue: number, goal: Goal): number {
  return tdeeValue * (1 + GOAL_ADJUSTMENTS[goal].delta);
}

export interface Macros {
  proteinG: number;
  carbsG: number;
  fatG: number;
  proteinKcal: number;
  carbsKcal: number;
  fatKcal: number;
}

/**
 * Macro split. Protein is anchored to body weight (g/kg) which is more accurate
 * than a flat percentage; remaining calories split ~55/45 carbs/fat.
 */
export function macros(
  calories: number,
  weightKg: number,
  goal: Goal
): Macros {
  const proteinPerKg = goal === "cut" ? 2.2 : goal === "bulk" ? 1.9 : 2.0;
  const proteinG = Math.round(weightKg * proteinPerKg);
  const proteinKcal = proteinG * 4;
  const remaining = Math.max(calories - proteinKcal, 0);
  const carbsKcal = remaining * 0.55;
  const fatKcal = remaining * 0.45;
  return {
    proteinG,
    carbsG: Math.round(carbsKcal / 4),
    fatG: Math.round(fatKcal / 9),
    proteinKcal: Math.round(proteinKcal),
    carbsKcal: Math.round(carbsKcal),
    fatKcal: Math.round(fatKcal),
  };
}

/**
 * Body fat % via the U.S. Navy method. Measurements in cm.
 * Women require hip; men can pass 0.
 */
export function bodyFatNavy(
  sex: Sex,
  heightCm: number,
  neckCm: number,
  waistCm: number,
  hipCm: number
): number {
  if (heightCm <= 0 || neckCm <= 0 || waistCm <= 0) return 0;
  if (sex === "male") {
    const v =
      495 /
        (1.0324 -
          0.19077 * Math.log10(waistCm - neckCm) +
          0.15456 * Math.log10(heightCm)) -
      450;
    return clamp(v, 2, 60);
  }
  if (hipCm <= 0) return 0;
  const v =
    495 /
      (1.29579 -
        0.35004 * Math.log10(waistCm + hipCm - neckCm) +
        0.221 * Math.log10(heightCm)) -
    450;
  return clamp(v, 5, 65);
}

export function bodyFatCategory(sex: Sex, value: number): BmiCategory {
  // Rough ACE-style ranges.
  if (sex === "male") {
    if (value < 6) return { label: "Essential", color: "#38bdf8" };
    if (value < 14) return { label: "Athletic", color: "#22c55e" };
    if (value < 18) return { label: "Fitness", color: "#22c55e" };
    if (value < 25) return { label: "Average", color: "#f59e0b" };
    return { label: "High", color: "#ef4444" };
  }
  if (value < 14) return { label: "Essential", color: "#38bdf8" };
  if (value < 21) return { label: "Athletic", color: "#22c55e" };
  if (value < 25) return { label: "Fitness", color: "#22c55e" };
  if (value < 32) return { label: "Average", color: "#f59e0b" };
  return { label: "High", color: "#ef4444" };
}

/** Estimated one-rep max (Epley). weight x reps. */
export function oneRepMax(weight: number, reps: number): number {
  if (reps <= 0) return 0;
  if (reps === 1) return weight;
  return weight * (1 + reps / 30);
}

/** Percentage-of-1RM table for programming. */
export function rmTable(orm: number): { pct: number; weight: number; reps: string }[] {
  const rows: { pct: number; reps: string }[] = [
    { pct: 100, reps: "1" },
    { pct: 95, reps: "2" },
    { pct: 90, reps: "3–4" },
    { pct: 85, reps: "5–6" },
    { pct: 80, reps: "7–8" },
    { pct: 75, reps: "9–10" },
    { pct: 70, reps: "11–12" },
    { pct: 65, reps: "13–15" },
  ];
  return rows.map((r) => ({
    pct: r.pct,
    weight: Math.round((orm * r.pct) / 100),
    reps: r.reps,
  }));
}

/** Daily water target in liters. Baseline 35 ml/kg + training bonus. */
export function waterIntakeLiters(
  weightKg: number,
  trainingMinutes: number
): number {
  const base = (weightKg * 35) / 1000;
  const trainingBonus = (trainingMinutes / 30) * 0.35;
  return base + trainingBonus;
}

/** Ideal body weight (kg) via the Devine formula. */
export function idealWeightDevine(sex: Sex, heightCm: number): number {
  const inchesOver5ft = Math.max(heightCm / 2.54 - 60, 0);
  const base = sex === "male" ? 50 : 45.5;
  return base + 2.3 * inchesOver5ft;
}

// ---- unit helpers ----

export function lbToKg(lb: number): number {
  return lb * 0.45359237;
}
export function kgToLb(kg: number): number {
  return kg / 0.45359237;
}
export function inToCm(inch: number): number {
  return inch * 2.54;
}
export function ftInToCm(feet: number, inches: number): number {
  return (feet * 12 + inches) * 2.54;
}

export function clamp(v: number, min: number, max: number): number {
  return Math.min(Math.max(v, min), max);
}

export function round(v: number, decimals = 0): number {
  const f = 10 ** decimals;
  return Math.round(v * f) / f;
}
