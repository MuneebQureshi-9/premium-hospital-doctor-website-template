import { CalendarCheck } from "lucide-react";
import { Link } from "react-router-dom";
import { useLanguage } from "../lib/i18n";

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section className="hero-section">
      <div className="hero-grid">
        <div className="hero-copy">
          <h1 className="hero-title">
            <span>{t.hero.titleLine1}</span>
            <span>{t.hero.titleLine2}</span>
            <span>{t.hero.titleLine3}</span>
          </h1>
          <p>{t.hero.subtitle}</p>
        </div>

        <div className="hero-art">
          <img
            className="hero-medical-cross"
            src={`${import.meta.env.BASE_URL}medical-cross.webp`}
            alt="Three-dimensional red medical cross"
            width={640}
            height={640}
            fetchPriority="high"
          />
        </div>

        <div className="hero-offer">
          <h2 className="hero-offer-title">
            <span>{t.hero.offerLine1}</span>
            <span>{t.hero.offerLine2}</span>
            <span>{t.hero.offerLine3}</span>
          </h2>
          <p className="hero-offer-copy">{t.hero.offerCopy}</p>
          <Link to="/appointments" className="btn btn-primary">
            <CalendarCheck size={18} aria-hidden="true" />
            {t.hero.bookBtn}
          </Link>
        </div>
      </div>
      <p className="hero-watermark" aria-hidden="true">
        JS Hospital. Care. Comfort.
      </p>
    </section>
  );
}
