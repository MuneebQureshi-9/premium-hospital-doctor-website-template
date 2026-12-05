import { CalendarCheck } from "lucide-react";
import type { Doctor } from "../data";

export default function DoctorCard({ doctor, onBook, onProfile, showActions = true }: { doctor: Doctor; onBook?: () => void; onProfile?: () => void; showActions?: boolean }) {
  return (
    <article className="flex h-full flex-col rounded-lg bg-[#2f5f9c] p-2.5 text-white">
      <div className="relative aspect-[3/4] overflow-hidden rounded-md bg-[#eaf3f5]">
        <img src={`${import.meta.env.BASE_URL}${doctor.image}`} alt={`Portrait representing ${doctor.specialty}`} className="size-full object-cover object-top" />
        <span className="absolute left-2.5 top-2.5 rounded-full bg-white/95 px-2.5 py-1 text-[10px] font-medium text-medical">{doctor.specialty}</span>
        <span className="absolute bottom-2.5 left-2.5 rounded-full bg-medical/90 px-2.5 py-1 text-[10px] font-medium text-white">Sample profile</span>
      </div>
      <div className="flex flex-1 flex-col px-1.5 pb-1.5 pt-3">
        <h3 className="text-lg font-medium leading-snug">{doctor.name}</h3>
        <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-white/85">{showActions ? doctor.qualification : doctor.bio}</p>
        {showActions && (onBook || onProfile) && (
          <div className="mt-auto flex flex-col gap-2 pt-4">
            {onProfile && <button onClick={onProfile} className="btn w-full border border-white/40 bg-transparent text-white hover:bg-white/10">View Profile</button>}
            {onBook && <button onClick={onBook} className="btn w-full bg-white text-medical hover:bg-sky"><CalendarCheck size={18} /> Book Appointment</button>}
          </div>
        )}
      </div>
    </article>
  );
}
