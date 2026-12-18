import founderImg from "@/assets/WhatsApp Image 2025-01-06 at 20.30.09_0aea704c.jpg";
import ankitMehtaImg from "@/assets/ankit-mehta.jpg";
import anilHariImg from "@/assets/anil-hari.jpg";

import icuMainImg from "@/assets/iccu 2.jpg";
import icuBedImg from "@/assets/icu-gallery.jpg";
import icuMonitorImg from "@/assets/icu2-gallery.jpg";
import icuStationImg from "@/assets/icu3-gallery.jpg";
import icuVentilatorImg from "@/assets/icu4-gallery.jpg";
import icuNursingImg from "@/assets/icu5-gallery.jpg";
import majorOtImg from "@/assets/major-ot-gallery.jpg";
import minorOtImg from "@/assets/minor-ot-gallery.jpg";
import minorOt2Img from "@/assets/minor2-ot-gallery.jpg";
import recoveryRoomImg from "@/assets/recovery-room-gallery.jpg";
import generalWardImg from "@/assets/general-ward-gallery.jpg";
import deluxeRoomImg from "@/assets/deluxe-gallery.jpg";
import specialTwinImg from "@/assets/special-twin-gallery.jpg";
import twinBedImg from "@/assets/twin-bed-gallery.jpg";
import twinBed2Img from "@/assets/twin-bed2-gallery.jpg";
import tripleSharingImg from "@/assets/triple sharing .jpg";
import opdRoomImg from "@/assets/opd 1.jpg";
import opdGalleryImg from "@/assets/opd-gallery.jpg";
import receptionImg from "@/assets/reception.jpg";
import receptionGalleryImg from "@/assets/reception-gallery.jpg";
import doctorsLoungeImg from "@/assets/doctors-lounge-gallery.jpg";
import accountsDeskImg from "@/assets/accounts-gallery.jpg";
import firstFloorImg from "@/assets/first-floor-gallery.jpg";
import secondFloorImg from "@/assets/second-floor-gallery.jpg";
import exteriorSignImg from "@/assets/name-gallery.jpg";
import exteriorStreetImg from "@/assets/name2-gallery.jpg";
import inaugurationExteriorImg from "@/assets/inauguration-exterior.jpg";
import inaugurationPrayersImg from "@/assets/dad-gallery.jpg";
import inaugurationLampImg from "@/assets/uncle-gallery.jpg";
import inaugurationWelcomeImg from "@/assets/uncle-dad-gallery.jpg";

const configuredSiteUrl =
  (typeof import.meta !== "undefined" && import.meta.env?.VITE_SITE_URL) ||
  "https://mulundmedstarhospital.com";

export const SITE = {
  url: configuredSiteUrl.replace(/\/+$/, ""),
  name: "Medstar Multispeciality Hospital and ICU",
  short: "Medstar Hospital",
  tagline: "A Star in Health Care",
  phone: "099200 14466",
  phoneInternational: "+91-99200-14466",
  phoneLink: "tel:+919920014466",
  whatsapp: "https://wa.me/919920014466",
  email: "contactmulundmedstar@gmail.com",
  address:
    "Medstar Multispeciality Hospital and ICU, Morphosis Adagio, Dindayal Upadhyay Marg, Mulund West, Mumbai, Maharashtra 400080",
  streetAddress: "Morphosis Adagio, Dindayal Upadhyay Marg, Mulund West",
  addressLocality: "Mumbai",
  addressRegion: "Maharashtra",
  postalCode: "400080",
  addressCountry: "IN",
  shortAddress: "Mulund West, Mumbai",
  mapsEmbed:
    "https://www.google.com/maps?q=Medstar+Multispeciality+Hospital+and+ICU+Mulund+West+Mumbai&output=embed",
  mapsLink:
    "https://maps.google.com/?q=Medstar+Multispeciality+Hospital+and+ICU,+Dindayal+Upadhyay+Marg,+Mulund+West,+Mumbai",
};

export type Doctor = {
  name: string;
  role?: string;
  gender: "male" | "female";
  photo?: string;
  qualifications?: string;
  experience?: string;
  timings?: string;
  isFounder?: boolean;
};

export type FacilityId =
  | "icu"
  | "major-ot"
  | "minor-ot"
  | "recovery-room"
  | "general-ward"
  | "private-rooms"
  | "opd"
  | "reception"
  | "doctors-lounge"
  | "diagnostics-pharmacy";

export type FacilityItem = {
  id: FacilityId;
  image: string;
  secondaryImage?: string;
  verifiedSpecs: string[];
  needsVerification?: boolean;
};

export const FACILITIES_ITEMS: FacilityItem[] = [
  {
    id: "icu",
    image: icuMainImg,
    secondaryImage: icuBedImg,
    verifiedSpecs: [
      "10-bed Intensive Care Unit",
      "Multi-parameter monitoring",
      "24×7 critical care",
    ],
  },
  {
    id: "major-ot",
    image: majorOtImg,
    verifiedSpecs: ["Modular Major Operation Theatre", "Laminar-flow surgical environment"],
  },
  {
    id: "minor-ot",
    image: minorOtImg,
    secondaryImage: minorOt2Img,
    verifiedSpecs: ["Minor Operation Theatre", "Day-care surgical procedures"],
  },
  {
    id: "recovery-room",
    image: recoveryRoomImg,
    verifiedSpecs: ["Post-operative monitoring", "Dedicated recovery bed"],
  },
  {
    id: "general-ward",
    image: generalWardImg,
    secondaryImage: tripleSharingImg,
    verifiedSpecs: ["General Ward", "Twin & Triple-sharing options"],
  },
  {
    id: "private-rooms",
    image: deluxeRoomImg,
    secondaryImage: specialTwinImg,
    verifiedSpecs: ["Deluxe Private Room", "Special Twin-sharing accommodation"],
  },
  {
    id: "opd",
    image: opdRoomImg,
    secondaryImage: opdGalleryImg,
    verifiedSpecs: ["OPD Consultation Chambers", "Mon–Sat 9:00 AM – 9:00 PM"],
  },
  {
    id: "reception",
    image: receptionImg,
    secondaryImage: accountsDeskImg,
    verifiedSpecs: ["Patient Reception & Waiting", "Billing & TPA Insurance Desk"],
  },
  {
    id: "doctors-lounge",
    image: doctorsLoungeImg,
    verifiedSpecs: ["Dedicated Doctors' Lounge", "Consultant coordination area"],
  },
  {
    id: "diagnostics-pharmacy",
    image: exteriorStreetImg,
    verifiedSpecs: ["Medstar Pharmacy", "In-house Pathology, Sonography & X-ray"],
    needsVerification: true,
  },
];

export type GalleryCategory =
  | "all"
  | "infrastructure"
  | "icu"
  | "ot"
  | "rooms"
  | "opd"
  | "reception"
  | "facilities";

export type GalleryItem = {
  id: string;
  src: string;
  category: Exclude<GalleryCategory, "all">;
};

export const GALLERY_ITEMS: GalleryItem[] = [
  { id: "exterior-street", src: exteriorStreetImg, category: "infrastructure" },
  { id: "exterior-sign", src: exteriorSignImg, category: "infrastructure" },
  { id: "inauguration-exterior", src: inaugurationExteriorImg, category: "infrastructure" },
  { id: "first-floor", src: firstFloorImg, category: "infrastructure" },
  { id: "second-floor", src: secondFloorImg, category: "infrastructure" },
  { id: "icu-main", src: icuMainImg, category: "icu" },
  { id: "icu-1", src: icuBedImg, category: "icu" },
  { id: "icu-2", src: icuMonitorImg, category: "icu" },
  { id: "icu-3", src: icuStationImg, category: "icu" },
  { id: "icu-4", src: icuVentilatorImg, category: "icu" },
  { id: "icu-5", src: icuNursingImg, category: "icu" },
  { id: "major-ot", src: majorOtImg, category: "ot" },
  { id: "minor-ot", src: minorOtImg, category: "ot" },
  { id: "minor-ot-2", src: minorOt2Img, category: "ot" },
  { id: "recovery-room", src: recoveryRoomImg, category: "ot" },
  { id: "deluxe-room", src: deluxeRoomImg, category: "rooms" },
  { id: "special-twin", src: specialTwinImg, category: "rooms" },
  { id: "twin-bed", src: twinBedImg, category: "rooms" },
  { id: "twin-bed-2", src: twinBed2Img, category: "rooms" },
  { id: "triple-sharing", src: tripleSharingImg, category: "rooms" },
  { id: "general-ward", src: generalWardImg, category: "rooms" },
  { id: "opd-chamber", src: opdRoomImg, category: "opd" },
  { id: "opd-area", src: opdGalleryImg, category: "opd" },
  { id: "reception-lobby", src: receptionImg, category: "reception" },
  { id: "reception-desk", src: receptionGalleryImg, category: "reception" },
  { id: "accounts-desk", src: accountsDeskImg, category: "facilities" },
  { id: "doctors-lounge", src: doctorsLoungeImg, category: "facilities" },
  { id: "inauguration-prayers", src: inaugurationPrayersImg, category: "infrastructure" },
  { id: "inauguration-lamp", src: inaugurationLampImg, category: "infrastructure" },
  { id: "inauguration-welcome", src: inaugurationWelcomeImg, category: "infrastructure" },
];

export type Department = {
  slug: string;
  name: string;
  icon: string;
  tagline: string;
  description: string;
  services: string[];
  highlights: { title: string; body: string }[];
  relatedFacilities: FacilityId[];
  doctors?: Doctor[];
};

export const DEPARTMENTS: Department[] = [
  {
    slug: "orthopaedics",
    name: "Orthopaedics",
    icon: "Bone",
    tagline: "Mobility, restored.",
    description:
      "Advanced bone, joint, and spine care delivered by experienced orthopaedic surgeons using minimally invasive techniques.",
    services: [
      "Joint replacement",
      "Fracture management",
      "Sports injury treatment",
      "Spine care",
      "Arthritis treatment",
      "Physiotherapy support",
    ],
    highlights: [
      { title: "Modern OT", body: "Laminar-flow operation theatres for safer surgeries." },
      { title: "Quick recovery", body: "Enhanced recovery protocols and physiotherapy." },
    ],
    relatedFacilities: ["major-ot", "recovery-room", "opd"],
    doctors: [
      {
        name: "Dr. Prafulla Herode",
        role: "Orthopaedic Surgeon",
        gender: "male",
        experience: "22 yrs",
      },
      { name: "Dr. Mohan Murade", role: "Orthopaedic Surgeon", gender: "male" },
    ],
  },
  {
    slug: "oncology",
    name: "Oncology",
    icon: "Ribbon",
    tagline: "Compassion through every step.",
    description:
      "Comprehensive cancer care with early screening, multidisciplinary planning and personalised treatment pathways.",
    services: [
      "Cancer screening",
      "Chemotherapy consultation",
      "Surgical oncology",
      "Follow-up care",
    ],
    highlights: [
      { title: "Tumour board", body: "Joint experts review every case." },
      { title: "Supportive care", body: "Counselling, nutrition and pain management." },
    ],
    relatedFacilities: ["major-ot", "icu", "opd"],
    doctors: [{ name: "Dr. Makarand Bhole", role: "Onco Surgeon", gender: "male" }],
  },
  {
    slug: "cardiology",
    name: "Cardiology",
    icon: "HeartPulse",
    tagline: "Care your heart can feel.",
    description:
      "Preventive, diagnostic and interventional cardiac care backed by 24×7 emergency response.",
    services: [
      "ECG & 2D Echo",
      "Stress test (TMT)",
      "Angiography consult",
      "Heart failure care",
      "Hypertension management",
    ],
    highlights: [
      { title: "24×7 cardiac team", body: "Rapid response for chest pain & MI." },
      { title: "Preventive screens", body: "Heart-health packages for every age." },
    ],
    relatedFacilities: ["icu", "diagnostics-pharmacy", "opd"],
    doctors: [
      {
        name: "Dr. Ankit Mehta",
        role: "Cardiologist",
        gender: "male",
        photo: ankitMehtaImg,
        experience: "18 yrs",
      },
    ],
  },
  {
    slug: "neurology",
    name: "Neurology",
    icon: "Brain",
    tagline: "Expert care for brain & nerves.",
    description:
      "Complete diagnosis and treatment for stroke, epilepsy, headache disorders and neuromuscular conditions.",
    services: [
      "Stroke care",
      "Epilepsy management",
      "Headache & migraine clinic",
      "Neuro rehabilitation",
      "EEG / NCV",
    ],
    highlights: [
      { title: "Stroke ready", body: "Time-critical thrombolysis pathway." },
      { title: "Rehab focus", body: "Restoring independence after illness." },
    ],
    relatedFacilities: ["icu", "opd", "private-rooms"],
    doctors: [{ name: "Dr. Bhavin Pujara", role: "Neurologist", gender: "male" }],
  },
  {
    slug: "gastroenterology",
    name: "Gastroenterology",
    icon: "Activity",
    tagline: "Digestive health, simplified.",
    description:
      "Diagnosis & treatment for gastric, liver and intestinal conditions including endoscopic procedures.",
    services: [
      "Endoscopy & colonoscopy",
      "Liver disease care",
      "Acidity & ulcer treatment",
      "IBS clinic",
      "Pancreatic care",
    ],
    highlights: [
      { title: "Day-care endoscopy", body: "Same-day discharge for most procedures." },
      { title: "Diet & lifestyle", body: "Holistic plans with our dieticians." },
    ],
    relatedFacilities: ["minor-ot", "recovery-room", "opd"],
    doctors: [{ name: "Dr. Shubham Gupta", role: "Gastroenterologist", gender: "male" }],
  },
  {
    slug: "ent",
    name: "ENT",
    icon: "Ear",
    tagline: "Ear, nose & throat experts.",
    description: "Modern ENT care for hearing, sinus, voice and sleep disorders for all ages.",
    services: [
      "Hearing evaluation",
      "Sinus surgery",
      "Tonsil & adenoid care",
      "Snoring & sleep apnea",
      "Vertigo clinic",
    ],
    highlights: [
      { title: "Endoscopic surgery", body: "Faster recovery, minimal scarring." },
      { title: "Pediatric ENT", body: "Gentle care for the little ones." },
    ],
    relatedFacilities: ["minor-ot", "major-ot", "opd"],
    doctors: [
      {
        name: "Dr. Anil Harisinghani",
        role: "ENT Specialist",
        gender: "male",
        photo: anilHariImg,
      },
      { name: "Dr. Yogesh Narkhade", role: "ENT Specialist", gender: "male" },
    ],
  },
  {
    slug: "ophthalmology",
    name: "Ophthalmology",
    icon: "Eye",
    tagline: "Clearer vision for life.",
    description:
      "Complete eye care from routine vision tests to advanced cataract and retina services.",
    services: ["Cataract surgery", "Retina care", "LASIK consultation", "Vision testing"],
    highlights: [
      { title: "Phaco cataract", body: "Stitch-less, day-care surgery." },
      { title: "Retina screening", body: "Diabetic & macular evaluation." },
    ],
    relatedFacilities: ["minor-ot", "opd"],
    doctors: [
      {
        name: "Dr. Shailendra Nanaware",
        role: "Ophthalmologist · Managing Director",
        gender: "male",
        photo: founderImg,
        experience: "20+ yrs",
        isFounder: true,
      },
    ],
  },
  {
    slug: "general-surgery",
    name: "General Surgery",
    icon: "Scissors",
    tagline: "Skilled hands, gentle care.",
    description: "Routine and complex general surgical procedures with laparoscopic expertise.",
    services: [
      "Laparoscopic surgery",
      "Hernia repair",
      "Gallbladder surgery",
      "Appendix surgery",
      "Piles & fistula care",
    ],
    highlights: [
      { title: "Minimally invasive", body: "Smaller cuts, quicker recovery." },
      { title: "Trained team", body: "Experienced surgeons & anaesthetists." },
    ],
    relatedFacilities: ["major-ot", "recovery-room", "general-ward"],
    doctors: [
      { name: "Dr. Ram Pawar", role: "General Surgeon", gender: "male" },
      { name: "Dr. Vaibhav Lokhande", role: "General Surgeon", gender: "male" },
      { name: "Dr. Shridhar Radhakrishnan", role: "General Surgeon", gender: "male" },
    ],
  },
  {
    slug: "plastic-surgery",
    name: "Plastic Surgery",
    icon: "Sparkles",
    tagline: "Reconstructive & aesthetic care.",
    description:
      "Reconstructive, hand and aesthetic surgery delivered with precision and discretion.",
    services: ["Reconstructive surgery", "Burn care", "Hand surgery", "Cosmetic consultation"],
    highlights: [
      { title: "Personal plans", body: "Outcome-focused, honest counselling." },
      { title: "Safe protocols", body: "Strict sterility and monitoring." },
    ],
    relatedFacilities: ["major-ot", "minor-ot", "private-rooms"],
    doctors: [
      { name: "Dr. Abhijit Sawant", role: "Plastic & Reconstructive Surgeon", gender: "male" },
    ],
  },
  {
    slug: "pediatrics",
    name: "Pediatrics",
    icon: "Baby",
    tagline: "Care for your little stars.",
    description: "Newborn, child and adolescent care including immunisation and growth monitoring.",
    services: [
      "Newborn care",
      "Immunisation",
      "Growth & nutrition",
      "Childhood illness care",
      "Pediatric emergency",
    ],
    highlights: [
      { title: "Friendly clinic", body: "A warm, child-first environment." },
      { title: "24×7 support", body: "Always available for emergencies." },
    ],
    relatedFacilities: ["opd", "icu", "general-ward"],
    doctors: [{ name: "Dr. Kaustubh Shah", role: "Paediatrician", gender: "male" }],
  },
  {
    slug: "gynecology",
    name: "Gynecology",
    icon: "Flower2",
    tagline: "Women's health, every stage.",
    description:
      "Complete women's health from adolescence to menopause with sensitive, expert care.",
    services: [
      "Antenatal & delivery",
      "Infertility consultation",
      "PCOS & hormone care",
      "Cancer screening",
      "Menopause clinic",
    ],
    highlights: [
      { title: "Birthing suites", body: "Comfortable & safe delivery rooms." },
      { title: "Privacy first", body: "Respectful, confidential care." },
    ],
    relatedFacilities: ["major-ot", "private-rooms", "opd"],
    doctors: [
      {
        name: "Dr. Anagha Adulkar",
        role: "Gynaecologist & Obstetrician",
        gender: "female",
        experience: "16 yrs",
      },
      { name: "Dr. Sejal Kulkarni", role: "Gynaecologist & Obstetrician", gender: "female" },
    ],
  },
  {
    slug: "urology",
    name: "Urology",
    icon: "Waves",
    tagline: "Expert urinary & kidney care.",
    description:
      "Diagnosis & treatment of urinary, kidney and prostate conditions including endo-urology.",
    services: ["Kidney stone treatment", "Prostate care", "UTI management", "Endo-urology"],
    highlights: [
      { title: "Stone clinic", body: "Latest lithotripsy techniques." },
      { title: "Men's health", body: "Sensitive, expert consultation." },
    ],
    relatedFacilities: ["major-ot", "minor-ot", "opd"],
    doctors: [
      { name: "Dr. Sachin Pandey", role: "Urologist", gender: "male" },
      { name: "Dr. Jay Bhanushali", role: "Urologist", gender: "male" },
    ],
  },
  {
    slug: "icu-emergency",
    name: "ICU & Emergency Care",
    icon: "Siren",
    tagline: "Always on. Always ready.",
    description:
      "State-of-the-art ICU and 24×7 emergency department staffed by trained intensivists and emergency physicians.",
    services: [
      "24×7 emergency",
      "Adult ICU",
      "Trauma care",
      "Ventilator support",
      "Cardiac monitoring",
    ],
    highlights: [
      { title: "Modern ICU", body: "Multi-parameter monitoring & advanced ventilators." },
      { title: "Rapid response", body: "Trained doctors and paramedics, around the clock." },
    ],
    relatedFacilities: ["icu", "recovery-room", "diagnostics-pharmacy"],
  },
  {
    slug: "spine-surgery",
    name: "Spine Surgery",
    icon: "PersonStanding",
    tagline: "Precision care for your spine.",
    description:
      "Advanced spinal surgery and non-surgical management for disc disorders, scoliosis, spinal stenosis and traumatic spine injuries.",
    services: [
      "Disc surgery",
      "Spinal fusion",
      "Minimally invasive spine surgery",
      "Scoliosis correction",
      "Spinal stenosis treatment",
      "Trauma management",
    ],
    highlights: [
      { title: "Minimally invasive", body: "Faster recovery with smaller incisions." },
      { title: "Expert surgeons", body: "Dedicated spine specialists on team." },
    ],
    relatedFacilities: ["major-ot", "recovery-room", "icu"],
    doctors: [{ name: "Dr. Aakash Jain", role: "Spine Surgeon", gender: "male" }],
  },
  {
    slug: "general-medicine",
    name: "General Medicine",
    icon: "Stethoscope",
    tagline: "Your everyday health partner.",
    description:
      "Comprehensive internal medicine and family health consultations including chronic disease management, preventive care and acute illness treatment.",
    services: [
      "Internal medicine",
      "Diabetes & BP care",
      "Fever & infection care",
      "Preventive health checks",
      "Chronic disease management",
      "Lifestyle counselling",
    ],
    highlights: [
      { title: "Trusted advice", body: "Long-term patient relationships." },
      { title: "One stop", body: "Diagnostics & pharmacy on site." },
    ],
    relatedFacilities: ["opd", "diagnostics-pharmacy", "general-ward"],
    doctors: [
      { name: "Dr. Amol Nanaware", role: "General Physician", gender: "male" },
      { name: "Dr. Anita Jaiswal Ekate", role: "General Physician", gender: "female" },
      { name: "Dr. Prasad Butala", role: "General Physician", gender: "male" },
      { name: "Dr. Mrinalini Singh", role: "General Physician", gender: "female" },
    ],
  },
  {
    slug: "nephrology",
    name: "Nephrology",
    icon: "Droplets",
    tagline: "Expert kidney care, every step.",
    description:
      "Diagnosis and management of chronic kidney disease, dialysis support, hypertensive nephropathy and kidney stone disorders.",
    services: [
      "CKD management",
      "Dialysis support",
      "Kidney stone care",
      "Hypertensive nephropathy",
      "Electrolyte disorders",
      "Renal diet counselling",
    ],
    highlights: [
      { title: "Kidney specialists", body: "Experienced nephrologists on team." },
      { title: "Dialysis ready", body: "In-house dialysis support facility." },
    ],
    relatedFacilities: ["icu", "opd", "diagnostics-pharmacy"],
    doctors: [{ name: "Dr. Nilesh Charawande", role: "Nephrologist", gender: "male" }],
  },
  {
    slug: "neurosurgery",
    name: "Neurosurgery",
    icon: "Zap",
    tagline: "Precision surgery for brain & spine.",
    description:
      "Advanced surgical care for brain tumours, spinal conditions, head trauma, hydrocephalus and cerebrovascular disorders.",
    services: [
      "Brain tumour surgery",
      "Head trauma care",
      "Hydrocephalus treatment",
      "Cerebrovascular surgery",
      "Peripheral nerve surgery",
      "Spinal cord surgery",
    ],
    highlights: [
      { title: "Precision surgery", body: "Neuro-navigation aided procedures." },
      { title: "Post-op care", body: "Dedicated neuro ICU and rehab." },
    ],
    relatedFacilities: ["major-ot", "icu", "recovery-room"],
    doctors: [{ name: "Dr. Shrikant Balasubramanyam", role: "Neurosurgeon", gender: "male" }],
  },
  {
    slug: "hematology",
    name: "Hematology",
    icon: "Droplets",
    tagline: "Expert care for blood disorders.",
    description:
      "Comprehensive diagnosis and treatment for blood-related conditions including anaemia, clotting disorders, platelet disorders and lymphoma.",
    services: [
      "Anaemia treatment",
      "Clotting disorders clinic",
      "Platelet disorders care",
      "Blood transfusion support",
      "Hematological consultations",
    ],
    highlights: [
      {
        title: "Advanced blood tests",
        body: "Fast, precise blood diagnostics at our in-house lab.",
      },
      {
        title: "Expert clinical care",
        body: "Patient-first treatment plans by senior hematologists.",
      },
    ],
    relatedFacilities: ["diagnostics-pharmacy", "opd", "icu"],
    doctors: [{ name: "Dr. Shradha Thakar", role: "Consultant Hematologist", gender: "female" }],
  },
];

export const STATS = [
  { value: 35, suffix: "", label: "In-patient Beds" },
  { value: 10, suffix: "", label: "(10 bed ICU)" },
  { value: 1000, suffix: "+", label: "Patients Treated" },
  { value: DEPARTMENTS.length, suffix: "", label: "Specialist Departments" },
  { value: 24, suffix: "×7", label: "Emergency Support" },
];

export const INSURERS = [
  "Mediassist",
  "Tata AIG",
  "ACKO",
  "Bajaj Allianz",
  "Health Insurance",
  "Care Health",
  "Heritage",
  "MJPJAY & AB-PMJAY",
  "SBI",
  "AKNA",
];

export function getAllDoctors() {
  const list: Array<{
    name: string;
    role: string;
    department: string;
    slug: string;
    gender: "male" | "female";
    photo?: string;
    qualifications?: string;
    experience?: string;
    timings?: string;
    isFounder: boolean;
  }> = [];

  for (const dept of DEPARTMENTS) {
    for (const doc of dept.doctors ?? []) {
      if (list.some((item) => item.name === doc.name)) continue;
      list.push({
        name: doc.name,
        role: doc.role ?? `${dept.name} Specialist`,
        department: dept.name,
        slug: dept.slug,
        gender: doc.gender,
        photo: doc.photo,
        qualifications: doc.qualifications,
        experience: doc.experience,
        timings: doc.timings,
        isFounder: Boolean(doc.isFounder || doc.name === "Dr. Shailendra Nanaware"),
      });
    }
  }

  return list.sort((a, b) => {
    if (a.isFounder) return -1;
    if (b.isFounder) return 1;
    return a.department.localeCompare(b.department);
  });
}
