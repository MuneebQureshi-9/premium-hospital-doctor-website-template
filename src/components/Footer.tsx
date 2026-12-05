import { Link } from "react-router-dom";
import { MapPin, Phone, Mail, Facebook, Instagram, Linkedin } from "lucide-react";
import Logo from "./Logo";
import { contact } from "../data";

const socials = [
  { Icon: Facebook, name: "Facebook" },
  { Icon: Instagram, name: "Instagram" },
  { Icon: Linkedin, name: "LinkedIn" },
];

export default function Footer() {
  return (
    <footer id="contact" className="mt-24 bg-medical text-white">
      <div className="mx-auto grid max-w-[1440px] gap-12 px-5 py-16 sm:grid-cols-2 lg:grid-cols-4 lg:px-10">
        <div>
          <div className="inline-block rounded-2xl bg-white p-3"><Logo className="h-16" /></div>
          <p className="mt-5 max-w-xs text-white/75">Your Health. Our Priority.</p>
        </div>
        <div>
          <h3 className="text-lg font-semibold">Visit</h3>
          <ul className="mt-4 space-y-3 text-white/80">
            <li className="flex gap-3"><MapPin className="mt-1 shrink-0" size={18} />{contact.address}</li>
            <li className="flex gap-3"><Phone className="mt-1 shrink-0" size={18} />{contact.phone}</li>
            <li className="flex gap-3"><Mail className="mt-1 shrink-0" size={18} />{contact.email}</li>
          </ul>
        </div>
        <div>
          <h3 className="text-lg font-semibold">Explore</h3>
          <ul className="mt-4 space-y-3 text-white/80">
            <li><Link className="hover:text-white" to="/">Home</Link></li>
            <li><Link className="hover:text-white" to="/about">About Us</Link></li>
            <li><Link className="hover:text-white" to="/doctors">Doctors & Departments</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="text-lg font-semibold">Follow</h3>
          <div className="mt-4 flex gap-3">
            {socials.map(({ Icon, name }) => (
              <span key={name} role="img" aria-label={`${name} link placeholder`} title="Placeholder, link to be confirmed" className="grid size-11 place-items-center rounded-full border border-white/30 text-white/80"><Icon size={18} /></span>
            ))}
          </div>
          <p className="mt-3 text-sm text-white/60">Social links to be confirmed.</p>
        </div>
      </div>
      <div className="border-t border-white/15 px-5 py-6 text-center text-sm text-white/65">
        © {new Date().getFullYear()} JS Hospital. Website demonstration. Sample content is not final.
      </div>
    </footer>
  );
}
