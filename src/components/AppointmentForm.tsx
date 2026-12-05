import { FormEvent, useEffect, useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { departments } from "../data";

interface Values { name: string; phone: string; department: string; date: string; message: string }
const empty: Values = { name: "", phone: "", department: "", date: "", message: "" };
const today = () => { const d = new Date(); d.setMinutes(d.getMinutes() - d.getTimezoneOffset()); return d.toISOString().slice(0, 10); };

function validate(v: Values) {
  const e: Partial<Record<keyof Values, string>> = {};
  if (v.name.trim().length < 2) e.name = "Please enter your full name.";
  if (!/^\+?[0-9\s-]{7,16}$/.test(v.phone.trim())) e.phone = "Enter a valid phone number (7 to 16 digits).";
  if (!v.department) e.department = "Please choose a department.";
  if (!v.date) e.date = "Please choose a preferred date.";
  else if (v.date < today()) e.date = "Preferred date cannot be in the past.";
  return e;
}

/** Front-end demonstration only. No data is sent anywhere. Hook up a backend or form service later. */
export default function AppointmentForm({ defaultDepartment = "" }: { defaultDepartment?: string }) {
  const [v, setV] = useState<Values>({ ...empty, department: defaultDepartment });
  const [errors, setErrors] = useState<ReturnType<typeof validate>>({});
  const [done, setDone] = useState(false);

  useEffect(() => { if (defaultDepartment) setV((p) => ({ ...p, department: defaultDepartment })); }, [defaultDepartment]);

  const set = (k: keyof Values) => (e: { target: { value: string } }) => setV((p) => ({ ...p, [k]: e.target.value }));
  const submit = (e: FormEvent) => {
    e.preventDefault();
    const err = validate(v);
    setErrors(err);
    if (Object.keys(err).length === 0) { setDone(true); setV(empty); }
  };
  const Err = ({ k }: { k: keyof Values }) => errors[k] ? <p id={`${k}-err`} className="mt-1 text-sm text-js-red">{errors[k]}</p> : null;
  const a = (k: keyof Values) => ({ "aria-invalid": !!errors[k], "aria-describedby": errors[k] ? `${k}-err` : undefined });

  if (done) {
    return (
      <div role="status" className="rounded-2xl bg-sky px-6 py-8 text-center sm:px-8">
        <CheckCircle2 className="mx-auto text-medical" size={48} />
        <h3 className="mt-4 text-2xl font-semibold text-medical">Enquiry received (demonstration)</h3>
        <p className="mt-2 text-slate-dark/80">This is a demonstration form. No appointment has been booked and no information was sent.</p>
        <button className="btn btn-ghost mt-6" onClick={() => setDone(false)}>Send another demo enquiry</button>
      </div>
    );
  }
  return (
    <form onSubmit={submit} noValidate className="appointment-form grid min-w-0 gap-x-10 gap-y-6 sm:grid-cols-2">
      <div className="min-w-0"><label htmlFor="f-name" className="sr-only">Your name</label><input id="f-name" className="field" autoComplete="name" placeholder="Enter your name" value={v.name} onChange={set("name")} {...a("name")} /><Err k="name" /></div>
      <div className="min-w-0"><label htmlFor="f-phone" className="sr-only">Phone number</label><input id="f-phone" type="tel" className="field" autoComplete="tel" placeholder="Enter your phone number" value={v.phone} onChange={set("phone")} {...a("phone")} /><Err k="phone" /></div>
      <div className="min-w-0"><label htmlFor="f-dept" className="sr-only">Department</label>
        <select id="f-dept" className="field" value={v.department} onChange={set("department")} {...a("department")}>
          <option value="">Select a department</option>
          {departments.map((d) => <option key={d.id} value={d.title}>{d.title} (sample)</option>)}
        </select><Err k="department" /></div>
      <div className="min-w-0"><label htmlFor="f-date" className="sr-only">Preferred date</label><input id="f-date" type="date" min={today()} className="field" value={v.date} onChange={set("date")} {...a("date")} /><Err k="date" /></div>
      <div className="min-w-0 sm:col-span-2"><label htmlFor="f-msg" className="sr-only">Message (optional)</label><textarea id="f-msg" rows={2} placeholder="Message (optional)" className="field resize-y" value={v.message} onChange={set("message")} /></div>
      <div className="flex min-w-0 flex-col items-start gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <button type="submit" className="btn btn-primary appointment-submit w-full sm:w-auto">
          Send enquiry <ArrowRight size={17} aria-hidden="true" />
        </button>
        <p className="max-w-[22rem] text-xs leading-relaxed text-slate-dark/70 sm:text-right">
          Demonstration form only. Submitting does not book an appointment or send your information.
        </p>
      </div>
    </form>
  );
}
