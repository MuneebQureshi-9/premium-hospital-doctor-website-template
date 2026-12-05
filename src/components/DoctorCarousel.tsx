import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import DoctorCard from "./DoctorCard";
import { doctors } from "../data";

export default function DoctorCarousel() {
  const ref = useRef<HTMLUListElement>(null);
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const on = () => {
      const card = el.firstElementChild as HTMLElement | null;
      if (!card) return;
      const step = card.getBoundingClientRect().width + 16;
      setIdx(Math.min(doctors.length - 1, Math.round(el.scrollLeft / step)));
    };
    el.addEventListener("scroll", on, { passive: true });
    return () => el.removeEventListener("scroll", on);
  }, []);
  const move = (dir: number) => {
    const el = ref.current;
    const card = el?.firstElementChild as HTMLElement | null | undefined;
    if (el && card) el.scrollBy({ left: dir * (card.getBoundingClientRect().width + 16), behavior: "smooth" });
  };
  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <section className="home-specialists-section relative overflow-hidden bg-white px-5 py-8 sm:px-8 lg:h-[39rem] lg:px-6 lg:py-6" aria-labelledby="home-specialists-title">
      <span className="absolute right-5 top-7 text-xs font-medium text-medical/70 sm:right-8 sm:top-8 lg:right-6 lg:top-8">SPECIALISTS</span>
      <div className="mx-auto grid max-w-[1740px] gap-8 lg:h-full lg:min-h-[36rem] lg:grid-cols-[minmax(0,0.625fr)_minmax(0,1fr)] lg:gap-6">
        <div className="flex flex-col pt-8 lg:py-2">
          <div>
            <h2 id="home-specialists-title" className="max-w-[24rem] text-[2.125rem] font-semibold leading-[1.02] text-medical sm:text-[2.4rem]">
              <span className="flex flex-nowrap items-center gap-x-1 whitespace-nowrap">
                <span>Meet the minds</span>
                <span className="inline-flex shrink-0 items-center" aria-hidden="true">
                  {doctors.slice(0, 3).map((doctor, i) => (
                    <img key={doctor.id} src={`${import.meta.env.BASE_URL}${doctor.image}`} alt="" className={`size-6 rounded-full border-2 border-white bg-sky object-cover object-top ${i > 0 ? "-ml-2" : ""}`} />
                  ))}
                  <span className="-ml-2 grid size-6 place-items-center rounded-full border-2 border-white bg-medical text-[8px] font-semibold text-white">+3</span>
                </span>
              </span>
              <span className="block">behind your care</span>
            </h2>
            <p className="mt-5 max-w-[23rem] text-sm leading-[1.5] text-slate-dark/85 sm:text-base">Explore our specialist profiles and the care areas represented across JS Hospital.</p>
            <p className="mt-2 max-w-[23rem] text-xs leading-relaxed text-slate-dark/65">Sample profiles shown while official names, credentials and availability are confirmed.</p>
            <Link to="/doctors" className="btn btn-ghost mt-6 min-h-10 border-medical/35 px-4 text-sm">
              View all specialists <ArrowRight size={16} />
            </Link>
          </div>
          <div className="mt-8 flex items-center gap-4 text-medical lg:mt-auto">
            <button aria-label="Previous doctor" onClick={() => move(-1)} disabled={idx === 0} className="grid size-9 place-items-center rounded-full border border-medical/20 transition hover:border-medical/50 hover:bg-sky disabled:opacity-40"><ArrowLeft size={15} /></button>
            <span aria-live="polite" className="min-w-8 text-center text-xs tabular-nums">{pad(Math.min(idx + 1, doctors.length))}/{pad(doctors.length)}</span>
            <button aria-label="Next doctor" onClick={() => move(1)} disabled={idx >= doctors.length - 1} className="grid size-9 place-items-center rounded-full border border-medical/45 transition hover:bg-sky disabled:opacity-40"><ArrowRight size={15} /></button>
          </div>
        </div>
        <div className="min-w-0 lg:self-end">
          <ul ref={ref} className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-2 sm:-mx-8 sm:gap-4 sm:px-8 lg:mx-0 lg:gap-3 lg:px-0" aria-label="Sample specialists">
            {doctors.map((d) => (
              <li key={d.id} className="h-[26rem] w-[14.5rem] shrink-0 snap-start xl:w-[16rem]">
                <DoctorCard doctor={d} showActions={false} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
