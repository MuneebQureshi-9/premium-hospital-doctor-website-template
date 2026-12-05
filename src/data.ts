// PLACEHOLDER DATA: All sample names, phone numbers, emails, and timings below are realistic placeholders
// for demonstration purposes. Replace them with confirmed JS Hospital details before going live.

export const buildingPhoto: string | null = null;

export const contact = {
  // PLACEHOLDER: Fake demo contact details - replace with real JS Hospital details before going live
  address: "Plot 00-X, Sample Street, DHA Phase 1, Karachi, Pakistan",
  phone: "+92 21 0000 0100",
  phoneHref: "tel:+922100000100",
  emergencyPhone: "+92 21 0000 0911",
  emergencyHref: "tel:+922100000911",
  whatsappNumber: "923000000000", // PLACEHOLDER: Fake demo number (international format without '+')
  whatsappMessage: "Assalam-o-Alaikum JS Hospital, I would like to book an appointment or enquire about your services.",
  email: "info@jshospital-demo.example", // PLACEHOLDER: Fake demo email address
  hours: [
    { label: "Emergency & Trauma", value: "Open 24/7" },
    { label: "OPD & Specialist Clinics", value: "Mon - Sat, 9:00 AM - 9:00 PM" },
    { label: "Laboratory & Radiology", value: "Open 24/7" },
  ],
  mapEmbedUrl:
    "https://www.google.com/maps?q=DHA+Phase+1+Karachi+Pakistan&output=embed",
};

export type IconKey = "stethoscope" | "heart" | "baby" | "users" | "bone" | "flask" | "scan" | "siren";

export interface Department {
  id: string;
  title: string;
  summary: string;
  description: string;
  icon: IconKey;
  image: string | null;
}

export interface Doctor {
  id: string;
  name: string;
  qualification: string;
  specialty: string;
  timings: string;
  bio: string;
  image: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export const departments: Department[] = [
  {
    id: "cardiology",
    title: "Cardiology",
    summary: "Comprehensive heart and vascular care",
    icon: "heart",
    image: "Cardiology-image.webp",
    description:
      "Preventive heart screenings, ECG, echocardiography, hypertension management, and ongoing cardiac follow-up.",
  },
  {
    id: "pediatrics",
    title: "Pediatrics",
    summary: "Dedicated care for infants, children, and teens",
    icon: "baby",
    image: "Pediatrics-image.webp",
    description:
      "Routine vaccinations, growth monitoring, newborn checkups, and acute pediatric consultations in a child-friendly setting.",
  },
  {
    id: "gynecology",
    title: "Gynecology",
    summary: "Supportive women's health across every stage",
    icon: "users",
    image: "Gynecology-image.webp",
    description:
      "Antenatal and maternity care, routine screenings, hormonal health, and personalized consultations for women.",
  },
  {
    id: "orthopedics",
    title: "Orthopedics",
    summary: "Helping you move with strength and comfort",
    icon: "bone",
    image: "Orthopedics-image.webp",
    description:
      "Diagnosis and treatment for fractures, joint pain, sports injuries, spine care, and post-injury rehabilitation.",
  },
  {
    id: "general",
    title: "General Medicine",
    summary: "Everyday primary care for the whole family",
    icon: "stethoscope",
    image: "medical-cross.webp",
    description:
      "Primary consultations for acute illnesses, diabetes and blood pressure management, and preventive health checkups.",
  },
  {
    id: "diagnostics",
    title: "Laboratory & Diagnostics",
    summary: "Accurate blood work and pathology testing",
    icon: "flask",
    image: null,
    description:
      "24/7 clinical pathology, hematology, biochemistry, and rapid diagnostic panels with timely digital reporting.",
  },
  {
    id: "radiology",
    title: "Radiology",
    summary: "Digital X-ray, ultrasound, and imaging",
    icon: "scan",
    image: null,
    description:
      "High-resolution digital X-ray, ultrasound, Doppler studies, and diagnostic imaging reviewed by specialist radiologists.",
  },
  {
    id: "emergency",
    title: "Emergency",
    summary: "24/7 urgent trauma and acute medical care",
    icon: "siren",
    image: "medical-cross.webp",
    description:
      "Round-the-clock triage, stabilization, acute cardiac and trauma support, and rapid specialist escalation.",
  },
];

// PLACEHOLDER: Sample doctor profiles - replace names, qualifications, and timings with confirmed JS Hospital staff
export const defaultDoctors: Doctor[] = [
  {
    id: "doc-1",
    name: "Dr. Tariq Mahmood",
    qualification: "MBBS, FCPS (Cardiology)",
    specialty: "Cardiology",
    timings: "Mon - Sat, 10:00 AM - 2:00 PM",
    bio: "Consultant cardiologist focusing on preventive heart health, hypertension, and non-invasive cardiac diagnostics.",
    image: "maledoctor-image.webp",
  },
  {
    id: "doc-2",
    name: "Dr. Ayesha Siddiqui",
    qualification: "MBBS, FCPS (Pediatrics)",
    specialty: "Pediatrics",
    timings: "Mon - Sat, 11:00 AM - 3:00 PM",
    bio: "Pediatrician dedicated to childhood immunization, developmental milestones, and family-centered care.",
    image: "femaledoctor-image.webp",
  },
  {
    id: "doc-3",
    name: "Dr. Sana Farooq",
    qualification: "MBBS, FCPS (Obstetrics & Gynecology)",
    specialty: "Gynecology",
    timings: "Mon - Fri, 4:00 PM - 8:00 PM",
    bio: "Women's health specialist providing antenatal care, routine gynecological screenings, and maternity guidance.",
    image: "femaledoctor-image.webp",
  },
  {
    id: "doc-4",
    name: "Dr. Kamran Qureshi",
    qualification: "MBBS, FCPS (Orthopedic Surgery)",
    specialty: "Orthopedics",
    timings: "Tue - Sun, 5:00 PM - 9:00 PM",
    bio: "Orthopedic surgeon experienced in joint pain management, fracture care, and sports injury recovery.",
    image: "maledoctor-image.webp",
  },
  {
    id: "doc-5",
    name: "Dr. Bilal Ahmed",
    qualification: "MBBS, FCPS (Medicine)",
    specialty: "General Medicine",
    timings: "Mon - Sat, 9:00 AM - 1:00 PM",
    bio: "Internal medicine physician managing chronic conditions, preventive screenings, and everyday family health.",
    image: "maledoctor-image.webp",
  },
  {
    id: "doc-6",
    name: "Dr. Nadia Hussain",
    qualification: "MBBS, MPhil (Pathology)",
    specialty: "Laboratory & Diagnostics",
    timings: "Mon - Sat, 9:00 AM - 5:00 PM",
    bio: "Clinical pathologist overseeing laboratory quality assurance and accurate diagnostic reporting.",
    image: "femaledoctor-image.webp",
  },
  {
    id: "doc-7",
    name: "Dr. Usman Raza",
    qualification: "MBBS, FCPS (Diagnostic Radiology)",
    specialty: "Radiology",
    timings: "Mon - Sat, 12:00 PM - 6:00 PM",
    bio: "Consultant radiologist specializing in ultrasound, Doppler imaging, and cross-sectional diagnostics.",
    image: "maledoctor-image.webp",
  },
  {
    id: "doc-8",
    name: "Dr. Hina Malik",
    qualification: "MBBS, MCPS (Emergency Medicine)",
    specialty: "Emergency",
    timings: "24/7 Rotational Emergency Cover",
    bio: "Emergency medicine physician leading rapid triage, acute stabilization, and urgent care protocols.",
    image: "femaledoctor-image.webp",
  },
];

// Backward-compatible export for components that read static initial doctors
export const doctors: Doctor[] = defaultDoctors;

export const gallery = [
  {
    id: 1,
    label: "A conversation about care",
    image: "testimonial-consultation.webp",
    alt: "Doctor discussing a health chart with a patient during a consultation",
  },
  {
    id: 2,
    label: "Support during a hospital stay",
    image: "testimonial-patient.webp",
    alt: "Patient receiving supportive care in a hospital recovery room",
  },
  {
    id: 3,
    label: "A welcoming hospital environment",
    image: "about-image.webp",
    alt: "Clean, modern hospital corridor and care area",
  },
];

// PLACEHOLDER: Sample hospital metrics - replace with verified JS Hospital figures
export const stats = [
  { value: "15+", label: "Years of service" },
  { value: "98%", label: "Patient satisfaction" },
  { value: "5,000+", label: "Patients served" },
  { value: "24/7", label: "Emergency care" },
];

export const faqs: FAQItem[] = [
  {
    id: "faq-1",
    question: "How do I book an appointment at JS Hospital?",
    answer:
      "You can book online through our Appointments page by choosing a department, doctor, preferred date, and time slot, or call our reception desk directly.",
  },
  {
    id: "faq-2",
    question: "Is the Emergency department open 24/7?",
    answer:
      "Yes. Our Emergency & Trauma unit, along with core Laboratory and Radiology services, operates 24 hours a day, 7 days a week.",
  },
  {
    id: "faq-3",
    question: "Where is JS Hospital located in Karachi?",
    answer:
      "JS Hospital is located in DHA Phase 1, Karachi. You can view the exact location and directions on our Contact page map.",
  },
  {
    id: "faq-4",
    question: "What should I bring to my first consultation?",
    answer:
      "Please bring a valid CNIC or ID, any previous prescriptions, recent lab reports or imaging films, and a list of current medications.",
  },
  {
    id: "faq-5",
    question: "Can I reschedule or cancel my appointment?",
    answer:
      "Yes. Please contact our reception by phone or WhatsApp at least a few hours before your scheduled slot so we can adjust your booking.",
  },
  {
    id: "faq-6",
    question: "Do you offer walk-in laboratory and radiology tests?",
    answer:
      "Yes, walk-in patients are welcome 24/7 for routine blood tests, X-rays, and ultrasounds. Some specialized scans may require prior fasting or booking.",
  },
];
