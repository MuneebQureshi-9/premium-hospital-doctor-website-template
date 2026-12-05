import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import type { Department } from "../data";

/** Featured cards expand on hover or tap while keeping their copy clear on touch screens. */
export default function DepartmentCards({ items, onDetails, cta = "View Details", featured = false }: { items: Department[]; onDetails: (d: Department) => void; cta?: string; featured?: boolean }) {
  const [active, setActive] = useState<number | null>(featured ? null : 0);
  const hasHoverPointer = () => window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  if (featured) {
    return (
      <div
        className="flex flex-col gap-3 lg:h-64 lg:flex-row"
        onPointerLeave={(event) => { if (event.pointerType === "mouse" && hasHoverPointer()) setActive(null); }}
      >
        {items.map((d, i) => {
          const on = i === active;
          return (
            <article
              key={d.id}
              onClick={(event) => {
                if (hasHoverPointer() || on || !(event.target instanceof Element) || event.target.closest("button")) return;
                setActive(i);
              }}
              onPointerEnter={(event) => { if (event.pointerType === "mouse" && hasHoverPointer()) setActive(i); }}
              data-reveal
              data-delay={i * 0.06}
              className={`relative flex min-h-80 cursor-pointer flex-col justify-end overflow-hidden rounded-xl bg-linear-to-br from-[#4b83b9] to-medical p-5 text-white transition-[flex] duration-500 ease-[cubic-bezier(.2,.8,.2,1)] lg:min-h-60 lg:cursor-default ${on ? "lg:flex-[2.4]" : "lg:flex-1"}`}>
              {d.image && <img src={`${import.meta.env.BASE_URL}${d.image}`} alt="" aria-hidden="true"
                className={`pointer-events-none absolute left-1/2 -translate-x-1/2 object-contain drop-shadow-[0_8px_14px_rgba(181,18,27,0.28)] transition-all duration-500 ${on ? "top-3 size-40 lg:left-[26%] lg:top-1/2 lg:size-48 lg:-translate-y-1/2" : "top-1/2 size-56 -translate-y-1/2 opacity-90 lg:size-44"}`} />
              }
              <h3 className={`relative z-10 font-medium transition-all ${on ? "mt-36 text-left text-xl lg:mt-auto lg:mr-[52%] lg:text-2xl" : "mt-auto text-center text-xl"}`}>
                <button
                  type="button"
                  onClick={(event) => {
                    const hoverPointer = event.detail > 0 && hasHoverPointer();
                    setActive((current) => hoverPointer ? i : current === i ? null : i);
                  }}
                  aria-expanded={on}
                  aria-controls={on ? `department-details-${d.id}` : undefined}
                  className="focus-visible:rounded-sm"
                >
                  {d.title}
                </button>
              </h3>
              {!on && <span className="relative z-10 mt-1 text-center text-xs text-white/75 lg:hidden">Tap to explore</span>}
              {on && (
                <div id={`department-details-${d.id}`} className="relative z-10 mt-3 flex flex-col lg:absolute lg:inset-y-3 lg:right-3 lg:mt-0 lg:w-[47%] lg:justify-between lg:rounded-lg lg:bg-white/10 lg:p-4">
                  <div className="flex items-start justify-between gap-3">
                    <h4 className="text-sm font-medium leading-snug">{d.summary}</h4>
                    <button type="button" onClick={() => onDetails(d)} aria-label={`View ${d.title} details`} className="grid size-8 shrink-0 place-items-center rounded-full bg-white/15 transition-colors hover:bg-white/25">
                      <ArrowUpRight size={16} />
                    </button>
                  </div>
                  <p className="mt-4 text-xs leading-relaxed text-white/90 lg:mt-auto">{d.description}</p>
                </div>
              )}
            </article>
          );
        })}
      </div>
    );
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      {items.map((d, i) => (
        <article key={d.id} data-reveal data-delay={(i % 3) * 0.06} className="group grid min-h-76 grid-cols-[1fr_0.82fr] overflow-hidden rounded-2xl bg-white">
          <div className="flex flex-col p-5 sm:p-6">
            <p className="text-xs font-medium text-medical/60">Illustrative listing</p>
            <h3 className="mt-auto pt-8 text-xl font-semibold leading-tight text-medical sm:text-2xl">{d.title}</h3>
            <p className="mt-2 text-sm font-medium text-slate-dark/80">{d.summary}</p>
            <p className="mt-3 line-clamp-3 text-xs leading-relaxed text-slate-dark/65">{d.description}</p>
            <button type="button" onClick={() => onDetails(d)} className="mt-5 inline-flex min-h-11 items-center gap-2 self-start text-sm font-semibold text-medical underline decoration-medical/35 underline-offset-4 transition hover:decoration-medical">
              {cta} <ArrowUpRight size={16} />
            </button>
          </div>
          <div className="relative grid place-items-center overflow-hidden bg-[#2f5f9c]">
            <img
              src={`${import.meta.env.BASE_URL}${d.image ?? "medical-cross.webp"}`}
              alt=""
              aria-hidden="true"
              className="max-h-60 w-full max-w-full object-contain transition-transform duration-500 group-hover:scale-105"
              loading="lazy"
            />
          </div>
        </article>
      ))}
    </div>
  );
}
