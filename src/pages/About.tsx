import { ArrowDown, ArrowRight, HeartHandshake, Accessibility, Armchair } from "lucide-react";
import Gallery from "../components/Gallery";
import AppointmentCTA from "../components/AppointmentCTA";
import { useActions } from "../hooks/useActions";

export default function About() {
  const { book } = useActions();
  const pillars = [
    { Icon: HeartHandshake, t: "Compassion", d: "A proposed commitment to meet every person with kindness and respect." },
    { Icon: Accessibility, t: "Accessibility", d: "A reminder to make information and care easier to navigate." },
    { Icon: Armchair, t: "Comfort", d: "A welcoming experience for patients and the people supporting them." },
  ];
  return (
    <>
      <section className="about-page relative isolate overflow-hidden bg-sky px-5 pb-16 pt-24 text-medical sm:px-8 sm:pb-20 lg:min-h-[42rem] lg:pt-32">
        <div className="pointer-events-none absolute -right-36 top-12 size-[34rem] rounded-full bg-white/70 blur-3xl" />
        <div className="relative mx-auto grid max-w-[1560px] items-center gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
          <div data-reveal>
            <h1 className="max-w-3xl text-5xl font-semibold leading-[1.02] sm:text-6xl lg:text-7xl">A closer look at JS Hospital.</h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-dark/80 sm:text-lg">
              Explore a proposed introduction to the hospital. Its history, facilities and services will be added after confirmation.
            </p>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-dark/65">
              This showcase uses concept copy and illustrative imagery, not verified hospital information.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#approach" className="btn btn-primary">Our approach <ArrowDown size={17} /></a>
              <button onClick={book} className="btn btn-ghost">Appointment enquiry</button>
            </div>
          </div>
          <div className="relative mx-auto grid min-h-[18rem] w-full max-w-[35rem] place-items-center sm:min-h-[24rem] lg:min-h-[31rem]" aria-hidden="true">
            <div className="absolute inset-[8%] rounded-full bg-white/70" />
            <img src={`${import.meta.env.BASE_URL}medical-cross.webp`} alt="" className="relative w-[58%] drop-shadow-[0_1.5rem_1.5rem_rgba(36,74,101,0.2)] sm:w-[52%]" width={520} height={520} />
            <span className="absolute bottom-5 right-0 rounded-full bg-white/85 px-4 py-2 text-xs font-medium text-medical shadow-sm">JS Hospital concept preview</span>
          </div>
        </div>
      </section>

      <section className="about-story-section bg-white px-5 py-16 sm:px-8 lg:py-24">
        <div className="mx-auto grid max-w-[1440px] gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <h2 className="max-w-xl text-4xl font-semibold leading-tight text-medical sm:text-5xl" data-reveal>
            The story behind the care.
          </h2>
          <div data-reveal data-delay="0.08">
            <p className="max-w-3xl text-lg leading-relaxed text-slate-dark/80">
              Hospital history, verified facilities and official service information are awaiting confirmation from JS Hospital.
            </p>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-dark/65">
              This page is structured to introduce those details clearly once approved, while keeping the current preview accurate about what is still to come.
            </p>
            <a href="#gallery" className="mt-6 inline-flex items-center gap-2 font-semibold text-medical underline decoration-medical/35 underline-offset-4 hover:decoration-medical">
              View illustrative imagery <ArrowRight size={17} />
            </a>
          </div>
        </div>
      </section>

      <section id="approach" className="about-approach-section bg-[#eaf3f9] px-5 py-16 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-[1440px]">
          <div className="grid gap-5 lg:grid-cols-[0.8fr_1.2fr] lg:items-end lg:gap-16">
            <h2 className="max-w-xl text-4xl font-semibold leading-tight text-medical sm:text-5xl" data-reveal>Care begins with how people feel.</h2>
            <p className="max-w-2xl text-sm leading-relaxed text-slate-dark/70" data-reveal data-delay="0.08">
              These proposed principles are concept copy for review, not confirmed statements about hospital services.
            </p>
          </div>
          <ul className="mt-12 grid gap-8 border-t border-medical/20 pt-7 md:grid-cols-3 md:gap-10">
            {pillars.map(({ Icon, t, d }, i) => (
              <li key={t} data-reveal data-delay={i * 0.08} className="border-b border-medical/20 pb-7 md:border-b-0 md:pb-0">
                <Icon className="text-js-red" size={23} aria-hidden="true" />
                <h3 className="mt-5 text-2xl font-semibold text-medical">{t}</h3>
                <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-dark/75">{d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Gallery title="A look at care and environment" />
      <AppointmentCTA />
    </>
  );
}
