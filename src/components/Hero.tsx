import { CalendarCheck, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import { contact } from "../data";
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
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link to="/appointments" className="btn btn-primary !mt-0">
              <CalendarCheck size={18} aria-hidden="true" />
              {t.hero.bookBtn}
            </Link>
            <a
              href={contact.emergencyHref}
              className="btn btn-ghost !mt-0 border-js-red/35 text-js-red hover:border-js-red hover:bg-js-red hover:text-white"
              aria-label={`${t.hero.emergencyLabel}: ${contact.emergencyPhone}`}
            >
              <Phone size={17} aria-hidden="true" />
              <span>{t.hero.emergencyLabel}: {contact.emergencyPhone}</span>
            </a>
          </div>
        </div>
      </div>
      <p className="hero-watermark" aria-hidden="true">
        JS Hospital. Care. Comfort.
      </p>
    </section>
  );
}
