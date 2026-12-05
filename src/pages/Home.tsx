import { Link } from "react-router-dom";
import { Search, LayoutGrid, CalendarCheck, Phone, ArrowRight } from "lucide-react";
import Hero from "../components/Hero";
import DepartmentCards from "../components/DepartmentCards";
import DoctorCarousel from "../components/DoctorCarousel";
import Testimonials from "../components/Testimonials";
import Gallery from "../components/Gallery";
import AppointmentCTA from "../components/AppointmentCTA";
import { departments, stats } from "../data";
import { useActions } from "../hooks/useActions";

export default function Home() {
  const { book, contact, go } = useActions();
  const quick = [
    { Icon: Search, t: "Find a Doctor", d: "Browse sample doctor profiles.", f: () => go("/doctors", "doctors") },
    { Icon: LayoutGrid, t: "Explore Departments", d: "See the departments overview.", f: () => go("/doctors", "departments") },
    { Icon: CalendarCheck, t: "Book an Appointment", d: "Send an appointment enquiry.", f: book },
    { Icon: Phone, t: "Contact Hospital", d: "Address and contact details.", f: contact },
  ];
  const info = [
    { t: "Patient information", d: "Visitor guidance and patient resources will be added once confirmed by the hospital." },
    { t: "Appointment enquiries", d: "The form is a preview only; it does not send or store information." },
    { t: "Hospital environment", d: "Illustrative imagery is used until hospital-approved photographs are available." },
    { t: "Healthcare information", d: "Patient education content can be added after review and approval." },
  ];
  return (
    <>
      <Hero />

      <section className="home-quick-access bg-sky px-4 py-8 sm:px-6 sm:py-9 lg:py-10" aria-label="Quick access">
        <ul className="mx-auto grid max-w-[1740px] grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {quick.map(({ Icon, t, d, f }, i) => (
            <li key={t} data-reveal data-delay={i * 0.08}>
              <button onClick={f} className="card-lift group flex min-h-31 w-full items-center gap-4 rounded-[1.65rem] bg-white p-5 text-left shadow-lg">
                  <span className="grid size-15 shrink-0 place-items-center rounded-2xl bg-sky text-medical transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110"><Icon size={22} /></span>
                <span><span className="block text-lg font-semibold text-medical sm:text-xl">{t}</span><span className="text-sm text-slate-dark/70 sm:text-base">{d}</span></span>
              </button>
            </li>
          ))}
        </ul>
      </section>

      <section className="home-about-section relative isolate min-h-144 overflow-hidden bg-medical text-white sm:min-h-148" aria-labelledby="home-about-title">
        <img src={`${import.meta.env.BASE_URL}about-image.jpg`} alt="" aria-hidden="true" className="absolute inset-0 size-full object-cover" />
        <div className="absolute inset-0 bg-[#174b86]/85" />
        <div className="relative mx-auto flex min-h-[inherit] max-w-[1740px] flex-col justify-between px-5 py-7 sm:px-8 sm:py-8 lg:px-9 lg:py-9">
          <p className="absolute right-5 top-7 text-xs font-medium tracking-wide text-white/90 sm:right-8 sm:top-8 lg:right-9 lg:top-9">ABOUT US</p>
          <div className="max-w-2xl pb-12 pt-16 sm:pt-12" data-reveal>
            <h2 id="home-about-title" className="max-w-xl text-4xl font-semibold leading-[1.05] sm:text-[2.75rem] lg:text-5xl">Welcome to JS Hospital</h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-white/95">Discover a welcoming, patient-focused healthcare environment designed around accessibility, comfort and care.</p>
            <Link to="/about" className="btn mt-7 bg-white text-medical hover:bg-sky">Discover More <ArrowRight size={18} /></Link>
          </div>
          <div className="mt-auto">
            <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
              {stats.map((s, i) => (
                <li key={s.label} data-reveal data-delay={i * 0.08} className="rounded-lg bg-white/15 p-4 sm:px-5 sm:py-4">
                  <p className="text-4xl font-medium sm:text-5xl">{s.value}</p><p className="mt-1 text-sm sm:text-base">{s.label}</p>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-xs text-white/90">Sample figures for this design preview; not verified by JS Hospital.</p>
          </div>
        </div>
      </section>

      <section className="home-services-section bg-white px-4 py-16 sm:px-6 lg:py-20" aria-labelledby="home-services-title">
        <div className="mx-auto max-w-[1740px]">
          <div className="mx-auto max-w-2xl text-center" data-reveal>
            <p className="text-xs font-semibold tracking-[0.08em] text-medical/75">SERVICES</p>
            <h2 id="home-services-title" className="mt-2 text-4xl font-semibold text-medical sm:text-5xl">Expert care for every need</h2>
            <p className="mt-4 text-slate-dark/75">Specialty listings are illustrative and awaiting confirmation from JS Hospital.</p>
          </div>
          <div className="mt-10">
            <DepartmentCards items={departments.slice(0, 5)} onDetails={() => go("/doctors", "departments")} cta="View details" featured />
          </div>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <button className="btn btn-primary" onClick={book}><CalendarCheck size={18} />Schedule a visit</button>
            <button className="btn btn-ghost" onClick={() => go("/doctors", "departments")}>All departments <ArrowRight size={18} /></button>
          </div>
        </div>
      </section>

      <DoctorCarousel />
      <Testimonials />

      <section className="home-patient-info-section bg-sky px-5 py-16 sm:px-8 lg:py-20" aria-labelledby="patient-info-title">
        <div className="mx-auto grid max-w-360 gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div data-reveal>
            <h2 id="patient-info-title" className="max-w-lg text-4xl font-semibold leading-tight text-medical sm:text-5xl">Clear information for every step.</h2>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-slate-dark/75">
              Helpful guidance for patients and families will take shape as JS Hospital confirms the details.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <button onClick={() => go("/doctors", "doctors")} className="btn btn-primary">
                Find a doctor <ArrowRight size={17} />
              </button>
              <button onClick={book} className="btn btn-ghost">Appointment enquiry</button>
            </div>
          </div>
          <ul className="divide-y divide-medical/15">
            {info.map(({ t, d }, i) => (
              <li key={t} data-reveal data-delay={i * 0.06} className="grid gap-1 py-5 sm:grid-cols-[minmax(10rem,0.65fr)_1fr] sm:gap-8">
                <h3 className="text-lg font-semibold text-medical">{t}</h3>
                <p className="text-sm leading-relaxed text-slate-dark/75">{d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <AppointmentCTA />
      <Gallery />
    </>
  );
}
