import { useState } from "react";
import { useNavigate } from "react-router-dom";
import IntroScreen from "../components/intro/IntroScreen";
import IntroTransition from "../components/intro/IntroTransition";
import HomePage from "./HomePage";

export default function IntroPage() {
  const navigate = useNavigate();

  const [transitioning, setTransitioning] = useState(false);
  const [transitionCompleted, setTransitionCompleted] = useState(false);

  const handleEnter = () => {
    if (transitioning) return;

    setTransitioning(true);
  };

  const handleTransitionComplete = () => {
    if (transitionCompleted) return;

    setTransitionCompleted(true);

    navigate("/shop", { replace: true });
  };

  return (
    <main className="intro-page">
      {/* Home rendered underneath Intro */}
      <div className="intro-page__home">
        <HomePage />
      </div>

      {/* Intro screen */}
      <IntroScreen onEnter={handleEnter} transitioning={transitioning} />

      {/* Transition overlay */}
      <IntroTransition
        active={transitioning}
        onComplete={handleTransitionComplete}
      />
    </main>
  );
}
