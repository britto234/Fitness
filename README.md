# FitForge — Train Smarter, Not Just Harder

A modern, professional fitness website built with **React + Vite + TypeScript + Tailwind CSS v4**.

## Features

- **Workouts for every muscle** — curated, science-based exercises with sets/reps and target focus for chest, back, legs, shoulders, arms, core, glutes and conditioning, each with real training imagery.
- **AI Coach chatbot** — a lightweight, dependency-free conversational agent that understands your message, extracts your numbers (weight, height, age, reps) and runs the real calculator formulas to give personalised answers. It can recommend exercises, build training splits, and compute BMI / calories / macros / 1RM on the fly. No API key or external service required.
- **7 precision calculators** — BMI, Calories (BMR/TDEE + goal), Macros, Body Fat (U.S. Navy), 1RM (Epley + %1RM table), Hydration, and Ideal Weight. Each supports metric/imperial.
- **Goal-based programs** and a polished, responsive dark UI.

## Project structure

```
src/
  lib/
    calculators.ts   # pure, unit-aware fitness formulas
    coachAgent.ts    # the rule-based "mini agent" that powers the chatbot
  data/
    exercises.ts     # muscle groups, exercises and imagery
  components/         # Navbar, Hero, MuscleGroups, Programs, Calculators,
                      # CoachSection, CoachWidget, CTA, Footer, shared UI
```

## Develop

```bash
npm install
npm run dev      # start dev server
npm run build    # typecheck + production build
npm run lint     # eslint
npm run preview  # preview the production build
```

## Deploy

The app is a static SPA and deploys to **Vercel** out of the box (`vercel.json` included). Vercel auto-detects the Vite framework; the build command is `npm run build` and the output directory is `dist`.

> Educational guidance only — not medical advice.
