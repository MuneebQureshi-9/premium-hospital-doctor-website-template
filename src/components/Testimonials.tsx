import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

const stories = [
  {
    category: "Communication",
    quote: "I felt listened to, and each step was explained in a way I could understand.",
    themes: ["Listening to patient concerns", "Clear explanations", "Time for questions"],
  },
  {
    category: "Family support",
    quote: "Having my family included in the conversation helped me feel more at ease.",
    themes: ["Support for families", "Shared conversations", "A welcoming experience"],
  },
  {
    category: "Visit experience",
    quote: "Knowing what to expect made the visit feel less stressful.",
    themes: ["Clear visit information", "Thoughtful communication", "Comfort at each step"],
  },
  {
    category: "Next steps",
    quote: "Clear next steps helped me feel prepared after the appointment.",
    themes: ["Easy-to-follow guidance", "Questions answered", "Planning what comes next"],
  },
];

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const story = stories[activeIndex];
  const changeStory = (offset: number) => {
    setActiveIndex((current) => (current + offset + stories.length) % stories.length);
  };

  return (
    <section className="home-testimonials-section bg-[#f7fbff] px-4 py-16 sm:px-6 lg:py-20" aria-labelledby="home-testimonials-title">
      <div className="mx-auto max-w-[1740px]">
        <header className="mx-auto max-w-2xl text-center" data-reveal>
          <p className="text-xs font-semibold tracking-[0.08em] text-medical/75">PATIENT STORIES</p>
          <h2 id="home-testimonials-title" className="mt-2 text-3xl font-semibold text-medical sm:text-4xl lg:text-5xl">
            Thoughtful care, told with heart
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-slate-dark/75 sm:text-base">
            This design preview uses illustrative copy and stock photos, not real JS Hospital patient testimonials.
          </p>
        </header>

        <nav className="mt-8 flex gap-6 overflow-x-auto pb-2 sm:justify-center sm:gap-9" aria-label="Sample patient story themes">
          {stories.map((item, index) => (
            <button
              key={item.category}
              type="button"
              aria-pressed={activeIndex === index}
              onClick={() => setActiveIndex(index)}
              className={`shrink-0 border-b-2 px-1 pb-2 text-sm font-medium transition-colors ${
                activeIndex === index
                  ? "border-medical text-medical"
                  : "border-transparent text-slate-dark/55 hover:text-medical"
              }`}
            >
              {item.category}
            </button>
          ))}
        </nav>

        <div className="mx-auto mt-8 grid max-w-[1260px] items-center gap-8 lg:grid-cols-[1.05fr_0.95fr_0.95fr] lg:gap-9">
          <div aria-live="polite">
            <p className="text-xs font-semibold uppercase tracking-wide text-medical/70">Illustrative sample quote</p>
            <blockquote key={story.category} className="mt-4">
              <p className="text-2xl font-medium leading-snug text-medical sm:text-[1.75rem]">
                “{story.quote}”
              </p>
            </blockquote>
            <p className="mt-3 text-xs leading-relaxed text-slate-dark/65">
              Placeholder wording only — this is not a real patient account.
            </p>

            <div className="mt-7">
              <h3 className="text-sm font-semibold text-medical">Illustrative story themes</h3>
              <ul className="mt-3 space-y-2 text-sm text-slate-dark/75">
                {story.themes.map((theme) => (
                  <li key={theme} className="flex items-start gap-2">
                    <span aria-hidden="true" className="mt-[0.55rem] size-1.5 shrink-0 rounded-full bg-medical/65" />
                    <span>{theme}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <figure className="overflow-hidden rounded-2xl">
            <img
              src={`${import.meta.env.BASE_URL}testimonial-consultation.jpg`}
              alt="Illustrative stock photo of a doctor discussing a health chart with a patient"
              className="aspect-square size-full object-cover object-center"
              loading="lazy"
            />
          </figure>

          <figure className="overflow-hidden rounded-2xl">
            <img
              src={`${import.meta.env.BASE_URL}testimonial-patient.jpg`}
              alt="Illustrative stock photo of a patient receiving supportive care in a hospital bed"
              className="aspect-[1.15] w-full object-cover object-center lg:aspect-[1.05]"
              loading="lazy"
            />
            <figcaption className="pt-3 text-xs leading-relaxed text-slate-dark/60">
              Illustrative stock photo; this is not a JS Hospital patient.
            </figcaption>
          </figure>
        </div>

        <div className="mx-auto mt-7 flex max-w-[1260px] items-center justify-end gap-3 text-medical">
          <button
            type="button"
            aria-label="Previous sample story"
            onClick={() => changeStory(-1)}
            className="grid size-10 place-items-center rounded-full border border-medical/25 transition hover:border-medical/55 hover:bg-white"
          >
            <ArrowLeft size={17} />
          </button>
          <span className="min-w-[3.5rem] text-center text-xs tabular-nums" aria-live="polite">
            {String(activeIndex + 1).padStart(2, "0")} / {String(stories.length).padStart(2, "0")}
          </span>
          <button
            type="button"
            aria-label="Next sample story"
            onClick={() => changeStory(1)}
            className="grid size-10 place-items-center rounded-full border border-medical/45 transition hover:bg-white"
          >
            <ArrowRight size={17} />
          </button>
        </div>
      </div>
    </section>
  );
}
