import { useEffect, useMemo, useState } from "react";
import { Search, X, CalendarCheck } from "lucide-react";
import DoctorCard from "../components/DoctorCard";
import DepartmentCards from "../components/DepartmentCards";
import AppointmentCTA from "../components/AppointmentCTA";
import { departments, doctors, type Doctor } from "../data";
import { scrollToId } from "../hooks/useActions";

export default function DoctorsDepartments() {
  const [q, setQ] = useState("");
  const [spec, setSpec] = useState("All");
  const [profile, setProfile] = useState<Doctor | null>(null);
  const [dept, setDept] = useState("");

  const list = useMemo(() => doctors.filter((d) =>
    (spec === "All" || d.specialty === spec) && `${d.name} ${d.specialty} ${d.qualification}`.toLowerCase().includes(q.trim().toLowerCase())), [q, spec]);

  const enquire = (specialty: string) => { setDept(specialty); setProfile(null); setTimeout(() => scrollToId("appointment"), 50); };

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
            <h1 className="max-w-3xl text-5xl font-semibold leading-[1.02] text-medical sm:text-6xl lg:text-7xl">Find a doctor. Explore your options.</h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-dark/80 sm:text-lg">
              Search the sample profiles and department listings prepared for this JS Hospital showcase.
            </p>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-dark/65">
              Official names, credentials, services and availability need hospital confirmation.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="#doctors" className="btn btn-primary">Browse sample doctors</a>
              <a href="#departments" className="btn btn-ghost">Explore departments</a>
            </div>
          </div>
          <div className="w-full max-w-xl lg:justify-self-end" data-reveal data-delay="0.1">
            <label htmlFor="search" className="mb-2 block text-sm font-medium text-medical">Search sample doctor profiles</label>
            <div className="relative">
              <Search className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 text-medical/60" size={19} aria-hidden="true" />
              <input id="search" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Name, qualification or specialty" className="field directory-search-input min-h-14 border-white bg-white/90 text-base shadow-[0_16px_34px_-24px_rgba(36,74,101,0.5)]" />
            </div>
          </div>
        </div>
      </section>

      <section id="doctors" className="directory-doctors-section bg-white px-5 py-16 sm:px-8 lg:py-20">
        <div className="mx-auto max-w-[1560px]">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div data-reveal>
              <h2 className="text-4xl font-semibold text-medical sm:text-5xl">Browse doctor profiles</h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-dark/70">All profiles on this page are demonstrations and do not represent confirmed JS Hospital staff.</p>
            </div>
            <div className="flex gap-2 overflow-x-auto pb-2" role="group" aria-label="Filter sample profiles by specialty">
              {["All", ...departments.map((d) => d.title)].map((s) => (
                <button key={s} type="button" aria-pressed={spec === s} onClick={() => setSpec(s)} className={`min-h-11 shrink-0 rounded-full border px-4 text-sm font-medium transition ${spec === s ? "border-medical bg-medical text-white" : "border-medical/30 text-medical hover:bg-sky"}`}>{s}</button>
              ))}
            </div>
          </div>
          <p className="mt-6 text-sm text-slate-dark/60" aria-live="polite">{list.length} sample {list.length === 1 ? "profile" : "profiles"} shown</p>
          {list.length ? (
            <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {list.map((d) => <li key={d.id}><DoctorCard doctor={d} onProfile={() => setProfile(d)} onBook={() => enquire(d.specialty)} /></li>)}
            </ul>
          ) : <p className="mt-8 border-y border-medical/15 py-8 text-center text-slate-dark/70">No sample profiles match that search. Try a different name or specialty.</p>}
        </div>
      </section>

      <section id="departments" className="directory-departments-section bg-sky px-5 py-16 sm:px-8 lg:py-20">
        <div className="mx-auto max-w-[1560px]">
          <div className="grid gap-4 lg:grid-cols-[1fr_0.75fr] lg:items-end">
            <h2 data-reveal className="max-w-2xl text-4xl font-semibold text-medical sm:text-5xl">Explore care areas</h2>
            <p data-reveal data-delay="0.08" className="max-w-xl text-sm leading-relaxed text-slate-dark/70">
              These department descriptions are illustrative placeholders. Confirm current services with JS Hospital before publication.
            </p>
          </div>
          <div className="mt-9"><DepartmentCards items={departments} cta="Make an enquiry" onDetails={(d) => enquire(d.title)} /></div>
        </div>
      </section>

      <AppointmentCTA defaultDepartment={dept} />

      {profile && (
        <div role="dialog" aria-modal="true" aria-label={`${profile.name} profile`} className="fixed inset-0 z-60 grid place-items-center bg-slate-dark/70 p-4" onClick={() => setProfile(null)}>
          <div className="relative w-full max-w-lg rounded-2xl bg-white p-7" onClick={(e) => e.stopPropagation()}>
            <button aria-label="Close profile" onClick={() => setProfile(null)} className="absolute right-4 top-4 grid size-11 place-items-center rounded-full bg-sky text-medical"><X /></button>
            <span className="rounded-full bg-js-red/10 px-3 py-1 text-xs font-medium text-js-red">Demonstration profile</span>
            <h3 className="mt-4 text-3xl font-semibold text-medical">{profile.name}</h3>
            <p className="mt-1 font-medium">{profile.specialty}</p><p className="text-slate-dark/70">{profile.qualification}</p>
            <p className="mt-4 text-slate-dark/80">{profile.bio}</p>
            <button onClick={() => enquire(profile.specialty)} className="btn btn-primary mt-6 w-full"><CalendarCheck size={18} /> Appointment enquiry</button>
          </div>
        </div>
      )}
    </>
  );
}
