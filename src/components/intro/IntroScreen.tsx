import clsx from "clsx";
import Logo from "../common/Logo";
import Button from "../common/Button";

interface IntroScreenProps {
  onEnter: () => void;
  transitioning?: boolean;
}

export default function IntroScreen({
  onEnter,
  transitioning = false,
}: IntroScreenProps) {
  return (
    <section
      className={clsx("intro-screen", {
        "intro-screen--transitioning": transitioning,
      })}
      aria-label="ORVÉN - The art of time"
    >
      {/* Background overlay */}
      <div className="intro-screen__overlay" />

      {/* Brand */}
      <div className="intro-screen__brand">
        <Logo />
      </div>

      {/* Main content */}
      <div className="intro-screen__content">
        <h1 className="intro-screen__title">THE ART OF TIME</h1>

        <Button
          variant="primary"
          size="lg"
          onClick={onEnter}
          disabled={transitioning}
          className="intro-screen__button"
        >
          Enter // Ulaz
        </Button>
      </div>

      {/* Footer */}
      <div className="intro-screen__footer">
        <span className="intro-screen__footer-text">ORVÉN</span>

        <span className="intro-screen__footer-line" />

        <span className="intro-screen__footer-text">TIMELESS CRAFT</span>
      </div>
    </section>
  );
}
