import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { faqs } from "../data";
import { useLanguage } from "../lib/i18n";

export default function FAQSection() {
  const [openId, setOpenId] = useState<string | null>(faqs[0]?.id ?? null);
  const { t } = useLanguage();

  return (
    <section id="faq" className="bg-sky px-5 py-16 sm:px-8 lg:py-20" aria-labelledby="faq-title">
      <div className="mx-auto max-w-4xl">
        <div className="text-center" data-reveal>
          <p className="text-xs font-semibold tracking-[0.08em] text-medical">{t.home.faqEyebrow}</p>
          <h2 id="faq-title" className="mt-2 text-3xl font-semibold text-medical sm:text-4xl lg:text-5xl">
            {t.home.faqTitle}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-dark/85">
            {t.home.faqSubtitle}
          </p>
        </div>

        <ul className="mt-10 space-y-3">
          {faqs.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const buttonId = `faq-btn-${item.id}`;
            return (
              <li key={item.id} className="overflow-hidden rounded-2xl border border-medical/10 bg-white shadow-sm">
                <h3 className="m-0">
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    className="flex min-h-14 w-full items-center justify-between gap-4 px-5 py-4 text-left text-base font-semibold text-medical transition-colors hover:bg-pale sm:px-6 sm:text-lg"
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      size={20}
                      aria-hidden="true"
                      className={`shrink-0 text-medical transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
                    />
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  hidden={!isOpen}
                  className="border-t border-medical/10 px-5 pb-5 pt-3 text-base leading-relaxed text-slate-dark/85 sm:px-6"
                >
                  {item.answer}
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
