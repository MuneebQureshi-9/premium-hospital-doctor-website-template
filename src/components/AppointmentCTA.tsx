import AppointmentForm from "./AppointmentForm";
import { useLanguage } from "../lib/i18n";

export default function AppointmentCTA({
  defaultDepartment,
  defaultDoctor,
}: {
  defaultDepartment?: string;
  defaultDoctor?: string;
}) {
  const { t } = useLanguage();

  return (
    <section
      id="appointment"
      aria-labelledby="appointment-title"
      className="appointment-section relative isolate overflow-hidden bg-white px-5 py-16 text-medical sm:px-8 sm:py-20 lg:py-24"
    >
      <div
        className="pointer-events-none absolute -left-20 top-[42%] hidden size-84 -translate-y-1/2 place-items-center rounded-full bg-[#f0f7fc] ring-1 ring-medical/5 sm:grid lg:-left-24 lg:size-108"
        aria-hidden="true"
      >
        <img
          src={`${import.meta.env.BASE_URL}medical-cross.webp`}
          alt=""
          className="w-[46%] max-w-full object-contain drop-shadow-[0_1rem_1.5rem_rgba(36,74,101,0.12)]"
          loading="lazy"
          width={400}
          height={400}
        />
      </div>
      <div
        className="pointer-events-none absolute -right-20 bottom-8 hidden size-68 place-items-center rounded-full bg-[#f5faff] ring-1 ring-medical/5 sm:grid lg:-right-20 lg:bottom-10 lg:size-88"
        aria-hidden="true"
      >
        <img
          src={`${import.meta.env.BASE_URL}medical-cross.webp`}
          alt=""
          className="w-[46%] max-w-full rotate-12 object-contain opacity-75 drop-shadow-[0_1rem_1.5rem_rgba(36,74,101,0.12)]"
          loading="lazy"
          width={400}
          height={400}
        />
      </div>
      <div className="relative mx-auto max-w-220">
        <div className="mx-auto max-w-215 text-center" data-reveal>
          <h2
            id="appointment-title"
            className="text-balance text-3xl font-semibold leading-[1.1] text-medical sm:text-4xl lg:text-5xl"
          >
            {t.cta.title}
          </h2>
          <p className="mx-auto mt-4 max-w-160 text-base leading-relaxed text-slate-dark/80">
            {t.cta.subtitle}
          </p>
        </div>
        <div className="mx-auto mt-10 max-w-2xl rounded-3xl border border-medical/10 bg-pale/60 p-6 shadow-sm sm:mt-12 sm:p-8" data-reveal data-delay="0.08">
          <AppointmentForm defaultDepartment={defaultDepartment} defaultDoctor={defaultDoctor} />
        </div>
      </div>
    </section>
  );
}
