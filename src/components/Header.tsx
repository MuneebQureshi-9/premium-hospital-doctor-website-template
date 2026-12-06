import { useEffect, useState } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { Menu, Phone, X } from "lucide-react";
import Logo from "./Logo";
import { contact } from "../data";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/doctors", label: "Doctors" },
  { to: "/departments", label: "Departments" },
  { to: "/appointments", label: "Appointments" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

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
      <div className="grid h-16 w-full grid-cols-[1fr_auto_1fr] items-center px-6">
        <Link to="/" aria-label="JS Hospital home" className="justify-self-start">
          <Logo className="h-9 lg:h-10" />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-7 text-[13px] text-medical lg:flex">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.to === "/"} className="nav-link whitespace-nowrap">
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-5 justify-self-end lg:flex">
          <a
            href={contact.emergencyHref}
            aria-label={`24/7 Emergency number ${contact.emergencyPhone}`}
            className="nav-link inline-flex items-center gap-1.5 whitespace-nowrap text-[13px] font-medium text-medical transition-colors hover:text-js-red"
          >
            <Phone size={14} className="text-js-red" aria-hidden="true" />
            <span>{contact.emergencyPhone}</span>
          </a>
          <span className="h-4 w-px bg-medical/20" aria-hidden="true" />
          <NavLink to="/contact" className="nav-link whitespace-nowrap text-[13px] text-medical">
            Contact
          </NavLink>
        </div>

        <button
          type="button"
          className="col-start-3 grid size-11 place-items-center justify-self-end rounded-full text-medical hover:bg-sky lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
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
            <li>
              <NavLink
                to="/contact"
                className={({ isActive }) =>
                  `block min-h-11 rounded-xl px-4 py-2.5 ${isActive ? "bg-sky font-semibold" : "hover:bg-pale"}`
                }
              >
                Contact
              </NavLink>
            </li>
            <li className="pt-1">
              <a
                href={contact.emergencyHref}
                className="flex min-h-11 items-center justify-center gap-2 rounded-full border border-medical/25 bg-pale px-4 py-2.5 text-sm font-semibold text-medical transition-colors hover:bg-sky"
              >
                <Phone size={16} className="text-js-red" aria-hidden="true" />
                <span>24/7 Emergency: {contact.emergencyPhone}</span>
              </a>
            </li>
            <li className="pt-2">
              <Link to="/appointments" className="btn btn-primary w-full">
                Book Appointment
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
