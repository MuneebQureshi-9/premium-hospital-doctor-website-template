import { useEffect, useState } from "react";

type LoaderPhase = "loading" | "exiting" | "done";

export default function SiteLoader({ onFinish }: { onFinish: () => void }) {
  const [phase, setPhase] = useState<LoaderPhase>("loading");

  useEffect(() => {
    let active = true;
    let minimumElapsed = false;
    let resourcesReady = false;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const minimumDuration = reducedMotion ? 250 : 850;
    const exitDuration = reducedMotion ? 100 : 650;

    const revealWhenReady = () => {
      if (!active || !minimumElapsed || !resourcesReady) return;
      setPhase("exiting");
      window.setTimeout(() => {
        if (!active) return;
        setPhase("done");
        onFinish();
      }, exitDuration);
    };

    const minimumTimer = window.setTimeout(() => {
      minimumElapsed = true;
      revealWhenReady();
    }, minimumDuration);

    const visibleImages = Array.from(document.images).filter((image) => image.loading !== "lazy");
    const imageReady = visibleImages.map((image) =>
      image.decode().then(
        () => undefined,
        () => undefined,
      ),
    );
    const fontsReady = "fonts" in document ? document.fonts.ready : Promise.resolve();

    Promise.all([fontsReady, ...imageReady]).then(() => {
      resourcesReady = true;
      revealWhenReady();
    });

    const maximumTimer = window.setTimeout(() => {
      resourcesReady = true;
      revealWhenReady();
    }, 2400);

    return () => {
      active = false;
      window.clearTimeout(minimumTimer);
      window.clearTimeout(maximumTimer);
    };
  }, [onFinish]);

  if (phase === "done") return null;

  return (
    <div
      className={`site-loader${phase === "exiting" ? " site-loader--exiting" : ""}`}
      role="status"
      aria-live="polite"
      aria-label="Loading JS Hospital website"
    >
      <div className="site-loader__content">
        <div className="site-loader__spinner" aria-hidden="true">
          <span className="site-loader__orbit" />
          <img
            src={`${import.meta.env.BASE_URL}logo.png`}
            alt=""
            className="site-loader__logo"
            width={900}
            height={694}
          />
        </div>
      </div>
    </div>
  );
}
