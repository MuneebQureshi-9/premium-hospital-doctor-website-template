import { CalendarCheck, Clock } from "lucide-react";
import type { Doctor } from "../data";

export default function DoctorCard({
  doctor,
  onBook,
  onProfile,
  showActions = true,
}: {
  doctor: Doctor;
  onBook?: () => void;
  onProfile?: () => void;
  showActions?: boolean;
}) {
  return (
    <article className="flex h-full flex-col rounded-xl bg-[#2f5f9c] p-2.5 text-white shadow-sm">
      <div className="relative aspect-[3/4] overflow-hidden rounded-lg bg-[#eaf3f5]">
        <img
          src={`${import.meta.env.BASE_URL}${doctor.image}`}
          alt={`${doctor.name}, ${doctor.specialty} specialist at JS Hospital`}
          className="size-full object-cover object-top"
          width={600}
          height={800}
          loading="lazy"
        />
        <span className="absolute left-2.5 top-2.5 rounded-full bg-white/95 px-2.5 py-1 text-xs font-semibold text-medical">
          {doctor.specialty}
        </span>
      </div>
      <div className="flex flex-1 flex-col px-1.5 pb-1.5 pt-3">
        <h3 className="text-lg font-semibold leading-snug">{doctor.name}</h3>
        <p className="mt-1 text-sm leading-snug text-white/90">{doctor.qualification}</p>
        <p className="mt-2 flex items-center gap-1.5 text-xs text-white/90">
          <Clock size={14} className="shrink-0" aria-hidden="true" />
          <span>{doctor.timings}</span>
        </p>
        {!showActions && (
          <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-white/85">{doctor.bio}</p>
        )}
        {showActions && (onBook || onProfile) && (
          <div className="mt-auto flex flex-col gap-2 pt-4">
            {onProfile && (
              <button
                type="button"
                onClick={onProfile}
                className="btn w-full border border-white/50 bg-transparent text-white hover:bg-white/15"
              >
                View Profile
              </button>
            )}
            {onBook && (
              <button
                type="button"
                onClick={onBook}
                className="btn w-full bg-white text-medical hover:bg-sky"
              >
                <CalendarCheck size={18} aria-hidden="true" /> Book Appointment
              </button>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
