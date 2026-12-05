import { Link } from "react-router-dom";
import { ArrowRight, CalendarCheck, Phone } from "lucide-react";
import DeptIcon from "../components/Icon";
import { contact, departments } from "../data";

export default function Departments() {
  return (
    <>
      <section className="bg-sky px-5 pb-14 pt-24 sm:px-8 sm:pb-18 lg:pt-32">
        <div className="mx-auto max-w-[1560px]">
          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-medical">Medical Services</p>
          <h1 className="mt-2 max-w-3xl text-4xl font-semibold leading-[1.05] text-medical sm:text-5xl lg:text-6xl">
            Departments & Specialized Care
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-dark/85 sm:text-lg">
            From 24/7 emergency response and diagnostic imaging to specialized outpatient clinics, JS Hospital brings
            coordinated care together in DHA Phase 1, Karachi.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link to="/appointments" className="btn btn-primary">
              <CalendarCheck size={18} aria-hidden="true" />
              Book an Appointment
            </Link>
            <a href={contact.emergencyHref} className="btn btn-ghost">
              <Phone size={17} aria-hidden="true" />
              Emergency: {contact.emergencyPhone}
            </a>
          </div>
        </div>
      </section>

      <section className="bg-white px-5 py-16 sm:px-8 lg:py-20" aria-label="All hospital departments">
        <div className="mx-auto grid max-w-[1560px] gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {departments.map((dept) => (
            <article
              key={dept.id}
              className="flex flex-col rounded-2xl border border-medical/12 bg-pale/50 p-6 shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="grid size-12 place-items-center rounded-xl bg-sky text-medical">
                  <DeptIcon name={dept.icon} className="size-6" />
                </span>
                <Link
                  to={`/doctors?dept=${encodeURIComponent(dept.title)}`}
                  className="text-xs font-semibold text-medical underline decoration-medical/35 underline-offset-4 hover:decoration-medical"
                >
                  View doctors
                </Link>
              </div>
              <h2 className="mt-5 text-2xl font-semibold text-medical">{dept.title}</h2>
              <p className="mt-2 text-sm font-medium text-medical/90">{dept.summary}</p>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-dark/80">{dept.description}</p>
              <Link
                to={`/appointments?dept=${encodeURIComponent(dept.title)}`}
                className="btn btn-primary mt-6 w-full text-sm"
              >
                <span>Book {dept.title}</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
