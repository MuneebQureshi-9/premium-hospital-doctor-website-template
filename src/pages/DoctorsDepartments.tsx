import { useEffect, useMemo, useState } from "react";
import { Search, X, CalendarCheck, Clock } from "lucide-react";
import { useSearchParams } from "react-router-dom";
import DoctorCard from "../components/DoctorCard";
import DepartmentCards from "../components/DepartmentCards";
import AppointmentCTA from "../components/AppointmentCTA";
import { departments, type Doctor } from "../data";
import { getStoredDoctors } from "../lib/storage";
import { scrollToId } from "../hooks/useActions";

export default function DoctorsDepartments() {
  const [params] = useSearchParams();
  const initialDept = params.get("dept") ?? "All";

  const [q, setQ] = useState("");
  const [spec, setSpec] = useState(initialDept);
  const [profile, setProfile] = useState<Doctor | null>(null);
  const [dept, setDept] = useState("");
  const [selectedDoctor, setSelectedDoctor] = useState("");
  const [doctors] = useState<Doctor[]>(() => getStoredDoctors());

  useEffect(() => {
    const paramDept = params.get("dept");
    if (paramDept) setSpec(paramDept);
  }, [params]);

  const list = useMemo(
    () =>
      doctors.filter(
        (d) =>
          (spec === "All" || d.specialty === spec) &&
          `${d.name} ${d.specialty} ${d.qualification}`.toLowerCase().includes(q.trim().toLowerCase())
      ),
    [doctors, q, spec]
  );

  const enquire = (specialty: string, doctorName = "") => {
    setDept(specialty);
    setSelectedDoctor(doctorName);
    setProfile(null);
    setTimeout(() => scrollToId("appointment"), 50);
  };

  useEffect(() => {
    if (!profile) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setProfile(null);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [profile]);

  return (
    <>
      <section className="directory-page bg-sky px-5 pb-14 pt-24 sm:px-8 sm:pb-20 lg:pt-32">
        <div className="mx-auto grid max-w-[1560px] items-center gap-8 lg:grid-cols-[1fr_0.9fr] lg:gap-16">
          <div data-reveal>
            <h1 className="max-w-3xl text-4xl font-semibold leading-[1.04] text-medical sm:text-5xl lg:text-6xl">
              Find a Doctor. Explore Specialists.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-dark/85 sm:text-lg">
              Search our consultant directory by name, qualification, or department and view clinic timings.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="#doctors" className="btn btn-primary">
                Browse doctors
              </a>
              <a href="#departments" className="btn btn-ghost">
                Explore departments
              </a>
            </div>
          </div>
          <div className="w-full max-w-xl lg:justify-self-end" data-reveal data-delay="0.1">
            <label htmlFor="search" className="mb-2 block text-sm font-medium text-medical">
              Search doctors by name, qualification, or department
            </label>
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 text-medical/70"
                size={19}
                aria-hidden="true"
              />
              <input
                id="search"
                type="search"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Name, qualification, or specialty"
                className="field directory-search-input min-h-14 border-white bg-white/95 text-base shadow-[0_16px_34px_-24px_rgba(36,74,101,0.5)]"
              />
            </div>
          </div>
        </div>
      </section>

      <section id="doctors" className="directory-doctors-section bg-white px-5 py-16 sm:px-8 lg:py-20">
        <div className="mx-auto max-w-[1560px]">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div data-reveal>
              <h2 className="text-3xl font-semibold text-medical sm:text-4xl lg:text-5xl">Our Specialists</h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-dark/75">
                Filter by department to check specialist qualifications and clinic hours.
              </p>
            </div>
            <div className="flex gap-2 overflow-x-auto pb-2" role="group" aria-label="Filter doctors by department">
              {["All", ...departments.map((d) => d.title)].map((s) => (
                <button
                  key={s}
                  type="button"
                  aria-pressed={spec === s}
                  onClick={() => setSpec(s)}
                  className={`min-h-11 shrink-0 rounded-full border px-4 text-sm font-medium transition ${
                    spec === s
                      ? "border-medical bg-medical text-white"
                      : "border-medical/30 text-medical hover:bg-sky"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
          <p className="mt-6 text-sm text-neutral-600" aria-live="polite">
            {list.length} {list.length === 1 ? "doctor" : "doctors"} shown
          </p>
          {list.length ? (
            <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {list.map((d) => (
                <li key={d.id}>
                  <DoctorCard
                    doctor={d}
                    onProfile={() => setProfile(d)}
                    onBook={() => enquire(d.specialty, d.name)}
                  />
                </li>
              ))}
            </ul>
          ) : (
            <div className="mt-8 rounded-2xl border border-medical/15 bg-pale px-6 py-10 text-center">
              <p className="text-base font-medium text-medical">No doctors match your current filter.</p>
              <button
                type="button"
                onClick={() => {
                  setQ("");
                  setSpec("All");
                }}
                className="btn btn-ghost mt-4 text-sm"
              >
                Reset search & filter
              </button>
            </div>
          )}
        </div>
      </section>

      <section id="departments" className="directory-departments-section bg-sky px-5 py-16 sm:px-8 lg:py-20">
        <div className="mx-auto max-w-[1560px]">
          <div className="grid gap-4 lg:grid-cols-[1fr_0.75fr] lg:items-end">
            <h2 data-reveal className="max-w-2xl text-3xl font-semibold text-medical sm:text-4xl lg:text-5xl">
              Explore care areas
            </h2>
            <p data-reveal data-delay="0.08" className="max-w-xl text-sm leading-relaxed text-slate-dark/80">
              Choose any department to pre-fill your appointment request below.
            </p>
          </div>
          <div className="mt-9">
            <DepartmentCards items={departments} cta="Book department" onDetails={(d) => enquire(d.title)} />
          </div>
        </div>
      </section>

      <AppointmentCTA defaultDepartment={dept} defaultDoctor={selectedDoctor} />

      {profile && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${profile.name} profile`}
          className="fixed inset-0 z-60 grid place-items-center bg-slate-dark/70 p-4"
          onClick={() => setProfile(null)}
        >
          <div className="relative w-full max-w-lg rounded-2xl bg-white p-7 shadow-xl" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              aria-label="Close profile"
              onClick={() => setProfile(null)}
              className="absolute right-4 top-4 grid size-11 place-items-center rounded-full bg-sky text-medical hover:bg-medical hover:text-white"
            >
              <X size={20} />
            </button>
            <span className="rounded-full bg-sky px-3 py-1 text-xs font-semibold text-medical">
              {profile.specialty}
            </span>
            <h3 className="mt-4 text-3xl font-semibold text-medical">{profile.name}</h3>
            <p className="mt-1 font-medium text-slate-dark">{profile.qualification}</p>
            <p className="mt-2 flex items-center gap-1.5 text-sm text-medical">
              <Clock size={15} aria-hidden="true" />
              <span>{profile.timings}</span>
            </p>
            <p className="mt-4 text-sm leading-relaxed text-slate-dark/85">{profile.bio}</p>
            <button
              type="button"
              onClick={() => enquire(profile.specialty, profile.name)}
              className="btn btn-primary mt-6 w-full"
            >
              <CalendarCheck size={18} aria-hidden="true" /> Book Appointment
            </button>
          </div>
        </div>
      )}
    </>
  );
}
