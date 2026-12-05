import { useEffect, useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { gallery } from "../data";

export default function Gallery({ title = "Moments of care", intro = "Illustrative stock photos for this showcase. Replace them with hospital-approved images before publication." }) {
  const [i, setI] = useState<number | null>(null);
  const n = gallery.length;

  useEffect(() => {
    if (i === null) return;
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") setI(null);
      if (e.key === "ArrowRight") setI((p) => (p === null ? p : (p + 1) % n));
      if (e.key === "ArrowLeft") setI((p) => (p === null ? p : (p - 1 + n) % n));
    };
    window.addEventListener("keydown", key);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", key); document.body.style.overflow = ""; };
  }, [i, n]);

  return (
    <section id="gallery" className="gallery-section bg-white px-5 py-16 sm:px-8 lg:py-20">
      <div className="mx-auto max-w-[1560px]">
        <div className="grid gap-4 lg:grid-cols-[1fr_0.75fr] lg:items-end lg:gap-16" data-reveal>
          <h2 className="max-w-2xl text-4xl font-semibold leading-tight text-medical sm:text-5xl">{title}</h2>
          <p className="max-w-xl text-sm leading-relaxed text-slate-dark/70">{intro}</p>
        </div>
        <ul className="mt-9 grid w-full min-w-0 gap-4 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr] lg:grid-rows-2">
          {gallery.map((g, idx) => (
            <li key={g.id} data-reveal data-delay={idx * 0.07} className={`min-w-0 ${idx === 0 ? "md:col-span-2 lg:col-span-1 lg:row-span-2" : ""}`}>
              <button type="button" onClick={() => setI(idx)} aria-label={`View illustrative photo: ${g.label}`} className={`group relative block w-full min-w-0 max-w-full overflow-hidden rounded-2xl bg-sky text-left ${idx === 0 ? "aspect-[4/3] md:aspect-[16/9] lg:aspect-auto lg:h-full lg:min-h-[30rem]" : "aspect-[16/9]"}`}>
                <img src={`${import.meta.env.BASE_URL}${g.image}`} alt={g.alt} className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-[1.025]" loading="lazy" />
                <span className="absolute inset-0 bg-gradient-to-t from-medical/85 via-medical/5 to-transparent" />
                <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 text-white sm:p-6">
                  <span className="text-lg font-semibold sm:text-xl">{g.label}</span>
                  <span className="shrink-0 text-xs text-white/80">Illustrative photo</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      {i !== null && (
        <div role="dialog" aria-modal="true" aria-label={`${gallery[i].label} photo preview`} className="fixed inset-0 z-[60] grid place-items-center bg-slate-dark/90 p-4" onClick={() => setI(null)}>
          <div className="relative w-full max-w-3xl" onClick={(e) => e.stopPropagation()}>
            <img src={`${import.meta.env.BASE_URL}${gallery[i].image}`} alt={gallery[i].alt} className="aspect-[4/3] w-full rounded-xl object-cover" />
            <p className="mt-3 text-center text-sm text-white/85">{gallery[i].label} · Illustrative image, not a JS Hospital photo</p>
            <button aria-label="Close" onClick={() => setI(null)} className="absolute -top-3 right-0 grid size-11 -translate-y-full place-items-center rounded-full bg-white text-medical"><X /></button>
            <button aria-label="Previous" onClick={() => setI((i - 1 + n) % n)} className="absolute left-2 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-white text-medical"><ChevronLeft /></button>
            <button aria-label="Next" onClick={() => setI((i + 1) % n)} className="absolute right-2 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-white text-medical"><ChevronRight /></button>
          </div>
        </div>
      )}
    </section>
  );
}
