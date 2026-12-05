import { FormEvent, useEffect, useMemo, useState } from "react";
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { departments } from "../data";
import { getStoredDoctors, submitAppointment, type AppointmentRecord } from "../lib/storage";

interface Values {
  name: string;
  phone: string;
  email: string;
  department: string;
  doctor: string;
  date: string;
  timeSlot: string;
  message: string;
}

const TIME_SLOTS = [
  "09:00 AM - 10:30 AM",
  "10:30 AM - 12:00 PM",
  "12:00 PM - 02:00 PM",
  "02:00 PM - 04:00 PM",
  "04:00 PM - 06:00 PM",
  "06:00 PM - 08:00 PM",
];

const empty: Values = {
  name: "",
  phone: "",
  email: "",
  department: "",
  doctor: "",
  date: "",
  timeSlot: "",
  message: "",
};

const today = () => {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 10);
};

function validate(v: Values) {
  const e: Partial<Record<keyof Values, string>> = {};
  if (v.name.trim().length < 2) e.name = "Please enter your full name.";
  if (!/^\+?[0-9\s-]{7,16}$/.test(v.phone.trim())) {
    e.phone = "Enter a valid phone number (7 to 16 digits).";
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) {
    e.email = "Please enter a valid email address.";
  }
  if (!v.department) e.department = "Please choose a department.";
  if (!v.doctor) e.doctor = "Please choose a doctor.";
  if (!v.date) e.date = "Please choose a preferred date.";
  else if (v.date < today()) e.date = "Preferred date cannot be in the past.";
  if (!v.timeSlot) e.timeSlot = "Please select a preferred time slot.";
  return e;
}

export default function AppointmentForm({
  defaultDepartment = "",
  defaultDoctor = "",
}: {
  defaultDepartment?: string;
  defaultDoctor?: string;
}) {
  const [v, setV] = useState<Values>({
    ...empty,
    department: defaultDepartment,
    doctor: defaultDoctor,
  });
  const [errors, setErrors] = useState<ReturnType<typeof validate>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState<AppointmentRecord | null>(null);

  const doctors = useMemo(() => getStoredDoctors(), []);
  const filteredDoctors = useMemo(() => {
    if (!v.department) return doctors;
    return doctors.filter((d) => d.specialty === v.department);
  }, [doctors, v.department]);

  useEffect(() => {
    if (defaultDepartment) {
      setV((p) => ({
        ...p,
        department: defaultDepartment,
        doctor: defaultDoctor || "",
      }));
    }
  }, [defaultDepartment, defaultDoctor]);

  const set = (k: keyof Values) => (e: { target: { value: string } }) => {
    const val = e.target.value;
    setV((p) => {
      if (k === "department") return { ...p, department: val, doctor: "" };
      return { ...p, [k]: val };
    });
    if (errors[k]) setErrors((prev) => ({ ...prev, [k]: undefined }));
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    const err = validate(v);
    setErrors(err);
    if (Object.keys(err).length > 0) return;

    setSubmitting(true);
    try {
      const { record } = await submitAppointment({
        name: v.name.trim(),
        phone: v.phone.trim(),
        email: v.email.trim(),
        department: v.department,
        doctor: v.doctor,
        date: v.date,
        timeSlot: v.timeSlot,
        message: v.message.trim(),
      });
      setConfirmed(record);
      setV(empty);
    } catch {
      setSubmitError("We could not save your booking right now. Please try again or call our reception.");
    } finally {
      setSubmitting(false);
    }
  };

  const Err = ({ k }: { k: keyof Values }) =>
    errors[k] ? (
      <p id={`${k}-err`} className="mt-1.5 text-sm font-medium text-js-red" role="alert">
        {errors[k]}
      </p>
    ) : null;

  const a = (k: keyof Values) => ({
    "aria-invalid": !!errors[k],
    "aria-describedby": errors[k] ? `${k}-err` : undefined,
  });

  if (confirmed) {
    return (
      <div role="status" className="rounded-2xl border border-success/25 bg-success-bg/50 px-6 py-8 text-center sm:px-8">
        <CheckCircle2 className="mx-auto text-success" size={48} aria-hidden="true" />
        <h3 className="mt-4 text-2xl font-semibold text-medical">Appointment Request Confirmed</h3>
        <p className="mt-2 text-base text-slate-dark">
          Thank you, <strong>{confirmed.name}</strong>. Your reference ID is{" "}
          <span className="font-mono font-semibold text-medical">{confirmed.id}</span>.
        </p>
        <dl className="mx-auto mt-5 grid max-w-md gap-2 rounded-xl bg-white p-4 text-left text-sm text-slate-dark shadow-sm sm:grid-cols-2">
          <div>
            <dt className="text-xs font-semibold uppercase text-neutral-600">Department</dt>
            <dd className="font-medium text-medical">{confirmed.department}</dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase text-neutral-600">Doctor</dt>
            <dd className="font-medium text-medical">{confirmed.doctor}</dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase text-neutral-600">Date</dt>
            <dd className="font-medium text-medical">{confirmed.date}</dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase text-neutral-600">Time Slot</dt>
            <dd className="font-medium text-medical">{confirmed.timeSlot}</dd>
          </div>
        </dl>
        <p className="mt-4 text-sm text-slate-dark/80">
          A confirmation notice has been logged for {confirmed.email}. Our reception desk will confirm your visit shortly.
        </p>
        <button type="button" className="btn btn-ghost mt-6" onClick={() => setConfirmed(null)}>
          Book another appointment
        </button>
      </div>
    );
  }

  return (
    <form
      name="appointment"
      method="POST"
      data-netlify="true"
      onSubmit={submit}
      noValidate
      className="appointment-form grid min-w-0 gap-x-8 gap-y-5 sm:grid-cols-2"
    >
      <input type="hidden" name="form-name" value="appointment" />

      {submitError && (
        <div role="alert" className="rounded-xl border border-js-red/30 bg-error-bg px-4 py-3 text-sm font-medium text-js-red sm:col-span-2">
          {submitError}
        </div>
      )}

      <div className="min-w-0">
        <label htmlFor="f-name" className="mb-1 block text-sm font-medium text-medical">
          Full Name <span className="text-js-red">*</span>
        </label>
        <input
          id="f-name"
          name="name"
          className="field"
          autoComplete="name"
          placeholder="e.g., Ali Hassan"
          value={v.name}
          onChange={set("name")}
          required
          {...a("name")}
        />
        <Err k="name" />
      </div>

      <div className="min-w-0">
        <label htmlFor="f-phone" className="mb-1 block text-sm font-medium text-medical">
          Phone Number <span className="text-js-red">*</span>
        </label>
        <input
          id="f-phone"
          name="phone"
          type="tel"
          className="field"
          autoComplete="tel"
          placeholder="e.g., +92 300 1234567"
          value={v.phone}
          onChange={set("phone")}
          required
          {...a("phone")}
        />
        <Err k="phone" />
      </div>

      <div className="min-w-0 sm:col-span-2">
        <label htmlFor="f-email" className="mb-1 block text-sm font-medium text-medical">
          Email Address <span className="text-js-red">*</span>
        </label>
        <input
          id="f-email"
          name="email"
          type="email"
          className="field"
          autoComplete="email"
          placeholder="e.g., name@example.com"
          value={v.email}
          onChange={set("email")}
          required
          {...a("email")}
        />
        <Err k="email" />
      </div>

      <div className="min-w-0">
        <label htmlFor="f-dept" className="mb-1 block text-sm font-medium text-medical">
          Department <span className="text-js-red">*</span>
        </label>
        <select
          id="f-dept"
          name="department"
          className="field"
          value={v.department}
          onChange={set("department")}
          required
          {...a("department")}
        >
          <option value="">Select a department</option>
          {departments.map((d) => (
            <option key={d.id} value={d.title}>
              {d.title}
            </option>
          ))}
        </select>
        <Err k="department" />
      </div>

      <div className="min-w-0">
        <label htmlFor="f-doctor" className="mb-1 block text-sm font-medium text-medical">
          Doctor <span className="text-js-red">*</span>
        </label>
        <select
          id="f-doctor"
          name="doctor"
          className="field"
          value={v.doctor}
          onChange={set("doctor")}
          required
          {...a("doctor")}
        >
          <option value="">
            {v.department ? `Select a ${v.department} specialist` : "Select a doctor"}
          </option>
          {filteredDoctors.map((doc) => (
            <option key={doc.id} value={doc.name}>
              {doc.name} ({doc.timings})
            </option>
          ))}
        </select>
        <Err k="doctor" />
      </div>

      <div className="min-w-0">
        <label htmlFor="f-date" className="mb-1 block text-sm font-medium text-medical">
          Preferred Date <span className="text-js-red">*</span>
        </label>
        <input
          id="f-date"
          name="date"
          type="date"
          min={today()}
          className="field"
          value={v.date}
          onChange={set("date")}
          required
          {...a("date")}
        />
        <Err k="date" />
      </div>

      <div className="min-w-0">
        <label htmlFor="f-slot" className="mb-1 block text-sm font-medium text-medical">
          Time Slot <span className="text-js-red">*</span>
        </label>
        <select
          id="f-slot"
          name="timeSlot"
          className="field"
          value={v.timeSlot}
          onChange={set("timeSlot")}
          required
          {...a("timeSlot")}
        >
          <option value="">Select a time slot</option>
          {TIME_SLOTS.map((slot) => (
            <option key={slot} value={slot}>
              {slot}
            </option>
          ))}
        </select>
        <Err k="timeSlot" />
      </div>

      <div className="min-w-0 sm:col-span-2">
        <label htmlFor="f-msg" className="mb-1 block text-sm font-medium text-medical">
          Symptoms or Notes (optional)
        </label>
        <textarea
          id="f-msg"
          name="message"
          rows={2}
          placeholder="Briefly describe your reason for visiting (optional)"
          className="field resize-y"
          value={v.message}
          onChange={set("message")}
        />
      </div>

      <div className="flex min-w-0 flex-col items-start gap-3 pt-2 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={submitting}
          className="btn btn-primary appointment-submit w-full sm:w-auto"
        >
          {submitting ? (
            <>
              <Loader2 size={17} className="animate-spin" aria-hidden="true" />
              <span>Booking...</span>
            </>
          ) : (
            <>
              <span>Confirm Appointment</span>
              <ArrowRight size={17} aria-hidden="true" />
            </>
          )}
        </button>
        <p className="max-w-[22rem] text-xs leading-relaxed text-neutral-600 sm:text-right">
          Your booking is saved immediately and synced with Netlify Forms when hosted online.
        </p>
      </div>
    </form>
  );
}
