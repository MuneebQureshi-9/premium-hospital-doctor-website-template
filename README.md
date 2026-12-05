# JS Hospital Website (DHA Phase 1, Karachi)

A modern, responsive, accessible hospital web application built for **JS Hospital** in DHA Phase 1, Karachi, and deployed on Netlify at [https://jshospital.netlify.app/](https://jshospital.netlify.app/).

> **Placeholder Note:** Sample doctor names, phone numbers, emails, clinic timings, and metrics in `src/data.ts` are clearly marked with `// PLACEHOLDER:` comments so they can be replaced with confirmed hospital information.

## Features

- **Multi-Page Navigation:** Dedicated pages for Home, About Us, Doctors Directory, Departments & Services, Appointments, Contact, Privacy Policy, and a custom 404 page.
- **Interactive Doctors Directory:** Search by name, qualification, or department, filter by specialty, inspect doctor profiles and clinic timings, and jump directly into pre-filled booking.
- **Working Appointment Booking:** Client-side validated form (name, phone, email, department, doctor filtered by department, date, time slot, and optional notes) with Netlify Forms integration and `localStorage` persistence.
- **Protected Staff Admin Portal (`/admin`):** Passcode-protected dashboard to view incoming appointments, update booking statuses (`Pending`, `Confirmed`, `Completed`), and add or edit doctor profiles.
- **English & Urdu (RTL) Toggle:** Switch between English (`LTR`) and Urdu (`RTL`) for navigation, hero, key sections, and footer.
- **Quick Patient Actions:** 24/7 tap-to-call emergency number in the hero, floating WhatsApp chat button with a pre-filled message, and a sticky mobile "Call 24/7" & "Book Now" bar.
- **SEO & Performance:** Semantic HTML, Open Graph & Twitter meta tags, canonical URL, `sitemap.xml`, `robots.txt`, JSON-LD (`Hospital`, `Physician`, `FAQPage`), WebP imagery, explicit image dimensions, and `netlify.toml` caching & security headers.

## Tech Stack

- **Framework:** React 18 + TypeScript
- **Build Tool:** Vite 6
- **Styling:** Tailwind CSS v4 + CSS custom properties (`#244A65` primary medical blue)
- **Routing:** React Router v6 (`BrowserRouter`)
- **Animations & Icons:** GSAP (with `prefers-reduced-motion` support) + Lucide React
- **Hosting & Forms:** Netlify (`netlify.toml`, `_redirects`, Netlify Forms)

## Run Locally

Requires Node.js 18+ and npm.

```bash
npm ci
npm run dev
```

To test the production build locally:

```bash
npm run build
npm run preview
```

## Deploy to Netlify

1. Push your branch to GitHub/GitLab/Bitbucket and connect the repository to Netlify (or drag `dist/` into Netlify Drop).
2. Netlify reads `netlify.toml` automatically (`npm run build`, publish directory `dist`, SPA redirect `/* -> /index.html`, and security/cache headers).
3. Optional environment variable: set `VITE_ADMIN_PASSCODE` in Netlify Site Settings to override the default demo passcode (`jshospital2026`).
4. Netlify Forms automatically detects the hidden `appointment` form in `index.html` and stores submissions in your Netlify dashboard.

## Future Improvements

- **Online Payments:** Integrate local payment gateways (JazzCash, Easypaisa, or card checkout) for consultation pre-payments.
- **Report Downloads:** Patient portal login to view and download PDF lab and radiology reports securely.
- **SMS & WhatsApp Reminders:** Automated appointment confirmation and 24-hour reminder messages via Twilio or WhatsApp Business API.
- **Server-Side Database & Auth:** Connect appointments and doctor records to Supabase or PostgreSQL with role-based staff authentication.
