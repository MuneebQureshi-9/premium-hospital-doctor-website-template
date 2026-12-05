import { CalendarCheck } from "lucide-react";
import { useActions } from "../hooks/useActions";

export default function Hero() {
  const { book } = useActions();

  return (
    <section className="hero-section">
      <div className="hero-grid">
        <div className="hero-copy">
          <h1 className="hero-title">
            <span>Your Health.</span>
            <span>Our Priority,</span>
            <span>from day one.</span>
          </h1>
          <p>Welcome to JS Hospital in DHA Phase 1, Karachi, where compassionate healthcare and patient-focused service come together to make every visit comfortable, clear and caring for you and your family.</p>
        </div>

        <div className="hero-art">
          <img
            className="hero-medical-cross"
            src={`${import.meta.env.BASE_URL}medical-cross.png`}
            alt="Three-dimensional red medical cross"
          />
        </div>

        <div className="hero-offer">
          <h2 className="hero-offer-title">
            <span>Compassionate care,</span>
            <span>made personal</span>
            <span>for every family</span>
          </h2>
          <p className="hero-offer-copy">Send an appointment enquiry online and the hospital team can follow up with you.</p>
          <button onClick={book} className="btn btn-primary">
            <CalendarCheck size={18} />
            Book an Appointment
          </button>
        </div>
      </div>
      <p className="hero-watermark" aria-hidden="true">JS Hospital. Care. Comfort.</p>
    </section>
  );
}
