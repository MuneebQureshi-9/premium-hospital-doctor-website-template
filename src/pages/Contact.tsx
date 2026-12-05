import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import FAQSection from "../components/FAQSection";
import { contact } from "../data";

export default function Contact() {
  const whatsappUrl = `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(contact.whatsappMessage)}`;

  return (
    <>
      <section className="bg-sky px-5 pb-12 pt-24 sm:px-8 sm:pb-16 lg:pt-32">
        <div className="mx-auto max-w-[1560px]">
          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-medical">Get in Touch</p>
          <h1 className="mt-2 text-4xl font-semibold leading-[1.05] text-medical sm:text-5xl lg:text-6xl">
            Contact JS Hospital
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-dark/85 sm:text-lg">
            Reach our reception, 24/7 emergency desk, or patient support team in DHA Phase 1, Karachi.
          </p>
        </div>
      </section>

      <section className="bg-white px-5 py-14 sm:px-8 lg:py-20">
        <div className="mx-auto grid max-w-[1560px] gap-10 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="space-y-6">
            <div className="rounded-2xl border border-medical/12 bg-pale/60 p-6">
              <h2 className="text-2xl font-semibold text-medical">Hospital Details</h2>
              <ul className="mt-5 space-y-4 text-base text-slate-dark">
                <li className="flex items-start gap-3">
                  <MapPin className="mt-1 shrink-0 text-medical" size={20} aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-medical">Address</p>
                    <p className="text-slate-dark/85">{contact.address}</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Phone className="mt-1 shrink-0 text-medical" size={20} aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-medical">Reception & Appointments</p>
                    <a href={contact.phoneHref} className="text-medical underline underline-offset-4">
                      {contact.phone}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Phone className="mt-1 shrink-0 text-js-red" size={20} aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-js-red">24/7 Emergency Helpline</p>
                    <a href={contact.emergencyHref} className="font-semibold text-js-red underline underline-offset-4">
                      {contact.emergencyPhone}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="mt-1 shrink-0 text-medical" size={20} aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-medical">Email</p>
                    <a href={`mailto:${contact.email}`} className="text-medical underline underline-offset-4">
                      {contact.email}
                    </a>
                  </div>
                </li>
              </ul>

              <div className="mt-6 border-t border-medical/12 pt-5">
                <h3 className="flex items-center gap-2 text-lg font-semibold text-medical">
                  <Clock size={18} aria-hidden="true" />
                  Operating Hours
                </h3>
                <ul className="mt-3 space-y-2 text-sm text-slate-dark/85">
                  {contact.hours.map((h) => (
                    <li key={h.label} className="flex justify-between gap-4">
                      <span className="font-medium text-medical">{h.label}</span>
                      <span>{h.value}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn w-full bg-[#15803d] text-white hover:opacity-95 sm:w-auto"
                >
                  <MessageCircle size={18} aria-hidden="true" />
                  Message Us on WhatsApp
                </a>
              </div>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-medical/12 bg-sky shadow-sm">
            <iframe
              title="JS Hospital location map in DHA Phase 1, Karachi"
              src={contact.mapEmbedUrl}
              className="h-full min-h-[24rem] w-full border-0 lg:min-h-[34rem]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      <FAQSection />
    </>
  );
}
