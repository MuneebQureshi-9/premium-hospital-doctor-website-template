import { defaultDoctors, type Doctor } from "../data";

export interface AppointmentRecord {
  id: string;
  name: string;
  phone: string;
  email: string;
  department: string;
  doctor: string;
  date: string;
  timeSlot: string;
  message: string;
  status: "Pending" | "Confirmed" | "Completed";
  createdAt: string;
}

const APPOINTMENTS_KEY = "js_hospital_appointments_v1";
const DOCTORS_KEY = "js_hospital_doctors_v1";

function safeParse<T>(raw: string | null, fallback: T): T {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function getStoredDoctors(): Doctor[] {
  try {
    const saved = safeParse<Doctor[] | null>(localStorage.getItem(DOCTORS_KEY), null);
    if (saved && Array.isArray(saved) && saved.length > 0) return saved;
  } catch {
    // Fallback to defaultDoctors
  }
  return defaultDoctors;
}

export function saveStoredDoctors(list: Doctor[]): void {
  try {
    localStorage.setItem(DOCTORS_KEY, JSON.stringify(list));
  } catch {
    // Ignore storage quota errors
  }
}

export function getStoredAppointments(): AppointmentRecord[] {
  try {
    return safeParse<AppointmentRecord[]>(localStorage.getItem(APPOINTMENTS_KEY), []);
  } catch {
    return [];
  }
}

export function saveStoredAppointments(list: AppointmentRecord[]): void {
  try {
    localStorage.setItem(APPOINTMENTS_KEY, JSON.stringify(list));
  } catch {
    // Ignore storage quota errors
  }
}

export function updateAppointmentStatus(id: string, status: AppointmentRecord["status"]): AppointmentRecord[] {
  const updated = getStoredAppointments().map((item) => (item.id === id ? { ...item, status } : item));
  saveStoredAppointments(updated);
  return updated;
}

/**
 * Submits appointment to Netlify Forms (when deployed on Netlify) and stores a copy
 * in localStorage for immediate Admin dashboard visibility and local testing.
 */
export async function submitAppointment(
  payload: Omit<AppointmentRecord, "id" | "status" | "createdAt">
): Promise<{ record: AppointmentRecord; netlifySynced: boolean }> {
  const record: AppointmentRecord = {
    ...payload,
    id: `APT-${Date.now().toString(36).toUpperCase()}`,
    status: "Pending",
    createdAt: new Date().toISOString(),
  };

  let netlifySynced = false;
  try {
    const body = new URLSearchParams({
      "form-name": "appointment",
      name: payload.name,
      phone: payload.phone,
      email: payload.email,
      department: payload.department,
      doctor: payload.doctor,
      date: payload.date,
      timeSlot: payload.timeSlot,
      message: payload.message,
    });

    const res = await fetch("/", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: body.toString(),
    });
    netlifySynced = res.ok;
  } catch {
    // Offline or local Vite dev server without Netlify Forms
    netlifySynced = false;
  }

  const existing = getStoredAppointments();
  saveStoredAppointments([record, ...existing]);
  return { record, netlifySynced };
}
