import { Link } from "react-router-dom";
import { MapPin, Phone, Mail, Clock, Facebook, Instagram, Linkedin } from "lucide-react";
import Logo from "./Logo";
import { contact } from "../data";
import { useLanguage } from "../lib/i18n";

const socials = [
  // PLACEHOLDER: Replace '#' with official JS Hospital social URLs
  { Icon: Facebook, name: "Facebook", href: "https://facebook.com" },
  { Icon: Instagram, name: "Instagram", href: "https://instagram.com" },
  { Icon: Linkedin, name: "LinkedIn", href: "https://linkedin.com" },
];

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer id="contact" className="mt-20 bg-medical pb-20 text-white md:pb-0">
      <div className="mx-auto grid max-w-[1440px] gap-10 px-5 py-14 sm:grid-cols-2 lg:grid-cols-4 lg:px-10">
        <div>
          <div className="inline-block rounded-2xl bg-white p-3">
            <Logo className="h-14" />
          </div>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/85">{t.footer.tagline}</p>
        </div>

        <div>
          <h2 className="text-lg font-semibold">{t.footer.visit}</h2>
          <ul className="mt-4 space-y-3 text-sm text-white/85">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 shrink-0" size={18} aria-hidden="true" />
              <span>{contact.address}</span>
            </li>
            <li className="flex gap-3">
              <Phone className="mt-0.5 shrink-0" size={18} aria-hidden="true" />
              <a href={contact.phoneHref} className="hover:underline">
                {contact.phone}
              </a>
            </li>
            <li className="flex gap-3">
              <Mail className="mt-0.5 shrink-0" size={18} aria-hidden="true" />
              <a href={`mailto:${contact.email}`} className="hover:underline">
                {contact.email}
              </a>
            </li>
          </ul>
          <h3 className="mt-6 text-sm font-semibold uppercase tracking-wide text-white/90">{t.footer.hours}</h3>
          <ul className="mt-2 space-y-1.5 text-sm text-white/80">
            {contact.hours.map((h) => (
              <li key={h.label} className="flex items-start gap-2">
                <Clock className="mt-0.5 shrink-0" size={15} aria-hidden="true" />
                <span>
                  <strong className="font-medium text-white">{h.label}:</strong> {h.value}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-lg font-semibold">{t.footer.explore}</h2>
          <ul className="mt-4 space-y-2.5 text-sm text-white/85">
            <li><Link className="inline-block py-1 hover:text-white hover:underline" to="/">{t.nav.home}</Link></li>
            <li><Link className="inline-block py-1 hover:text-white hover:underline" to="/about">{t.nav.about}</Link></li>
            <li><Link className="inline-block py-1 hover:text-white hover:underline" to="/doctors">{t.nav.doctors}</Link></li>
            <li><Link className="inline-block py-1 hover:text-white hover:underline" to="/departments">{t.nav.departments}</Link></li>
            <li><Link className="inline-block py-1 hover:text-white hover:underline" to="/appointments">{t.nav.appointments}</Link></li>
            <li><Link className="inline-block py-1 hover:text-white hover:underline" to="/contact">{t.nav.contact}</Link></li>
            <li><Link className="inline-block py-1 hover:text-white hover:underline" to="/admin">{t.nav.admin}</Link></li>
          </ul>
        </div>

        <div>
          <h2 className="text-lg font-semibold">{t.footer.follow}</h2>
          <div className="mt-4 flex gap-3">
            {socials.map(({ Icon, name, href }) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`JS Hospital on ${name}`}
                className="grid size-11 place-items-center rounded-full border border-white/35 text-white transition-colors hover:bg-white hover:text-medical"
              >
                <Icon size={18} aria-hidden="true" />
              </a>
            ))}
          </div>
          <div className="mt-6">
            <Link to="/privacy-policy" className="text-sm text-white/85 underline underline-offset-4 hover:text-white">
              {t.footer.privacy}
            </Link>
          </div>
        </div>
      </div>

      <div className="border-t border-white/15 px-5 py-6 text-center text-sm text-white/80">
        © {new Date().getFullYear()} {t.footer.rights}
      </div>
    </footer>
  );
}
