import { useEffect, useState } from "react";

export default function SiteLoader({ onFinish }: { onFinish: () => void }) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const t = window.setTimeout(() => {
      setVisible(false);
      onFinish();
    }, 120);
    return () => window.clearTimeout(t);
  }, [onFinish]);

  if (!visible) return null;

  return (
    <div
      className="site-loader site-loader--exiting pointer-events-none"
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
