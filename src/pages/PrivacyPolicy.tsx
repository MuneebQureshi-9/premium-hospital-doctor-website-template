import { Link } from "react-router-dom";

export default function PrivacyPolicy() {
  return (
    <section className="bg-white px-5 pb-20 pt-28 sm:px-8 lg:pt-36">
      <div className="mx-auto max-w-3xl space-y-6 text-slate-dark">
        <h1 className="text-4xl font-semibold text-medical sm:text-5xl">Privacy Policy</h1>
        <p className="text-sm text-neutral-600">Last updated: December 2026</p>

        <p className="text-base leading-relaxed">
          JS Hospital respects your privacy and is committed to protecting the personal contact and appointment details
          you share through our website.
        </p>

        <h2 className="pt-2 text-2xl font-semibold text-medical">Information We Collect</h2>
        <p className="text-base leading-relaxed">
          When you submit an appointment request, we collect your name, phone number, email address, selected
          department, doctor, preferred date and time slot, and any optional notes you choose to provide.
        </p>

        <h2 className="pt-2 text-2xl font-semibold text-medical">How We Use Your Information</h2>
        <p className="text-base leading-relaxed">
          Your details are used solely to schedule, confirm, or follow up on your requested hospital visit. We do not
          sell or rent patient contact information to third parties.
        </p>

        <h2 className="pt-2 text-2xl font-semibold text-medical">Questions</h2>
        <p className="text-base leading-relaxed">
          If you have any questions about this policy or wish to update your booking details, please visit our{" "}
          <Link to="/contact" className="font-semibold text-medical underline underline-offset-4">
            Contact page
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
