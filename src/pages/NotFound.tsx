import { Link } from "react-router-dom";
import { ArrowLeft, CalendarCheck } from "lucide-react";

export default function NotFound() {
  return (
    <section className="bg-sky px-5 pb-24 pt-32 text-center sm:px-8 lg:pt-40">
      <div className="mx-auto max-w-xl">
        <p className="text-sm font-semibold uppercase tracking-widest text-js-red">404 Error</p>
        <h1 className="mt-3 text-4xl font-semibold text-medical sm:text-5xl">Page Not Found</h1>
        <p className="mt-4 text-base leading-relaxed text-slate-dark/85">
          The page you are looking for may have moved or does not exist. Use the links below to return home or book an
          appointment.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link to="/" className="btn btn-primary">
            <ArrowLeft size={17} aria-hidden="true" />
            Back to Home
          </Link>
          <Link to="/appointments" className="btn btn-ghost">
            <CalendarCheck size={17} aria-hidden="true" />
            Book Appointment
          </Link>
        </div>
      </div>
    </section>
  );
}
