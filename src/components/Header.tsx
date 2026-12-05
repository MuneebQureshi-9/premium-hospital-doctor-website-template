import { useEffect, useState } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import Logo from "./Logo";
import { useActions } from "../hooks/useActions";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/doctors", label: "Doctors & Departments" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { book, contact } = useActions();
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
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled || open ? "bg-white/90 shadow-[0_10px_30px_-18px_rgba(36,74,101,.5)] backdrop-blur-md" : "bg-white/40 backdrop-blur-sm"}`}>
      <div className="grid h-16 w-full grid-cols-[1fr_auto_1fr] items-center px-6">
        <Link to="/" aria-label="JS Hospital home" className="justify-self-start"><Logo className="h-9 lg:h-10" /></Link>
        <nav aria-label="Main" className="hidden items-center gap-7 text-[13px] text-medical lg:flex">
          {links.map((l) => <NavLink key={l.to} to={l.to} end={l.to === "/"} className="nav-link">{l.label}</NavLink>)}
        </nav>
        <button onClick={contact} className="nav-link hidden justify-self-end text-[13px] text-medical lg:inline-block">Contact</button>
        <button className="col-start-3 grid size-12 place-items-center justify-self-end rounded-full text-medical lg:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
      <div id="mobile-menu" className={`grid overflow-hidden bg-white transition-[grid-template-rows] duration-500 lg:hidden ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
        <nav aria-label="Mobile" className="min-h-0 overflow-hidden">
          <ul className="flex flex-col gap-1 px-5 pb-6 pt-2 text-lg text-medical">
            {links.map((l) => (
              <li key={l.to}><NavLink to={l.to} end={l.to === "/"} className={({ isActive }) => `block rounded-xl px-4 py-3 ${isActive ? "bg-sky font-semibold" : ""}`}>{l.label}</NavLink></li>
            ))}
            <li><button onClick={() => { setOpen(false); contact(); }} className="block w-full rounded-xl px-4 py-3 text-left">Contact</button></li>
            <li><button onClick={() => { setOpen(false); book(); }} className="btn btn-primary mt-3 w-full">Book Appointment</button></li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
