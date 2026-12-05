import { Link } from "react-router-dom";
import { Search, LayoutGrid, CalendarCheck, Phone, ArrowRight } from "lucide-react";
import Hero from "../components/Hero";
import DepartmentCards from "../components/DepartmentCards";
import DoctorCarousel from "../components/DoctorCarousel";
import Testimonials from "../components/Testimonials";
import FAQSection from "../components/FAQSection";
import Gallery from "../components/Gallery";
import AppointmentCTA from "../components/AppointmentCTA";
import { departments, stats } from "../data";
import { useActions } from "../hooks/useActions";
import { useLanguage } from "../lib/i18n";

export default function Home() {
  const { go } = useActions();
  const { t } = useLanguage();

  const quick = [
    { Icon: Search, t: t.home.quickFindDoctor, d: t.home.quickFindDoctorDesc, f: () => go("/doctors") },
    { Icon: LayoutGrid, t: t.home.quickDepartments, d: t.home.quickDepartmentsDesc, f: () => go("/departments") },
    { Icon: CalendarCheck, t: t.home.quickBook, d: t.home.quickBookDesc, f: () => go("/appointments") },
    { Icon: Phone, t: t.home.quickContact, d: t.home.quickContactDesc, f: () => go("/contact") },
  ];

  const info = [
    {
      t: "Patient & Visitor Guidance",
      d: "Visiting hours, ward support, and reception assistance are structured to keep families informed at every step.",
    },
    {
      t: "Online Appointment Booking",
      d: "Select your preferred department, specialist, date, and time slot online with instant confirmation.",
    },
    {
      t: "24/7 Diagnostics & Emergency",
      d: "Round-the-clock laboratory, digital radiology, and emergency triage for urgent medical needs.",
    },
    {
      t: "Multilingual Care Support",
      d: "Switch seamlessly between English and Urdu across key navigation and patient booking flows.",
    },
  ];

  return (
    <>
      <Hero />

      <section className="home-quick-access bg-sky px-4 py-8 sm:px-6 sm:py-9 lg:py-10" aria-label="Quick access">
        <ul className="mx-auto grid max-w-[1740px] grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {quick.map(({ Icon, t: title, d, f }, i) => (
            <li key={title} data-reveal data-delay={i * 0.08}>
              <button
                type="button"
                onClick={f}
                className="card-lift group flex min-h-31 w-full items-center gap-4 rounded-[1.65rem] bg-white p-5 text-left shadow-lg"
              >
                <span className="grid size-15 shrink-0 place-items-center rounded-2xl bg-sky text-medical transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
                  <Icon size={22} aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-lg font-semibold text-medical sm:text-xl">{title}</span>
                  <span className="text-sm text-slate-dark/80 sm:text-base">{d}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </section>

      <section
        className="home-about-section relative isolate min-h-144 overflow-hidden bg-medical text-white sm:min-h-148"
        aria-labelledby="home-about-title"
      >
        <img
          src={`${import.meta.env.BASE_URL}about-image.webp`}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 size-full object-cover"
          loading="lazy"
          width={1600}
          height={1067}
        />
        <div className="absolute inset-0 bg-[#174b86]/85" />
        <div className="relative mx-auto flex min-h-[inherit] max-w-[1740px] flex-col justify-between px-5 py-7 sm:px-8 sm:py-8 lg:px-9 lg:py-9">
          <p className="absolute right-5 top-7 text-xs font-medium tracking-wide text-white/90 sm:right-8 sm:top-8 lg:right-9 lg:top-9">
            {t.home.aboutEyebrow}
          </p>
          <div className="max-w-2xl pb-12 pt-16 sm:pt-12" data-reveal>
            <h2 id="home-about-title" className="max-w-xl text-4xl font-semibold leading-[1.05] sm:text-[2.75rem] lg:text-5xl">
              {t.home.aboutTitle}
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-white/95">{t.home.aboutCopy}</p>
            <Link to="/about" className="btn mt-7 bg-white text-medical hover:bg-sky">
              {t.home.discoverMore} <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-auto">
            <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
              {stats.map((s, i) => (
                <li key={s.label} data-reveal data-delay={i * 0.08} className="rounded-lg bg-white/15 p-4 sm:px-5 sm:py-4">
                  <p className="text-4xl font-medium sm:text-5xl">{s.value}</p>
                  <p className="mt-1 text-sm sm:text-base">{s.label}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="home-services-section bg-white px-4 py-16 sm:px-6 lg:py-20" aria-labelledby="home-services-title">
        <div className="mx-auto max-w-[1740px]">
          <div className="mx-auto max-w-2xl text-center" data-reveal>
            <p className="text-xs font-semibold tracking-[0.08em] text-medical">{t.home.servicesEyebrow}</p>
            <h2 id="home-services-title" className="mt-2 text-4xl font-semibold text-medical sm:text-5xl">
              {t.home.servicesTitle}
            </h2>
            <p className="mt-4 text-slate-dark/80">{t.home.servicesCopy}</p>
          </div>
          <div className="mt-10">
            <DepartmentCards
              items={departments.slice(0, 5)}
              onDetails={(d) => go(`/appointments?dept=${encodeURIComponent(d.title)}`)}
              cta="Book visit"
              featured
            />
          </div>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link className="btn btn-primary" to="/appointments">
              <CalendarCheck size={18} aria-hidden="true" />
              {t.hero.bookBtn}
            </Link>
            <Link className="btn btn-ghost" to="/departments">
              {t.home.allDepartments} <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <DoctorCarousel />
      <Testimonials />

      <section className="home-patient-info-section bg-white px-5 py-16 sm:px-8 lg:py-20" aria-labelledby="patient-info-title">
        <div className="mx-auto grid max-w-360 gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div data-reveal>
            <h2 id="patient-info-title" className="max-w-lg text-4xl font-semibold leading-tight text-medical sm:text-5xl">
              Clear information for every step.
            </h2>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-slate-dark/80">
              Helpful guidance for patients and families visiting JS Hospital in DHA Phase 1, Karachi.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link to="/doctors" className="btn btn-primary">
                Find a doctor <ArrowRight size={17} aria-hidden="true" />
              </Link>
              <Link to="/appointments" className="btn btn-ghost">
                Book appointment
              </Link>
            </div>
          </div>
          <ul className="divide-y divide-medical/15">
            {info.map(({ t: title, d }, i) => (
              <li key={title} data-reveal data-delay={i * 0.06} className="grid gap-1 py-5 sm:grid-cols-[minmax(10rem,0.65fr)_1fr] sm:gap-8">
                <h3 className="text-lg font-semibold text-medical">{title}</h3>
                <p className="text-sm leading-relaxed text-slate-dark/80">{d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <FAQSection />
      <AppointmentCTA />
      <Gallery />
    </>
  );
}
