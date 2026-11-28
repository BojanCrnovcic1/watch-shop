import clsx from "clsx";

interface IntroTransitionProps {
  active: boolean;
  onComplete: () => void;
}

export default function IntroTransition({
  active,
  onComplete,
}: IntroTransitionProps) {
  return (
    <div
      className={clsx("intro-transition", {
        "intro-transition--active": active,
      })}
      aria-hidden="true"
    >
      {/* Left panel */}
      <div
        className="intro-transition__panel intro-transition__panel--left"
        onTransitionEnd={(event) => {
          if (
            event.target === event.currentTarget &&
            event.propertyName === "transform" &&
            active
          ) {
            onComplete();
          }
        }}
      />

      {/* Right panel */}
      <div className="intro-transition__panel intro-transition__panel--right" />
    </div>
  );
}
