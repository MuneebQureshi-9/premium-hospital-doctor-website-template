import { useEffect, useRef } from "react";
import { gsap } from "gsap";

const layers = Array.from({ length: 13 }, (_, i) => i);

/** Glass-style 3D medical cross built from stacked SVG slices. */
export default function Cross3D({ className = "" }: { className?: string }) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.to(".c3d", { rotateY: 26, rotateX: -6, duration: 4.5, ease: "sine.inOut", yoyo: true, repeat: -1 });
      gsap.to(".c3d-float", { y: -16, duration: 3.2, ease: "sine.inOut", yoyo: true, repeat: -1 });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={root} className={`c3d-float relative aspect-square ${className}`} style={{ perspective: 900 }} aria-hidden="true">
      <svg width="0" height="0" className="absolute">
        <defs>
          <linearGradient id="crossGlass" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#bfe0ff" /><stop offset=".45" stopColor="#3d8ad1" /><stop offset="1" stopColor="#1b4f86" />
          </linearGradient>
        </defs>
      </svg>
      <div className="c3d relative size-full" style={{ transformStyle: "preserve-3d", transform: "rotateY(-22deg) rotateX(6deg)", filter: "drop-shadow(0 40px 40px rgba(36,74,101,.35))" }}>
        {layers.map((i) => {
          const face = i === 0 || i === layers.length - 1;
          return (
            <svg key={i} viewBox="0 0 100 100" className="absolute inset-0 size-full" style={{ transform: `translateZ(${(i - 6) * 5}px)`, opacity: face ? 1 : 0.38 }}>
              <g fill={face ? "url(#crossGlass)" : "#5b9bd5"} stroke="#fff" strokeOpacity={face ? 0.75 : 0.25} strokeWidth="0.8">
                <rect x="36" y="8" width="28" height="84" rx="9" />
                <rect x="8" y="36" width="84" height="28" rx="9" />
              </g>
              {face && <path d="M42 20 Q50 13 58 20" stroke="#fff" strokeOpacity=".7" strokeWidth="2" fill="none" strokeLinecap="round" />}
            </svg>
          );
        })}
      </div>
    </div>
  );
}
