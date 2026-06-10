export interface Exercise {
  name: string;
  sets: string;
  focus: string;
}

export interface MuscleGroup {
  id: string;
  name: string;
  tagline: string;
  description: string;
  image: string;
  exercises: Exercise[];
}

const img = (id: string, w = 800) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const muscleGroups: MuscleGroup[] = [
  {
    id: "chest",
    name: "Chest",
    tagline: "Pressing power",
    description:
      "Build a fuller, stronger chest with heavy presses and controlled flyes that target the pecs from every angle.",
    image: img("photo-1571019613454-1cb2f99b2d8b"),
    exercises: [
      { name: "Barbell Bench Press", sets: "4 × 6–8", focus: "Overall mass" },
      { name: "Incline Dumbbell Press", sets: "3 × 8–10", focus: "Upper chest" },
      { name: "Cable Flye", sets: "3 × 12–15", focus: "Inner chest & stretch" },
      { name: "Weighted Dips", sets: "3 × 8–10", focus: "Lower chest" },
    ],
  },
  {
    id: "back",
    name: "Back",
    tagline: "Width & thickness",
    description:
      "Develop a powerful V-taper with vertical and horizontal pulls that carve detail into the lats, traps and rhomboids.",
    image: img("photo-1534438327276-14e5300c3a48"),
    exercises: [
      { name: "Deadlift", sets: "4 × 4–6", focus: "Total back & posterior chain" },
      { name: "Pull-Up", sets: "4 × 6–10", focus: "Lat width" },
      { name: "Barbell Row", sets: "3 × 8–10", focus: "Mid-back thickness" },
      { name: "Lat Pulldown", sets: "3 × 10–12", focus: "Lat detail" },
    ],
  },
  {
    id: "legs",
    name: "Legs",
    tagline: "Foundation strength",
    description:
      "Train quads, hamstrings and calves with compound lifts that drive whole-body strength and athleticism.",
    image: img("photo-1574680096145-d05b474e2155"),
    exercises: [
      { name: "Back Squat", sets: "4 × 5–8", focus: "Quads & glutes" },
      { name: "Romanian Deadlift", sets: "3 × 8–10", focus: "Hamstrings" },
      { name: "Leg Press", sets: "3 × 10–12", focus: "Quad volume" },
      { name: "Standing Calf Raise", sets: "4 × 12–15", focus: "Calves" },
    ],
  },
  {
    id: "shoulders",
    name: "Shoulders",
    tagline: "3D delts",
    description:
      "Round out your physique with pressing and lateral work that builds capped, balanced front, side and rear delts.",
    image: img("photo-1532384748853-8f54a8f476e2"),
    exercises: [
      { name: "Overhead Press", sets: "4 × 6–8", focus: "Front & overall delts" },
      { name: "Lateral Raise", sets: "4 × 12–15", focus: "Side delts / width" },
      { name: "Face Pull", sets: "3 × 15–20", focus: "Rear delts & health" },
      { name: "Arnold Press", sets: "3 × 10–12", focus: "Full delt sweep" },
    ],
  },
  {
    id: "arms",
    name: "Arms",
    tagline: "Biceps & triceps",
    description:
      "Sculpt bigger arms with focused curls and extensions, balancing biceps peak with triceps horseshoe.",
    image: img("photo-1583454110551-21f2fa2afe61"),
    exercises: [
      { name: "Barbell Curl", sets: "3 × 8–10", focus: "Biceps mass" },
      { name: "Incline DB Curl", sets: "3 × 10–12", focus: "Biceps stretch" },
      { name: "Close-Grip Bench", sets: "3 × 8–10", focus: "Triceps mass" },
      { name: "Rope Pushdown", sets: "3 × 12–15", focus: "Triceps detail" },
    ],
  },
  {
    id: "core",
    name: "Core",
    tagline: "Abs & stability",
    description:
      "Strengthen the entire midsection for better lifts, posture and a defined, athletic core.",
    image: img("photo-1599058917212-d750089bc07e"),
    exercises: [
      { name: "Hanging Leg Raise", sets: "3 × 10–15", focus: "Lower abs" },
      { name: "Cable Crunch", sets: "3 × 12–15", focus: "Upper abs" },
      { name: "Plank", sets: "3 × 45–60s", focus: "Anti-extension" },
      { name: "Russian Twist", sets: "3 × 20", focus: "Obliques" },
    ],
  },
  {
    id: "glutes",
    name: "Glutes",
    tagline: "Power & shape",
    description:
      "Build strong, shapely glutes that boost performance, protect your back and improve everyday movement.",
    image: img("photo-1594737625785-a6cbdabd333c"),
    exercises: [
      { name: "Hip Thrust", sets: "4 × 8–10", focus: "Glute max" },
      { name: "Bulgarian Split Squat", sets: "3 × 8–12", focus: "Glutes & quads" },
      { name: "Cable Kickback", sets: "3 × 12–15", focus: "Glute isolation" },
      { name: "Sumo Deadlift", sets: "3 × 6–8", focus: "Glutes & hamstrings" },
    ],
  },
  {
    id: "conditioning",
    name: "Conditioning",
    tagline: "Engine & fat loss",
    description:
      "Improve cardiovascular fitness and torch calories with smart interval and steady-state conditioning.",
    image: img("photo-1517836357463-d25dfeac3438"),
    exercises: [
      { name: "Rowing Intervals", sets: "8 × 250m", focus: "VO₂ max" },
      { name: "Incline Walk", sets: "30–40 min", focus: "Zone 2 fat burn" },
      { name: "Kettlebell Swing", sets: "5 × 20", focus: "Power endurance" },
      { name: "Assault Bike Sprints", sets: "10 × 20s", focus: "Anaerobic engine" },
    ],
  },
];
