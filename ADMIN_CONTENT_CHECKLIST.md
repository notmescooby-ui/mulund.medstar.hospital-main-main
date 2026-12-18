# Medstar Multispeciality Hospital & ICU — Administrator Content Verification Checklist

> **Important:** Per Phase 1 content integrity rules, no unverified doctor degrees, consultation timings, equipment specs, hospital statistics, or operational policies were invented. Items marked **Pending** below currently display a clear placeholder or verification notice on the website and should be confirmed by Hospital Administration.

---

## 1. Doctor Profiles (`src/lib/site.ts`)
Please provide verified records for all **21 listed specialists**:
- [ ] **Medical Qualifications / Degrees** (e.g., `MBBS, MS (Ortho)`, `MD, DM (Cardiology)`, etc.) for all 21 doctors.
- [ ] **OPD Consultation Days & Timings** for each doctor (e.g., `Mon / Wed / Fri · 5:00 PM – 7:00 PM` or `By Appointment`).
- [ ] **Years of Clinical Experience** for the 17 doctors where experience was not listed in the original source code (currently present in original source only for: Dr. Shailendra Nanaware `20+ yrs`, Dr. Prafulla Herode `22 yrs`, Dr. Anagha Adulkar `16 yrs`, Dr. Ankit Mehta `18 yrs` — please verify these 4 figures as well).
- [ ] **High-Resolution Portraits** for the 18 doctors who do not yet have photographs in `src/assets/` (portraits are currently available and wired for: `Dr. Shailendra Nanaware`, `Dr. Ankit Mehta`, and `Dr. Anil Harisinghani`).
- [ ] **Doctor Roster Confirmation:** Confirm whether any specialists listed on the exterior signage (`name-gallery.jpg` / `name2-gallery.jpg`) should be added or updated in `DEPARTMENTS` in `src/lib/site.ts`.

---

## 2. Hospital Statistics & Capacity (`src/lib/site.ts` & `src/routes/index.tsx`)
These figures existed in the original source code and were preserved; please confirm accuracy before final launch:
- [ ] Total In-patient Beds: **35**
- [ ] Intensive Care Unit (ICU) Beds: **10**
- [ ] Patients Treated Metric: **1000+**
- [ ] Specialist Departments Count: **18**
- [ ] Google Reviews Rating Badge on Homepage: **4.9 · Google reviews**
- [ ] Emergency & OPD Timings: **OPD Mon–Sat 9:00 AM – 9:00 PM**, **ICU & Emergency 24×7**

---

## 3. Facilities, Diagnostics & Equipment (`src/routes/facilities.tsx`)
- [ ] **Medstar Pharmacy Hours:** Confirm whether Medstar Pharmacy operates 24×7 or fixed hours (original homepage ticker stated `24×7 Pharmacy`).
- [ ] **In-house Diagnostics:** Confirm exact availability, timings, and reporting turnaround for **Pathology, ECG, 2D Echo, Sonography, X-ray, and EEG/NCV**.
- [ ] **Dialysis Support:** Confirm in-house dialysis unit availability and bed/machine count (referenced in Nephrology highlights in original `site.ts`).
- [ ] **Ambulance Service:** Confirm whether ambulance is owned in-house or partnered, and whether there is a dedicated ambulance contact number besides `099200 14466`.
- [ ] **Operation Theatres:** Confirm laminar-flow / HEPA filtration details in Major OT and Minor OT.

---

## 4. Patient Information Centre Policies (`src/routes/patient-info.tsx`)
- [ ] **Visiting Hours & Attendant Passes:** Confirm morning and evening visiting windows for General Wards, Private/Twin Rooms, and ICU, plus maximum attendants permitted per bed.
- [ ] **Admission Procedure & Deposit Policy:** Confirm planned vs emergency admission deposit rules and room tariff schedule.
- [ ] **Discharge Procedure & Turnaround Time:** Confirm standard discharge summary & TPA final bill clearance window.
- [ ] **OPD Registration & Appointment Rules:** Confirm walk-in token vs pre-booked appointment policy.

---

## 5. Insurance & Government Schemes (`src/lib/site.ts`, `src/routes/insurance.tsx`, `src/routes/pmjay.tsx`)
- [ ] **Empanelled Insurers / TPAs:** Confirm current active list (`Mediassist`, `Tata AIG`, `ACKO`, `Bajaj Allianz`, `Health Insurance`, `Care Health`, `Heritage`, `SBI`, `AKNA`) — note `"Health Insurance"` in original `site.ts` appears generic and may need a specific insurer/TPA name.
- [ ] **AB-PMJAY & MJPJAY:** Confirm active package scope, Arogyamitra desk timings, and required documents (currently lists active Orange/Yellow Ration Card + Aadhaar Card originals).

---

## 6. Medical Departments & Conditions Treated (`src/lib/site.ts` & `src/locales/*.ts`)
- [ ] Review the services & clinical scope for all **18 departments** (`orthopaedics`, `oncology`, `cardiology`, `neurology`, `gastroenterology`, `ent`, `ophthalmology`, `general-surgery`, `plastic-surgery`, `pediatrics`, `gynecology`, `urology`, `icu-emergency`, `spine-surgery`, `general-medicine`, `nephrology`, `neurosurgery`, `hematology`) and supply verified "Conditions Treated" lists per department.

---

## 7. Multilingual Medical Copy Review (`src/locales/hi.ts`, `src/locales/mr.ts`)
- [ ] Have a clinician / bilingual hospital coordinator review **Hindi (`src/locales/hi.ts`)** and **Marathi (`src/locales/mr.ts`)** medical terminology, department names, and Patient Information Centre instructions before publishing.
