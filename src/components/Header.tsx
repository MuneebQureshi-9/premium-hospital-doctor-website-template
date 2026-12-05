import { useEffect, useState } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { Globe, Menu, X } from "lucide-react";
import Logo from "./Logo";
import { useLanguage } from "../lib/i18n";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const { lang, toggleLang, t } = useLanguage();

  const links = [
    { to: "/", label: t.nav.home },
    { to: "/about", label: t.nav.about },
    { to: "/doctors", label: t.nav.doctors },
    { to: "/departments", label: t.nav.departments },
    { to: "/appointments", label: t.nav.appointments },
    { to: "/contact", label: t.nav.contact },
  ];

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? "bg-white/95 shadow-[0_10px_30px_-18px_rgba(36,74,101,.45)] backdrop-blur-md"
          : "bg-white/75 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1740px] items-center justify-between gap-4 px-4 sm:px-6">
        <Link to="/" aria-label="JS Hospital home" className="shrink-0">
          <Logo className="h-9 lg:h-10" />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-6 text-sm text-medical lg:flex">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.to === "/"} className="nav-link whitespace-nowrap">
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleLang}
            aria-label={lang === "en" ? "Switch language to Urdu" : "Switch language to English"}
            className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-medical/25 bg-white px-3.5 text-sm font-medium text-medical transition-colors hover:bg-sky"
          >
            <Globe size={16} aria-hidden="true" />
            <span>{lang === "en" ? "اردو" : "EN"}</span>
          </button>

          <button
            type="button"
            className="grid size-11 place-items-center rounded-full text-medical hover:bg-sky lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        className={`grid overflow-hidden bg-white transition-[grid-template-rows] duration-300 lg:hidden ${
          open ? "grid-rows-[1fr] border-t border-medical/10" : "grid-rows-[0fr]"
        }`}
      >
        <nav aria-label="Mobile" className="min-h-0 overflow-hidden">
          <ul className="flex flex-col gap-1 px-5 pb-6 pt-3 text-base text-medical">
            {links.map((l) => (
              <li key={l.to}>
                <NavLink
                  to={l.to}
                  end={l.to === "/"}
                  className={({ isActive }) =>
                    `block min-h-11 rounded-xl px-4 py-2.5 ${isActive ? "bg-sky font-semibold" : "hover:bg-pale"}`
                  }
                >
                  {l.label}
                </NavLink>
              </li>
            ))}
            <li className="pt-2">
              <Link to="/appointments" className="btn btn-primary w-full">
                {t.hero.bookBtn}
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
