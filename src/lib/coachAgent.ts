// FitForge AI Coach — a lightweight, dependency-free conversational agent.
//
// It is more than a keyword matcher: it extracts metrics (weight, height, age,
// sex, reps) from free text and runs the real calculator functions so it can
// give personalised, numeric answers. When information is missing it asks for
// exactly what it needs.

import {
  bmi,
  bmiCategory,
  bmr,
  calorieTarget,
  macros,
  oneRepMax,
  round,
  tdee,
  waterIntakeLiters,
  type Sex,
} from "./calculators";
import { muscleGroups } from "../data/exercises";

export interface AgentReply {
  text: string;
  suggestions?: string[];
}

interface Metrics {
  weightKg?: number;
  heightCm?: number;
  age?: number;
  sex?: Sex;
  reps?: number;
}

const DEFAULT_SUGGESTIONS = [
  "Calculate my BMI",
  "How much protein should I eat?",
  "Best chest exercises",
  "Build me a weekly split",
];

function lc(s: string): string {
  return s.toLowerCase();
}

function has(text: string, ...words: string[]): boolean {
  return words.some((w) => text.includes(w));
}

/** Extract numeric body metrics from a free-text message. */
export function extractMetrics(text: string): Metrics {
  const t = lc(text);
  const m: Metrics = {};

  // weight
  const wKg = t.match(/(\d{2,3}(?:\.\d+)?)\s?(kg|kilo|kilos|kilograms)/);
  const wLb = t.match(/(\d{2,3}(?:\.\d+)?)\s?(lb|lbs|pound|pounds)/);
  if (wKg) m.weightKg = parseFloat(wKg[1]);
  else if (wLb) m.weightKg = round(parseFloat(wLb[1]) * 0.45359237, 1);

  // height — cm, meters, or feet/inches
  const hCm = t.match(/(\d{2,3})\s?(cm|centimet)/);
  const hM = t.match(/(\d\.\d{1,2})\s?(m|meter|metre)\b/);
  const hFt = t.match(/(\d)\s?(?:'|ft|feet|foot)\s?(\d{1,2})?/);
  if (hCm) m.heightCm = parseFloat(hCm[1]);
  else if (hM) m.heightCm = round(parseFloat(hM[1]) * 100, 1);
  else if (hFt) {
    const ft = parseInt(hFt[1], 10);
    const inch = hFt[2] ? parseInt(hFt[2], 10) : 0;
    m.heightCm = round((ft * 12 + inch) * 2.54, 1);
  }

  // age
  const age = t.match(/(\d{1,2})\s?(?:years?|yrs?|yo|year[- ]old|y\/o)/);
  if (age) m.age = parseInt(age[1], 10);

  // sex
  if (/\b(male|man|men|guy|boy|m)\b/.test(t) && !/\bfe(male)?\b|woman|women/.test(t))
    m.sex = "male";
  if (/\b(female|woman|women|girl|f)\b/.test(t)) m.sex = "female";

  // reps (for 1RM)
  const reps = t.match(/(\d{1,2})\s?(?:reps?|times|x)\b/);
  if (reps) m.reps = parseInt(reps[1], 10);

  return m;
}

function findMuscleGroup(text: string) {
  const t = lc(text);
  const aliases: Record<string, string[]> = {
    chest: ["chest", "pec", "bench"],
    back: ["back", "lat", "pull up", "pull-up", "row"],
    legs: ["leg", "quad", "squat", "hamstring", "calf", "calves"],
    shoulders: ["shoulder", "delt", "overhead press"],
    arms: ["arm", "bicep", "tricep", "curl"],
    core: ["core", "ab", "abs", "six pack", "six-pack", "oblique"],
    glutes: ["glute", "butt", "booty", "hip thrust"],
    conditioning: ["cardio", "conditioning", "endurance", "hiit"],
  };
  for (const g of muscleGroups) {
    const keys = aliases[g.id] ?? [g.id];
    if (keys.some((k) => t.includes(k))) return g;
  }
  return undefined;
}

function exercisesReply(group: ReturnType<typeof findMuscleGroup>): AgentReply {
  if (!group) return fallback();
  const lines = group.exercises
    .map((e) => `• ${e.name} — ${e.sets} (${e.focus})`)
    .join("\n");
  return {
    text: `Here's a solid ${group.name.toLowerCase()} session 💪\n\n${lines}\n\nRest 90–120s on compounds, 45–60s on isolation. Progress the weight when you hit the top of the rep range with good form.`,
    suggestions: ["Build me a weekly split", "How much protein?", "Best back exercises"],
  };
}

function bmiReply(m: Metrics): AgentReply {
  if (m.weightKg && m.heightCm) {
    const value = bmi(m.weightKg, m.heightCm);
    const cat = bmiCategory(value);
    return {
      text: `Your BMI is ${round(value, 1)} — ${cat.label}.\n\nBMI is a quick screen, not the whole story (it ignores muscle mass). If you lift, body-fat % is a better gauge. Want me to estimate your daily calories next?`,
      suggestions: ["Calculate my calories", "Estimate body fat", "How much protein?"],
    };
  }
  return {
    text: "I can calculate that. Tell me your weight and height — e.g. \"I'm 80kg and 180cm\" (or \"175 lb, 5'10\").",
    suggestions: ["I'm 80kg and 180cm", "Open the calculators"],
  };
}

function calorieReply(m: Metrics): AgentReply {
  if (m.weightKg && m.heightCm && m.age && m.sex) {
    const b = bmr(m.sex, m.weightKg, m.heightCm, m.age);
    const maintenance = tdee(b, "moderate");
    const cut = calorieTarget(maintenance, "cut");
    const bulk = calorieTarget(maintenance, "bulk");
    return {
      text: `Based on your stats (moderate activity):\n\n• Maintenance: ~${round(maintenance)} kcal/day\n• Fat loss: ~${round(cut)} kcal/day\n• Muscle gain: ~${round(bulk)} kcal/day\n\nAdjust activity in the calculator for a tighter number. Want a macro breakdown?`,
      suggestions: ["Give me my macros", "How much protein?", "Build me a split"],
    };
  }
  const need: string[] = [];
  if (!m.sex) need.push("sex");
  if (!m.age) need.push("age");
  if (!m.weightKg) need.push("weight");
  if (!m.heightCm) need.push("height");
  return {
    text: `To estimate your calories I need your ${need.join(
      ", "
    )}. Try: "Male, 30 years, 80kg, 180cm". Or open the Calculators for sliders and activity levels.`,
    suggestions: ["Male, 30, 80kg, 180cm", "Open the calculators"],
  };
}

function macroReply(m: Metrics): AgentReply {
  if (m.weightKg && m.heightCm && m.age && m.sex) {
    const b = bmr(m.sex, m.weightKg, m.heightCm, m.age);
    const cals = calorieTarget(tdee(b, "moderate"), "maintain");
    const mac = macros(cals, m.weightKg, "maintain");
    return {
      text: `At ~${round(cals)} kcal to maintain:\n\n• Protein: ${mac.proteinG} g\n• Carbs: ${mac.carbsG} g\n• Fat: ${mac.fatG} g\n\nProtein is anchored to ~2 g/kg of bodyweight — the most important macro for keeping/building muscle.`,
      suggestions: ["How much water?", "Best foods for protein", "Build me a split"],
    };
  }
  if (m.weightKg) {
    return {
      text: `Start with protein: aim for ~${Math.round(
        m.weightKg * 2
      )} g/day (about 2 g/kg). Fill the rest with carbs around training and healthy fats. Tell me your sex, age and height for a full calorie + macro split.`,
      suggestions: ["Male, 30, 80kg, 180cm", "Open the calculators"],
    };
  }
  return {
    text: "Give me your sex, age, weight and height and I'll split your protein, carbs and fat. e.g. \"Female, 28, 65kg, 168cm\".",
    suggestions: ["Open the calculators", "How much protein?"],
  };
}

function proteinReply(m: Metrics): AgentReply {
  if (m.weightKg) {
    const low = Math.round(m.weightKg * 1.6);
    const high = Math.round(m.weightKg * 2.2);
    return {
      text: `For muscle, aim for ${low}–${high} g of protein per day (1.6–2.2 g/kg). Spread it across 3–5 meals of ~30–40 g. Great sources: chicken, eggs, Greek yogurt, fish, lean beef, tofu, whey.`,
      suggestions: ["Give me my macros", "How much water?", "Best chest exercises"],
    };
  }
  return {
    text: "Aim for roughly 1.6–2.2 g of protein per kg of bodyweight per day. Tell me your weight (e.g. \"75kg\") and I'll give you an exact target.",
    suggestions: ["I weigh 75kg", "Open the calculators"],
  };
}

function waterReply(m: Metrics): AgentReply {
  if (m.weightKg) {
    const liters = waterIntakeLiters(m.weightKg, 45);
    return {
      text: `Target about ${round(liters, 1)} L/day (≈ ${Math.round(
        m.weightKg * 35
      )} ml baseline + extra for ~45 min training). Add more in heat or long sessions. Pale-yellow urine = well hydrated.`,
      suggestions: ["How much protein?", "Give me my macros"],
    };
  }
  return {
    text: "A good rule is ~35 ml per kg of bodyweight, plus ~350 ml per 30 min of training. Tell me your weight and I'll give you a number.",
    suggestions: ["I weigh 75kg", "Open the calculators"],
  };
}

function ormReply(m: Metrics, text: string): AgentReply {
  const weightMatch = lc(text).match(/(\d{2,3}(?:\.\d+)?)\s?(kg|lb|lbs|pounds)?/);
  const weight = weightMatch ? parseFloat(weightMatch[1]) : m.weightKg;
  if (weight && m.reps) {
    const orm = oneRepMax(weight, m.reps);
    return {
      text: `Estimated 1RM: ~${round(orm)} (from ${weight} × ${m.reps}).\n\nTraining percentages:\n• Strength: 5×5 @ ${round(orm * 0.8)}\n• Hypertrophy: 3×10 @ ${round(orm * 0.7)}\n• Power: 5×3 @ ${round(orm * 0.85)}`,
      suggestions: ["Build me a split", "Best chest exercises"],
    };
  }
  return {
    text: "I can estimate your 1-rep max. Tell me the weight and reps — e.g. \"100kg for 5 reps\".",
    suggestions: ["100kg for 5 reps", "Open the calculators"],
  };
}

function splitReply(text: string): AgentReply {
  const t = lc(text);
  const days = t.match(/(\d)\s?(?:day|days|x)/);
  const n = days ? parseInt(days[1], 10) : 4;
  let plan: string;
  if (n <= 3) {
    plan =
      "3-Day Full Body\n• Mon: Squat, Bench, Row, Core\n• Wed: Deadlift, Overhead Press, Pull-Up\n• Fri: Front Squat, Incline Press, Lat Pulldown, Arms";
  } else if (n === 4) {
    plan =
      "4-Day Upper/Lower\n• Mon: Upper (push focus)\n• Tue: Lower (quad focus)\n• Thu: Upper (pull focus)\n• Fri: Lower (hinge focus)";
  } else {
    plan =
      "5-Day Push/Pull/Legs+\n• Mon: Push (chest/shoulders/triceps)\n• Tue: Pull (back/biceps)\n• Wed: Legs\n• Thu: Upper\n• Fri: Lower + Core";
  }
  return {
    text: `Here's a ${n}-day plan to start with:\n\n${plan}\n\nProgress with ~2.5–5% more load when you hit your rep targets. Keep 1–2 reps in reserve on most sets.`,
    suggestions: ["Best chest exercises", "How much protein?", "How many rest days?"],
  };
}

const QA: { keys: string[]; reply: AgentReply }[] = [
  {
    keys: ["lose weight", "fat loss", "lose fat", "cut", "get lean", "weight loss", "burn fat"],
    reply: {
      text: "Fat loss = consistent calorie deficit. Steps:\n1. Eat ~15–20% below maintenance\n2. Keep protein high (2 g/kg) to protect muscle\n3. Lift weights 3–4×/week to keep muscle\n4. Add steps/cardio for extra burn\nAim for ~0.5–1% bodyweight lost per week.",
      suggestions: ["Calculate my calories", "How much protein?", "Conditioning workout"],
    },
  },
  {
    keys: ["gain muscle", "build muscle", "bulk", "get bigger", "mass", "hypertrophy"],
    reply: {
      text: "To build muscle:\n1. Slight calorie surplus (~10–15% over maintenance)\n2. Protein 1.6–2.2 g/kg\n3. Train each muscle 2×/week, 10–20 hard sets weekly\n4. Progressive overload — add reps or weight over time\n5. Sleep 7–9 h. Patience: ~0.25–0.5 kg/month is great.",
      suggestions: ["Build me a split", "Give me my macros", "Best back exercises"],
    },
  },
  {
    keys: ["sore", "soreness", "doms", "aching"],
    reply: {
      text: "Soreness (DOMS) is normal, especially with new exercises. It's not required for growth. To ease it: light movement, hydration, protein, and sleep. If a joint (not muscle) hurts sharply, back off and reassess.",
      suggestions: ["How many rest days?", "Should I warm up?"],
    },
  },
  {
    keys: ["rest day", "recovery", "how many rest", "overtraining", "rest days"],
    reply: {
      text: "Most people thrive on 3–5 training days with 2–4 rest/active-recovery days. Recovery is when you actually grow. Prioritise 7–9 h sleep, enough protein, and deload every 6–8 weeks if fatigue piles up.",
      suggestions: ["Build me a split", "Build muscle tips"],
    },
  },
  {
    keys: ["warm up", "warmup", "warm-up"],
    reply: {
      text: "Warm-up: 5 min easy cardio + dynamic mobility, then 2–3 ramp-up sets of your first lift (e.g. 40%, 60%, 80% of working weight). Skip long static stretches before heavy lifting.",
      suggestions: ["Best chest exercises", "How many rest days?"],
    },
  },
  {
    keys: ["progressive overload", "how to progress", "get stronger", "progression"],
    reply: {
      text: "Progressive overload = gradually doing more over time. Easiest levers: add reps, add weight, add a set, improve form/tempo, shorten rest. Track your lifts and try to beat last week's numbers slightly.",
      suggestions: ["Estimate my 1RM", "Build me a split"],
    },
  },
  {
    keys: ["creatine", "supplement", "protein powder", "pre workout", "pre-workout"],
    reply: {
      text: "Supplements that actually have strong evidence: creatine monohydrate (3–5 g/day, any time), whey/protein powder for convenience, caffeine pre-workout, and vitamin D if deficient. Everything else is optional — food and training come first.",
      suggestions: ["How much protein?", "Give me my macros"],
    },
  },
  {
    keys: ["sleep", "rest enough"],
    reply: {
      text: "Sleep is your #1 recovery tool. Aim for 7–9 h. Poor sleep lowers strength, raises hunger, and slows muscle growth. Keep a consistent schedule, dark/cool room, and limit screens before bed.",
      suggestions: ["How many rest days?", "Build muscle tips"],
    },
  },
  {
    keys: ["beginner", "just started", "new to gym", "start working out", "newbie"],
    reply: {
      text: "Welcome! Beginner game plan:\n1. Full-body 3×/week\n2. Master the basics: squat, hinge, press, row\n3. Start light, add a little each week\n4. Protein ~1.6 g/kg, sleep well\n5. Be consistent for 8–12 weeks before tweaking. Want a starter routine?",
      suggestions: ["Build me a 3 day split", "How much protein?"],
    },
  },
  {
    keys: ["motivate", "motivation", "lazy", "no energy", "can't be bothered", "unmotivated"],
    reply: {
      text: "Motivation follows action. Don't aim for perfect — aim for 'show up'. Commit to just the first 5 minutes; you'll usually finish. Track small wins, train with a plan, and remember: the workout you don't feel like doing is the one that counts most. 🔥",
      suggestions: ["Build me a split", "Build muscle tips"],
    },
  },
];

function fallback(): AgentReply {
  return {
    text: "I'm your AI coach — I can calculate your BMI, calories, macros, water and 1RM, recommend exercises for any muscle, and build training splits. What would you like help with?",
    suggestions: DEFAULT_SUGGESTIONS,
  };
}

/** Main entry point: map a user message to a coach reply. */
export function getCoachReply(input: string): AgentReply {
  const text = lc(input).trim();
  if (!text) return fallback();
  const m = extractMetrics(input);

  if (has(text, "hello", "hi ", "hey", "yo ", "good morning", "good evening") || text === "hi" || text === "hey")
    return {
      text: "Hey! 👋 I'm your FitForge AI Coach. Ask me about workouts, nutrition, or let me crunch your numbers — BMI, calories, macros, 1RM and more.",
      suggestions: DEFAULT_SUGGESTIONS,
    };

  if (has(text, "thank", "thanks", "cheers", "appreciate"))
    return {
      text: "Anytime! 💪 Stay consistent and the results will come. Anything else I can help with?",
      suggestions: DEFAULT_SUGGESTIONS,
    };

  if (has(text, "what can you", "help", "who are you", "what do you do", "options"))
    return fallback();

  // Calculations (check specific tokens first).
  if (has(text, "bmi", "body mass")) return bmiReply(m);
  if (has(text, "body fat", "bodyfat", "fat percent", "fat %")) {
    return {
      text: "Body-fat % is best measured with the Navy method (neck, waist — plus hip for women). Pop those into the Body Fat calculator and I'll classify the result for you.",
      suggestions: ["Open the calculators", "Calculate my BMI"],
    };
  }
  if (has(text, "1rm", "one rep", "one-rep", "rep max", "max lift", "my max"))
    return ormReply(m, input);
  if (has(text, "macro", "carbs", "carb split")) return macroReply(m);
  if (has(text, "protein")) return proteinReply(m);
  if (has(text, "water", "hydrat", "how much should i drink")) return waterReply(m);
  if (
    has(text, "calorie", "tdee", "bmr", "maintenance", "how much should i eat", "deficit", "surplus") &&
    !has(text, "lose", "gain", "bulk", "cut")
  )
    return calorieReply(m);
  if (has(text, "ideal weight", "should i weigh", "target weight")) {
    return {
      text: "Your 'ideal' weight depends on height and frame. The Ideal Weight calculator uses the Devine formula as a reference — but if you train, focus on strength, body-fat % and how you look/feel over a single number.",
      suggestions: ["Open the calculators", "Calculate my BMI"],
    };
  }

  // Split / routine
  if (has(text, "split", "routine", "program", "plan", "schedule", "how many days", "workout plan"))
    return splitReply(input);

  // Q&A bank
  for (const item of QA) {
    if (has(text, ...item.keys)) return item.reply;
  }

  // Muscle group exercises
  const group = findMuscleGroup(input);
  if (group && has(text, "exercise", "workout", "train", "best", "for", "build", "grow", "day"))
    return exercisesReply(group);
  if (group) return exercisesReply(group);

  return fallback();
}
