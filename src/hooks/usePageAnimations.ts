import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/** Scroll-driven animation for every page. Mark elements with data-reveal, data-mask, data-panel, data-parallax. */
export function usePageAnimations() {
  const { pathname } = useLocation();
  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add(
      { desktop: "(min-width: 1024px) and (prefers-reduced-motion: no-preference)", mobile: "(max-width: 1023px) and (prefers-reduced-motion: no-preference)" },
      (ctx) => {
        const desktop = !!ctx.conditions?.desktop;
        gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
          gsap.from(el, { y: desktop ? 44 : 20, opacity: 0, duration: desktop ? 0.9 : 0.55, ease: "power3.out", delay: Number(el.dataset.delay || 0), scrollTrigger: { trigger: el, start: "top 90%", once: true } });
        });
        gsap.utils.toArray<HTMLElement>("[data-mask]").forEach((el) => {
          gsap.fromTo(el, { clipPath: "inset(14% 14% 14% 14% round 36px)", scale: 1.06 }, { clipPath: "inset(0% 0% 0% 0% round 28px)", scale: 1, duration: desktop ? 1.4 : 0.9, ease: "power3.inOut", scrollTrigger: { trigger: el, start: "top 88%", once: true } });
        });
        if (desktop) {
          gsap.utils.toArray<HTMLElement>("[data-panel]").forEach((el) => {
            gsap.fromTo(el, { scale: 0.92, rotateX: 5, y: 40, transformPerspective: 1400, transformOrigin: "50% 0%" }, { scale: 1, rotateX: 0, y: 0, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "top 50%", scrub: true } });
          });
        }
        gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
          gsap.to(el, { yPercent: desktop ? -14 : -5, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
        });
      }
    );
    const t = setTimeout(() => ScrollTrigger.refresh(), 300);
    return () => { clearTimeout(t); mm.revert(); };
  }, [pathname]);
}
