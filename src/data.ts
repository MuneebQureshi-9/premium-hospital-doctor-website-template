// EDIT HERE. All content below is sample data until JS Hospital confirms real details.
export const SAMPLE_NOTE = "Sample content for demonstration. To be replaced with details confirmed by JS Hospital.";

// Set to an image path (for example "./images/hospital.jpg") to show a real photo in the About panels.
export const buildingPhoto: string | null = null;

export const contact = {
  address: "JS Hospital, DHA Phase 1, Karachi, Pakistan",
  phone: "Phone number to be confirmed",
  email: "Email address to be confirmed",
};

export type IconKey = "stethoscope" | "heart" | "baby" | "users" | "bone" | "flask";
export interface Department { id: string; title: string; summary: string; description: string; icon: IconKey; image: string | null }
export interface Doctor { id: string; name: string; qualification: string; specialty: string; bio: string; image: string }

export const departments: Department[] = [
  { id: "general", title: "General Medicine", summary: "Everyday care, with you at every step", icon: "stethoscope", image: "medical-cross.png", description: "Illustrative overview of consultations for common concerns and ongoing care." },
  { id: "cardiology", title: "Cardiology", summary: "Thoughtful care for heart health", icon: "heart", image: "Cardiology-image.png", description: "Illustrative overview of heart and circulation assessment and follow-up." },
  { id: "pediatrics", title: "Pediatrics", summary: "Support for growing families", icon: "baby", image: "Pediatrics-image.png", description: "Illustrative overview of health support for infants, children and adolescents." },
  { id: "gynecology", title: "Gynecology", summary: "Care for women's health", icon: "users", image: "Gynecology-image.png", description: "Illustrative overview of women's health support through different life stages." },
  { id: "orthopedics", title: "Orthopedics", summary: "Helping you move with confidence", icon: "bone", image: "Orthopedics-image.png", description: "Illustrative overview of bone, joint, muscle and mobility care." },
  { id: "diagnostics", title: "Laboratory & Diagnostics", summary: "Clear results to guide care", icon: "flask", image: null, description: "Illustrative overview of tests that support clinical decision-making." },
];

export const doctors: Doctor[] = departments.map((d, i) => ({
  id: `doc-${i + 1}`,
  name: `Doctor Name 0${i + 1}`,
  qualification: "Qualification to be confirmed",
  specialty: d.title,
  bio: "Demonstration profile. This is not a real JS Hospital staff member. Biography, qualifications and availability will be added once confirmed by the hospital.",
  image: i % 2 === 0 ? "maledoctor-image.png" : "femaledoctor-image.jpg",
}));

export const gallery = [
  { id: 1, label: "A conversation about care", image: "testimonial-consultation.jpg", alt: "Illustrative stock photo of a doctor discussing a health chart with a patient" },
  { id: 2, label: "Support during a hospital stay", image: "testimonial-patient.jpg", alt: "Illustrative stock photo of a patient receiving supportive care in a hospital bed" },
  { id: 3, label: "A hospital interior", image: "about-image.jpg", alt: "Illustrative stock photo of a generic hospital interior, not a JS Hospital facility" },
];

export const stats = [
  { value: "15+", label: "Years of excellence" },
  { value: "98%", label: "Patient satisfaction rate" },
  { value: "5000+", label: "Patients cared for" },
  { value: "17", label: "Certified experts" },
];
