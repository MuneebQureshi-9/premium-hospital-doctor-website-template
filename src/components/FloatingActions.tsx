import { CalendarCheck, MessageCircle, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import { contact } from "../data";
import { useLanguage } from "../lib/i18n";

export default function FloatingActions() {
  const { t } = useLanguage();
  const whatsappUrl = `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(contact.whatsappMessage)}`;

  return (
    <>
      {/* Floating WhatsApp button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with JS Hospital on WhatsApp"
        className="fixed bottom-20 right-4 z-40 flex size-13 items-center justify-center rounded-full bg-[#15803d] text-white shadow-lg transition-transform hover:scale-105 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-accent md:bottom-6 md:right-6 md:size-14"
      >
        <MessageCircle size={26} aria-hidden="true" />
      </a>

      {/* Sticky mobile Call & Book bar */}
      <div
        className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-medical/15 bg-white/95 p-2.5 shadow-[0_-8px_24px_-12px_rgba(36,74,101,0.35)] backdrop-blur-md md:hidden"
        role="region"
        aria-label="Quick mobile actions"
      >
        <a
          href={contact.emergencyHref}
          className="btn min-h-11 border border-js-red bg-error-bg text-sm font-semibold text-js-red hover:bg-js-red hover:text-white"
        >
          <Phone size={17} aria-hidden="true" />
          <span>{t.mobileBar.callEmergency}</span>
        </a>
        <Link
          to="/appointments"
          className="btn btn-primary min-h-11 text-sm font-semibold"
        >
          <CalendarCheck size={17} aria-hidden="true" />
          <span>{t.mobileBar.bookAppointment}</span>
        </Link>
      </div>
    </>
  );
}
