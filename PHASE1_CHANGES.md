# Medstar Multispeciality Hospital & ICU — Phase 1 Upgrade Documentation

**Target Website:** https://mulundmedstarhospital.com/  
**Tech Stack:** React 19, TypeScript, TanStack Start / TanStack Router, Vite, Tailwind CSS v4, i18next / react-i18next, Nitro SSR

---

## 1. Summary of Changes

### A. Multilingual Support (English, Hindi, Marathi) & Devanagari Typography
- Added a centralized, type-safe translation system:
  - `src/locales/en.ts` (source schema `TranslationDictionary`)
  - `src/locales/hi.ts` (Hindi translation)
  - `src/locales/mr.ts` (Marathi translation)
  - `src/lib/i18n.ts` (SSR-safe initialization + `localStorage` key `medstar_lang`)
- Added an accessible language switcher (`EN | हिं | म` on desktop, full native labels in the mobile/tablet drawer) in `src/components/Header.tsx`.
- Persists selected language in `localStorage` and synchronizes `<html lang="...">` on mount and language switches in `src/routes/__root.tsx` without SSR hydration mismatches.
- Configured Devanagari font stack (`Noto Sans Devanagari` + system Devanagari fallbacks) and Devanagari heading line-height/letter-spacing rules in `src/styles.css` (`html[lang="hi"]`, `html[lang="mr"]`).

### B. New Pages Added
1. **Hospital Facilities (`/facilities` — `src/routes/facilities.tsx`)**
   - Dedicated sections using genuine hospital photographs from the project for:
     - Intensive Care Unit (10-bed ICU)
     - Major Operation Theatre
     - Minor Operation Theatre
     - Post-Operative Recovery Room
     - General Wards & Multi-Sharing
     - Private & Special Rooms
     - OPD & Consultation Rooms
     - Reception, Waiting & Billing / TPA Desk
     - Doctors' Lounge
     - Medstar Pharmacy & Diagnostic Support (flagged for timing/protocol confirmation)
2. **Patient Information Centre (`/patient-info` — `src/routes/patient-info.tsx`)**
   - Covers: Patient Admission Procedure, Required Documents Checklist, OPD Consultation Process, Appointment Enquiries, Visiting Hours & Attendant Policy (flagged pending confirmation), Cashless Insurance, AB-PMJAY & MJPJAY Benefits, Discharge Procedure (flagged pending confirmation), and Interactive FAQs.

### C. Upgraded Existing Pages & Components
- **Homepage (`src/routes/index.tsx`):** Rebuilt around all 13 requested sections (Hero, Insurers Ticker, Hospital Overview, Interactive 18-Department Explorer, Doctors Preview with real portraits, Facilities Preview, ICU & Critical Care using genuine `iccu 2.jpg`, Operation Theatres & Patient Rooms, Insurance/PMJAY & Patient Info Banner, Founder's Note, Testimonials, Hospital Photo Gallery Preview, Appointment/Emergency CTA + Map), fully translated across EN/HI/MR.
- **Doctors Directory (`src/routes/doctors.tsx`):** Added search and department filtering, wired real portraits for Dr. Shailendra Nanaware, Dr. Ankit Mehta, and Dr. Anil Harisinghani, and added structured display for Qualifications, Specialisation, Experience, Consultation Timings, and Appointment Enquiry buttons with explicit administrator placeholders where records are missing.
- **Departments (`src/routes/services.tsx`, `src/routes/services.$slug.tsx`):** Translated all 18 department names, taglines, descriptions, services, highlights, and FAQs; added clinical scope notes and direct links to supporting hospital facilities and consulting doctors.
- **Hospital Gallery (`src/routes/gallery.tsx`):** Added 7 category filters (`Hospital Infrastructure`, `ICU`, `Operation Theatres`, `Patient Rooms`, `OPD`, `Reception`, `Hospital Facilities`), accessible interactive Lightbox modal with keyboard navigation (`Escape`, `ArrowLeft`, `ArrowRight`), descriptive translated captions/alt text, and genuine photos only.
- **About, ICU, Insurance, PMJAY, Contact, Header & Footer:** All translated into English, Hindi, and Marathi; added `/facilities`, `/doctors`, `/icu`, and `/patient-info` links in Header and Footer.

### D. SEO, Accessibility & Performance
- Added `src/lib/seo.ts` (`buildPageHead`, canonical URLs, Open Graph & Twitter meta tags, `Hospital`, `WebSite`, `MedicalWebPage`, `MedicalClinic`, `Physician`, `FAQPage`, `CollectionPage`, `ImageGallery`, and `BreadcrumbList` Schema.org JSON-LD).
- Added dynamic & static `robots.txt` and `sitemap.xml` (`src/lib/sitemap.ts`, `src/server.ts`, `public/robots.txt`, `public/sitemap.xml`).
- Generated `public/og-image.jpg` (using genuine hospital exterior photo), `public/favicon.svg`, `public/favicon-32x32.png`, `public/favicon-192x192.png`, `public/apple-touch-icon.png`, and `public/manifest.webmanifest`.
- Optimized oversized PNG assets to compressed JPEGs (reducing asset payload by ~85–90%, including `anil-hari.png` 5.0 MB → `anil-hari.jpg` 117 KB and `ankit-mehta.png` 679 KB → `ankit-mehta.jpg` 66 KB).
- Added `immediate` support in `src/components/Reveal.tsx` so above-the-fold hero content renders at `opacity: 1` during SSR.
