import AppointmentForm from "./AppointmentForm";

export default function AppointmentCTA({ defaultDepartment }: { defaultDepartment?: string }) {
  return (
    <section
      id="appointment"
      aria-labelledby="appointment-title"
      className="appointment-section relative isolate overflow-hidden bg-white px-5 py-20 text-medical sm:px-8 sm:py-24 lg:min-h-168 lg:py-28"
    >
      <div className="pointer-events-none absolute -left-20 top-[42%] hidden size-84 -translate-y-1/2 place-items-center rounded-full bg-[#f0f7fc] ring-1 ring-medical/5 sm:grid lg:-left-24 lg:size-108" aria-hidden="true">
        <img src={`${import.meta.env.BASE_URL}medical-cross.png`} alt="" className="w-[46%] max-w-full object-contain drop-shadow-[0_1rem_1.5rem_rgba(36,74,101,0.12)]" />
      </div>
      <div className="pointer-events-none absolute -right-20 bottom-8 hidden size-68 place-items-center rounded-full bg-[#f5faff] ring-1 ring-medical/5 sm:grid lg:-right-20 lg:bottom-10 lg:size-88" aria-hidden="true">
        <img src={`${import.meta.env.BASE_URL}medical-cross.png`} alt="" className="w-[46%] max-w-full rotate-12 object-contain opacity-75 drop-shadow-[0_1rem_1.5rem_rgba(36,74,101,0.12)]" />
      </div>
      <div className="relative mx-auto max-w-220">
        <div className="mx-auto max-w-215 text-center" data-reveal>
          <h2 id="appointment-title" className="text-balance text-4xl font-semibold leading-[1.08] text-medical sm:text-5xl lg:text-[3.125rem]">
            Let’s make your next step simple.
          </h2>
          <p className="mx-auto mt-5 max-w-160 text-sm leading-relaxed text-slate-dark/75 sm:text-base">
            Share a few details to preview an appointment enquiry. This form is for demonstration only and does not book an appointment or send information.
          </p>
        </div>
        <div className="mx-auto mt-10 max-w-170 sm:mt-12" data-reveal data-delay="0.08">
          <AppointmentForm defaultDepartment={defaultDepartment} />
        </div>
        <p className="mx-auto mt-8 max-w-xl text-center text-xs leading-relaxed text-slate-dark/65">
          Official appointment details and follow-up arrangements are awaiting confirmation from JS Hospital.
        </p>
      </div>
    </section>
  );
}
