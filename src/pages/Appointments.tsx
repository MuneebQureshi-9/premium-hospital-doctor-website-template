import { useSearchParams } from "react-router-dom";
import { Clock, Phone, ShieldCheck } from "lucide-react";
import AppointmentForm from "../components/AppointmentForm";
import { contact } from "../data";

export default function Appointments() {
  const [params] = useSearchParams();
  const defaultDepartment = params.get("dept") ?? "";
  const defaultDoctor = params.get("doctor") ?? "";

  return (
    <>
      <section className="bg-sky px-5 pb-12 pt-24 sm:px-8 sm:pb-16 lg:pt-32">
        <div className="mx-auto max-w-5xl">
          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-medical">Online Scheduling</p>
          <h1 className="mt-2 text-4xl font-semibold leading-[1.05] text-medical sm:text-5xl lg:text-6xl">
            Book an Appointment
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-dark/85 sm:text-lg">
            Select your department, preferred specialist, date, and time slot. For urgent medical emergencies, please
            call our 24/7 emergency desk directly.
          </p>
        </div>
      </section>

      <section className="bg-white px-5 py-12 sm:px-8 lg:py-16">
        <div className="mx-auto grid max-w-5xl gap-10 lg:grid-cols-[1fr_20rem]">
          <div className="rounded-3xl border border-medical/12 bg-pale/50 p-6 shadow-sm sm:p-8">
            <h2 className="mb-6 text-2xl font-semibold text-medical">Patient & Visit Details</h2>
            <AppointmentForm defaultDepartment={defaultDepartment} defaultDoctor={defaultDoctor} />
          </div>

          <aside className="space-y-4">
            <div className="rounded-2xl border border-js-red/25 bg-error-bg/50 p-5">
              <h2 className="flex items-center gap-2 text-lg font-semibold text-js-red">
                <Phone size={18} aria-hidden="true" />
                24/7 Emergency
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-dark/85">
                Experiencing chest pain, severe injury, or an acute medical emergency? Do not wait for an online slot.
              </p>
              <a
                href={contact.emergencyHref}
                className="btn mt-4 w-full bg-js-red text-sm text-white hover:opacity-95"
              >
                Call {contact.emergencyPhone}
              </a>
            </div>

            <div className="rounded-2xl border border-medical/12 bg-sky/70 p-5">
              <h2 className="flex items-center gap-2 text-lg font-semibold text-medical">
                <Clock size={18} aria-hidden="true" />
                Clinic Hours
              </h2>
              <ul className="mt-3 space-y-2 text-sm text-slate-dark/85">
                {contact.hours.map((h) => (
                  <li key={h.label}>
                    <strong className="text-medical">{h.label}:</strong> {h.value}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-medical/12 bg-white p-5">
              <h2 className="flex items-center gap-2 text-lg font-semibold text-medical">
                <ShieldCheck size={18} aria-hidden="true" />
                What to Bring
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-dark/80">
                Please arrive 15 minutes early with your CNIC, previous prescriptions, and recent lab reports.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
