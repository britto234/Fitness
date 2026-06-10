import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import MuscleGroups from "./components/MuscleGroups";
import Programs from "./components/Programs";
import Calculators from "./components/Calculators";
import CoachSection from "./components/CoachSection";
import CTA from "./components/CTA";
import Footer from "./components/Footer";
import CoachWidget from "./components/CoachWidget";

export default function App() {
  const [coachOpen, setCoachOpen] = useState(false);
  const [pendingQuestion, setPendingQuestion] = useState<string | null>(null);

  const askCoach = (q: string) => {
    if (q) setPendingQuestion(q);
    setCoachOpen(true);
  };

  return (
    <div className="min-h-screen">
      <Navbar onOpenCoach={() => askCoach("")} />
      <main>
        <Hero onOpenCoach={() => askCoach("")} />
        <Features />
        <MuscleGroups onAskCoach={askCoach} />
        <Programs onAskCoach={askCoach} />
        <Calculators />
        <CoachSection onAskCoach={askCoach} />
        <CTA onOpenCoach={() => askCoach("")} />
      </main>
      <Footer />

      <CoachWidget
        open={coachOpen}
        onOpenChange={setCoachOpen}
        pendingQuestion={pendingQuestion}
        onConsumed={() => setPendingQuestion(null)}
      />
    </div>
  );
}
