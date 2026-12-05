import { FormEvent, useEffect, useState } from "react";
import { Lock, LogOut, Pencil, Plus, CheckCircle2, Calendar, Stethoscope } from "lucide-react";
import { departments, type Doctor } from "../data";
import {
  getStoredAppointments,
  getStoredDoctors,
  saveStoredDoctors,
  updateAppointmentStatus,
  type AppointmentRecord,
} from "../lib/storage";

// Demo passcode for static hosting; override via VITE_ADMIN_PASSCODE in Netlify env vars.
const ADMIN_PASSCODE = import.meta.env.VITE_ADMIN_PASSCODE || "jshospital2026";
const SESSION_KEY = "js_hospital_admin_auth";

const emptyDoctorForm: Omit<Doctor, "id"> = {
  name: "",
  qualification: "",
  specialty: departments[0].title,
  timings: "",
  bio: "",
  image: "maledoctor-image.webp",
};

export default function Admin() {
  const [authed, setAuthed] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem(SESSION_KEY) === "1";
    } catch {
      return false;
    }
  });
  const [passcode, setPasscode] = useState("");
  const [authError, setAuthError] = useState("");
  const [loading, setLoading] = useState(true);
  const [appointments, setAppointments] = useState<AppointmentRecord[]>([]);
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [docForm, setDocForm] = useState<Omit<Doctor, "id">>(emptyDoctorForm);
  const [docMsg, setDocMsg] = useState("");
  const [docError, setDocError] = useState("");

  useEffect(() => {
    if (!authed) {
      setLoading(false);
      return;
    }
    setLoading(true);
    const t = window.setTimeout(() => {
      setAppointments(getStoredAppointments());
      setDoctors(getStoredDoctors());
      setLoading(false);
    }, 150);
    return () => window.clearTimeout(t);
  }, [authed]);

  const handleLogin = (e: FormEvent) => {
    e.preventDefault();
    if (passcode.trim() === ADMIN_PASSCODE) {
      setAuthError("");
      setAuthed(true);
      try {
        sessionStorage.setItem(SESSION_KEY, "1");
      } catch {
        // Ignore sessionStorage errors
      }
    } else {
      setAuthError("Invalid passcode. Please try again.");
    }
  };

  const handleLogout = () => {
    setAuthed(false);
    setPasscode("");
    try {
      sessionStorage.removeItem(SESSION_KEY);
    } catch {
      // Ignore sessionStorage errors
    }
  };

  const handleStatusChange = (id: string, status: AppointmentRecord["status"]) => {
    setAppointments(updateAppointmentStatus(id, status));
  };

  const startEditDoctor = (doc: Doctor) => {
    setEditingId(doc.id);
    setDocForm({
      name: doc.name,
      qualification: doc.qualification,
      specialty: doc.specialty,
      timings: doc.timings,
      bio: doc.bio,
      image: doc.image,
    });
    setDocMsg("");
    setDocError("");
  };

  const handleSaveDoctor = (e: FormEvent) => {
    e.preventDefault();
    setDocMsg("");
    setDocError("");

    if (docForm.name.trim().length < 3 || docForm.qualification.trim().length < 2 || !docForm.timings.trim()) {
      setDocError("Please fill in the doctor's name, qualification, and timings.");
      return;
    }

    let updated: Doctor[];
    if (editingId) {
      updated = doctors.map((d) => (d.id === editingId ? { ...docForm, id: editingId } : d));
      setDocMsg(`Updated ${docForm.name}.`);
    } else {
      const newDoc: Doctor = { ...docForm, id: `doc-${Date.now().toString(36)}` };
      updated = [newDoc, ...doctors];
      setDocMsg(`Added ${docForm.name}.`);
    }

    setDoctors(updated);
    saveStoredDoctors(updated);
    setEditingId(null);
    setDocForm(emptyDoctorForm);
  };

  if (!authed) {
    return (
      <section className="bg-sky px-5 pb-24 pt-28 sm:px-8 lg:pt-36">
        <div className="mx-auto max-w-md rounded-3xl border border-medical/12 bg-white p-7 shadow-sm sm:p-9">
          <div className="grid size-12 place-items-center rounded-2xl bg-sky text-medical">
            <Lock size={22} aria-hidden="true" />
          </div>
          <h1 className="mt-5 text-3xl font-semibold text-medical">Staff Admin Portal</h1>
          <p className="mt-2 text-sm text-slate-dark/80">
            Sign in to view patient appointment requests and manage doctor profiles.
          </p>
          <p className="mt-2 rounded-lg bg-pale px-3 py-2 text-xs text-medical">
            Demo passcode: <code className="font-mono font-semibold">jshospital2026</code>
          </p>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label htmlFor="admin-pass" className="mb-1.5 block text-sm font-medium text-medical">
                Admin Passcode
              </label>
              <input
                id="admin-pass"
                type="password"
                className="field"
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                placeholder="Enter passcode"
                required
                aria-invalid={!!authError}
              />
              {authError && (
                <p className="mt-1.5 text-sm font-medium text-js-red" role="alert">
                  {authError}
                </p>
              )}
            </div>
            <button type="submit" className="btn btn-primary w-full">
              Sign In
            </button>
          </form>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-pale px-5 pb-20 pt-24 sm:px-8 lg:pt-32">
      <div className="mx-auto max-w-[1560px]">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-medical/15 pb-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-medical">Staff Portal</p>
            <h1 className="mt-1 text-3xl font-semibold text-medical sm:text-4xl">Hospital Admin Dashboard</h1>
          </div>
          <button type="button" onClick={handleLogout} className="btn btn-ghost text-sm">
            <LogOut size={16} aria-hidden="true" />
            Sign Out
          </button>
        </div>

        {loading ? (
          <div className="py-16 text-center text-medical" role="status">
            Loading appointments and doctor records...
          </div>
        ) : (
          <div className="mt-8 grid gap-10 lg:grid-cols-[1.25fr_0.95fr]">
            {/* Appointments Panel */}
            <div className="rounded-2xl border border-medical/12 bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between gap-3">
                <h2 className="flex items-center gap-2 text-2xl font-semibold text-medical">
                  <Calendar size={22} aria-hidden="true" />
                  Appointments ({appointments.length})
                </h2>
              </div>

              {appointments.length === 0 ? (
                <div className="mt-6 rounded-xl border border-dashed border-medical/25 bg-pale/60 px-6 py-10 text-center">
                  <p className="text-base font-medium text-medical">No appointments recorded yet.</p>
                  <p className="mt-1 text-sm text-slate-dark/75">
                    Submit a booking on the Appointments page to see it listed here.
                  </p>
                </div>
              ) : (
                <ul className="mt-5 space-y-3">
                  {appointments.map((apt) => (
                    <li
                      key={apt.id}
                      className="rounded-xl border border-medical/12 bg-pale/50 p-4 text-sm text-slate-dark"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <p className="font-semibold text-medical">
                            {apt.name}{" "}
                            <span className="ml-2 font-mono text-xs font-normal text-neutral-600">{apt.id}</span>
                          </p>
                          <p className="mt-0.5 text-slate-dark/80">
                            {apt.department} with <strong>{apt.doctor}</strong>
                          </p>
                          <p className="mt-0.5 text-xs text-neutral-600">
                            {apt.date} | {apt.timeSlot} | {apt.phone} | {apt.email}
                          </p>
                          {apt.message && <p className="mt-2 text-xs italic text-slate-dark/80">"{apt.message}"</p>}
                        </div>
                        <div>
                          <label htmlFor={`status-${apt.id}`} className="sr-only">
                            Status for {apt.name}
                          </label>
                          <select
                            id={`status-${apt.id}`}
                            value={apt.status}
                            onChange={(e) =>
                              handleStatusChange(apt.id, e.target.value as AppointmentRecord["status"])
                            }
                            className="min-h-10 rounded-lg border border-medical/25 bg-white px-3 text-xs font-semibold text-medical"
                          >
                            <option value="Pending">Pending</option>
                            <option value="Confirmed">Confirmed</option>
                            <option value="Completed">Completed</option>
                          </select>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Doctors Management Panel */}
            <div className="space-y-6">
              <div className="rounded-2xl border border-medical/12 bg-white p-6 shadow-sm">
                <h2 className="flex items-center gap-2 text-2xl font-semibold text-medical">
                  <Stethoscope size={22} aria-hidden="true" />
                  {editingId ? "Edit Doctor" : "Add New Doctor"}
                </h2>

                <form onSubmit={handleSaveDoctor} className="mt-5 space-y-4">
                  {docError && (
                    <p role="alert" className="rounded-lg bg-error-bg px-3 py-2 text-sm font-medium text-js-red">
                      {docError}
                    </p>
                  )}
                  {docMsg && (
                    <p role="status" className="flex items-center gap-2 rounded-lg bg-success-bg px-3 py-2 text-sm font-medium text-success">
                      <CheckCircle2 size={16} aria-hidden="true" />
                      {docMsg}
                    </p>
                  )}

                  <div>
                    <label htmlFor="doc-name" className="mb-1 block text-sm font-medium text-medical">
                      Doctor Name
                    </label>
                    <input
                      id="doc-name"
                      className="field"
                      value={docForm.name}
                      onChange={(e) => setDocForm((p) => ({ ...p, name: e.target.value }))}
                      placeholder="e.g., Dr. Zainab Ali"
                      required
                    />
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="doc-spec" className="mb-1 block text-sm font-medium text-medical">
                        Department
                      </label>
                      <select
                        id="doc-spec"
                        className="field"
                        value={docForm.specialty}
                        onChange={(e) => setDocForm((p) => ({ ...p, specialty: e.target.value }))}
                      >
                        {departments.map((d) => (
                          <option key={d.id} value={d.title}>
                            {d.title}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="doc-img" className="mb-1 block text-sm font-medium text-medical">
                        Portrait Photo
                      </label>
                      <select
                        id="doc-img"
                        className="field"
                        value={docForm.image}
                        onChange={(e) => setDocForm((p) => ({ ...p, image: e.target.value }))}
                      >
                        <option value="maledoctor-image.webp">Male Doctor Portrait</option>
                        <option value="femaledoctor-image.webp">Female Doctor Portrait</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="doc-qual" className="mb-1 block text-sm font-medium text-medical">
                      Qualifications
                    </label>
                    <input
                      id="doc-qual"
                      className="field"
                      value={docForm.qualification}
                      onChange={(e) => setDocForm((p) => ({ ...p, qualification: e.target.value }))}
                      placeholder="e.g., MBBS, FCPS (Medicine)"
                      required
                    />
                  </div>

                  <div>
                    <label htmlFor="doc-time" className="mb-1 block text-sm font-medium text-medical">
                      Clinic Timings
                    </label>
                    <input
                      id="doc-time"
                      className="field"
                      value={docForm.timings}
                      onChange={(e) => setDocForm((p) => ({ ...p, timings: e.target.value }))}
                      placeholder="e.g., Mon - Fri, 2:00 PM - 6:00 PM"
                      required
                    />
                  </div>

                  <div>
                    <label htmlFor="doc-bio" className="mb-1 block text-sm font-medium text-medical">
                      Short Bio
                    </label>
                    <textarea
                      id="doc-bio"
                      rows={2}
                      className="field resize-y"
                      value={docForm.bio}
                      onChange={(e) => setDocForm((p) => ({ ...p, bio: e.target.value }))}
                      placeholder="Brief clinical focus"
                    />
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <button type="submit" className="btn btn-primary text-sm">
                      <Plus size={16} aria-hidden="true" />
                      {editingId ? "Save Changes" : "Add Doctor"}
                    </button>
                    {editingId && (
                      <button
                        type="button"
                        onClick={() => {
                          setEditingId(null);
                          setDocForm(emptyDoctorForm);
                        }}
                        className="btn btn-ghost text-sm"
                      >
                        Cancel Edit
                      </button>
                    )}
                  </div>
                </form>
              </div>

              <div className="rounded-2xl border border-medical/12 bg-white p-6 shadow-sm">
                <h2 className="text-xl font-semibold text-medical">Current Doctors ({doctors.length})</h2>
                <ul className="mt-4 divide-y divide-medical/10">
                  {doctors.map((d) => (
                    <li key={d.id} className="flex items-center justify-between gap-3 py-3 text-sm">
                      <div>
                        <p className="font-semibold text-medical">{d.name}</p>
                        <p className="text-xs text-neutral-600">
                          {d.specialty} | {d.timings}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => startEditDoctor(d)}
                        className="inline-flex min-h-11 items-center gap-1.5 rounded-lg border border-medical/25 px-3 text-xs font-semibold text-medical hover:bg-sky"
                      >
                        <Pencil size={14} aria-hidden="true" />
                        Edit
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
