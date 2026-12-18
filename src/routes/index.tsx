import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  CheckCircle2,
  Droplets,
  HeartPulse,
  MapPin,
  Phone,
  Plus,
  Quote,
  Scissors,
  ShieldCheck,
  Siren,
  Star,
  Stethoscope,
  Waves,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { Reveal } from "@/components/Reveal";
import { DepartmentIcon } from "@/components/DepartmentIcon";
import { DEPARTMENTS, FACILITIES_ITEMS, GALLERY_ITEMS, SITE, getAllDoctors } from "@/lib/site";
import { buildPageHead, webPageSchema } from "@/lib/seo";
import medstarLogo from "@/assets/medstar-logo.png";
import icuMainImg from "@/assets/iccu 2.jpg";
import majorOtImg from "@/assets/major-ot-gallery.jpg";
import deluxeRoomImg from "@/assets/deluxe-gallery.jpg";
import founderImg from "@/assets/WhatsApp Image 2025-01-06 at 20.30.09_0aea704c.jpg";

export const Route = createFileRoute("/")({
  head: () =>
    buildPageHead({
      title: "Medstar Multispeciality Hospital & ICU — Modern Care in Mulund West",
      description:
        "35-bed multispeciality hospital & 10-bed ICU in Mulund West, Mumbai. 18 specialist departments, modular OT, pathology, sonography, in-house pharmacy & 24×7 emergency care.",
      path: "/",
      ogTitle: "Medstar Multispeciality Hospital & ICU",
      ogDescription: "Compassionate care. Advanced medicine. Mulund West, Mumbai.",
      jsonLd: webPageSchema(
        "WebPage",
        "Medstar Multispeciality Hospital & ICU — Mulund West, Mumbai",
        "35-bed multispeciality hospital and 24×7 ICU in Mulund West, Mumbai.",
        "/",
      ),
    }),
  component: Home,
});

const REASON_ICONS = [HeartPulse, ShieldCheck, Siren, Droplets] as const;

const INSURERS_MARQUEE = [
  "Mediassist",
  "Tata AIG",
  "ACKO",
  "Bajaj Allianz",
  "Health Insurance",
  "Care Health",
  "Heritage",
  "MJPJAY & AB-PMJAY",
];

const TESTIMONIALS = [
  {
    name: "Aparna Jhangiani",
    body: "My mother-in-law was admitted to Medstar Hospital for 14 days. The services at this hospital are good, and the nurses and doctors are excellent. Dr. Shailendra is a polite man; the way he talks and communicates with patients' relatives is very good, making them feel comfortable. The doctor and RMO are good and explain the situation very well. Overall, it's been a good experience with the operations.",
  },
  {
    name: "yogita panchal",
    body: "Had a very positive experience . The staff was polite, supportive, and well-organized, and the facilities were clean and comfortable. Special thanks to Dr. Shailendra for the excellent care and guidance. He was patient, professional, and explained everything clearly, which made us feel confident and reassured. Truly grateful for the dedication and compassionate service.",
  },
  {
    name: "Ganesh Ram",
    body: "It is really one of the best and underrated hospital in Mulund and nearby area. Because of its lack of advertisement it falls back but on a scale of 1 to 10 it surpasses major hospitals in Mulund like Fortis. Treatment wise the doctors Dr. Shridar Radhakrishnan and Dr Shailendra Nanaware both were very patient in explaining the details and took utmost care when my father got admitted. Would rate it 8/10 and it would be really great if people start preferring this one when in need.",
  },
  {
    name: "Chandan Kumar",
    body: "I had a wonderful experience at Medstar Multispeciality Hospital. The staff was extremely professional and compassionate, always ready to assist with a smile. The facilities are top-notch, and the hospital maintains excellent hygiene standards. The doctors and nurses went above and beyond to provide me with the best possible care. I’m so grateful for their dedication and expertise.",
  },
  {
    name: "shivam Pal",
    body: "Medstar Multispeciality Hospital has modern and clean facilities, ensuring a comfortable and safe environment for patients and visitors. The waiting areas are spacious and well-organized, patient rooms are clean and well-equipped",
  },
  {
    name: "shiva singh",
    body: "I had an excellent experience at MEDSTAR MULTISPECIALITY HOSPITAL AND ICU. The facilities were top-notch, clean, and well-maintained. The staff was professional, courteous, and always available to assist with any concerns. The rooms were spacious, with modern equipment and comfortable seating for visitors. What stood out most was the attention to detail everything from the seamless check-in process to the quality of the meals exceeded expectations. The medical team was highly skilled and attentive, making me feel confident and cared for throughout my stay. I highly recommend this hospital for anyone seeking quality healthcare!",
  },
  {
    name: "Jitesh katewa",
    body: "The facilities here are top-notch. The rooms are clean, well-maintained, and equipped with modern amenities. The staff is very professional and caring. Highly recommend this hospital for anyone seeking quality healthcare.",
  },
  {
    name: "Lloyd Rego",
    body: "New Hospital with excellent service. Rare to find a doctor like Dr. Shailendra Nanaware who is a practical doctor, always keeping the patient's interest in mind. Rates charged are also fair. Truly satisfied with the staff and overall experience. I would go a step further to say, with such a team in place Medstar Hospital may perhaps be a much better place to have your loved ones cured, than take them to some of the large corporate hospitals in our vicinity.",
  },
];

function EKG() {
  return (
    <svg viewBox="0 0 600 80" className="w-full h-12" preserveAspectRatio="none" aria-hidden>
      <defs>
        <linearGradient id="ekg" x1="0" x2="1">
          <stop offset="0%" stopColor="oklch(0.22 0.06 255)" />
          <stop offset="50%" stopColor="oklch(0.58 0.12 200)" />
          <stop offset="100%" stopColor="oklch(0.6 0.22 25)" />
        </linearGradient>
      </defs>
      <path
        d="M0 40 L120 40 L140 40 L150 20 L160 60 L170 10 L180 70 L200 40 L320 40 L340 25 L355 55 L370 15 L385 65 L400 40 L600 40"
        fill="none"
        stroke="url(#ekg)"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{
          strokeDasharray: 1400,
          strokeDashoffset: 1400,
          animation: "shimmer 2.4s linear infinite, fade-in 0.4s ease",
        }}
      />
    </svg>
  );
}

function getInitials(name: string) {
  return name
    .replace("Dr. ", "")
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

function Home() {
  const { t } = useTranslation();
  const [activeDept, setActiveDept] = useState(DEPARTMENTS[0].slug);
  const dept = DEPARTMENTS.find((d) => d.slug === activeDept) ?? DEPARTMENTS[0];

  const deptServices = t(`departments.${dept.slug}.services`, {
    returnObjects: true,
  }) as string[];
  const reasons = t("home.reasons", {
    returnObjects: true,
  }) as Array<{ tag: string; title: string; body: string }>;
  const icuMetrics = t("home.icuMetrics", {
    returnObjects: true,
  }) as Array<{ k: string; v: string }>;

  const allDoctors = getAllDoctors();
  const featuredDoctors = [
    allDoctors.find((d) => d.name === "Dr. Shailendra Nanaware"),
    allDoctors.find((d) => d.name === "Dr. Ankit Mehta"),
    allDoctors.find((d) => d.name === "Dr. Anil Harisinghani"),
    allDoctors.find((d) => d.name === "Dr. Prafulla Herode"),
  ].filter((d): d is NonNullable<typeof d> => Boolean(d));

  const facilitiesPreview = FACILITIES_ITEMS.slice(0, 4);
  const galleryPreview = GALLERY_ITEMS.filter((g) =>
    [
      "exterior-street",
      "icu-main",
      "major-ot",
      "deluxe-room",
      "opd-chamber",
      "reception-lobby",
    ].includes(g.id),
  );

  const tickerItems = [
    { icon: Building2, label: t("home.facilitiesTicker.beds") },
    { icon: Siren, label: t("home.facilitiesTicker.icu") },
    { icon: Scissors, label: t("home.facilitiesTicker.ot") },
    { icon: Stethoscope, label: t("home.facilitiesTicker.pathology") },
    { icon: Waves, label: t("home.facilitiesTicker.sonography") },
    { icon: Stethoscope, label: t("home.facilitiesTicker.pharmacy") },
  ];

  return (
    <div className="overflow-hidden">
      {/* ============ 1. HERO ============ */}
      <section className="relative bg-hero">
        <div className="absolute inset-0 grid-lines opacity-70 pointer-events-none" />
        <div className="absolute -top-20 -right-20 size-[520px] rounded-full bg-teal/10 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-40 -left-20 size-[520px] rounded-full bg-purple/10 blur-3xl pointer-events-none" />

        <div className="container-px mx-auto max-w-7xl relative pt-10 pb-20 md:pt-16 md:pb-28">
          <Reveal immediate className="flex flex-wrap items-center gap-3 mb-8">
            <span className="eyebrow">
              <span className="size-2 rounded-full bg-green animate-pulse-soft" />
              {t("home.heroEyebrow")}
            </span>
            <span className="text-xs text-muted-foreground flex items-center gap-1.5">
              <MapPin className="size-3.5" /> {t("common.addressShort")}
            </span>
          </Reveal>

          <Reveal immediate className="w-full mb-12">
            <img
              src={medstarLogo}
              alt={t("common.hospitalName")}
              width={1195}
              height={209}
              className="w-full h-auto max-h-[150px] md:max-h-[200px] object-contain"
            />
          </Reveal>

          <div className="grid lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-8">
              <Reveal immediate>
                <h1 className="font-display text-[40px] sm:text-6xl lg:text-[84px] leading-[0.98] tracking-[-0.04em] text-navy">
                  {t("home.heroTitlePart1")}
                  <br />
                  <span className="italic font-normal text-teal">
                    {t("home.heroTitleAccent")}
                  </span>{" "}
                  <span className="gradient-text">{t("home.heroTitleEnd")}</span>
                </h1>
              </Reveal>
              <Reveal immediate delay={100}>
                <p className="mt-7 max-w-xl text-base sm:text-lg text-foreground/75 leading-relaxed">
                  {t("home.heroSubtitle")}
                </p>
              </Reveal>
              <Reveal immediate delay={180}>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link to="/contact" className="btn-primary">
                    {t("common.bookAppointment")}
                    <span className="grid place-items-center size-5 rounded-full bg-white/15">
                      <ArrowUpRight className="size-3" />
                    </span>
                  </Link>
                  <a href={SITE.phoneLink} className="btn-ghost">
                    <Phone className="size-4" /> {SITE.phone}
                  </a>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-4 relative">
              <Reveal immediate delay={160}>
                <div className="relative rounded-3xl bg-white shadow-elegant p-6 border">
                  <div className="flex items-center justify-between mb-4">
                    <span className="eyebrow">
                      <Siren className="size-3 text-red animate-pulse-soft" />{" "}
                      {t("home.heroCardBadge")}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {t("home.heroCardAlways")}
                    </span>
                  </div>
                  <div className="font-display text-2xl sm:text-3xl text-navy leading-tight">
                    {t("home.heroCardTitle")}
                  </div>
                  <div className="mt-4 pt-3 border-t">
                    <EKG />
                  </div>
                  <p className="mt-3 text-xs text-muted-foreground leading-relaxed">
                    {t("home.heroCardDesc")}
                  </p>
                  <a href={SITE.phoneLink} className="mt-5 btn-red w-full justify-center">
                    <Phone className="size-4" /> {t("common.callUs")} {SITE.phone}
                  </a>

                  <div className="mt-5 grid grid-cols-3 gap-2 pt-5 border-t">
                    {[
                      { k: "35", v: t("home.heroStatsBeds") },
                      { k: String(DEPARTMENTS.length), v: t("home.heroStatsDepts") },
                      { k: "1000+", v: t("home.heroStatsTreated") },
                    ].map((s) => (
                      <div key={s.v} className="text-center">
                        <div className="font-display text-xl text-navy">{s.k}</div>
                        <div className="text-[10px] uppercase tracking-widest text-muted-foreground mt-0.5">
                          {s.v}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>

              <Reveal immediate delay={260}>
                <div className="absolute -top-5 -left-5 hidden md:flex items-center gap-2 rounded-full bg-navy text-white px-4 py-2 shadow-elegant">
                  <Star className="size-3.5 text-yellow fill-yellow" />
                  <span className="text-xs font-semibold">{t("home.heroReviewsBadge")}</span>
                </div>
              </Reveal>
            </div>
          </div>

          <Reveal immediate delay={240}>
            <div className="mt-16 pt-8 border-t border-navy/10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-5">
              {tickerItems.map((f) => (
                <div key={f.label} className="flex items-center gap-2.5">
                  <span className="grid place-items-center size-9 rounded-lg bg-white shadow-soft border shrink-0">
                    <f.icon className="size-4 text-teal" />
                  </span>
                  <span className="text-xs sm:text-sm font-medium text-navy leading-snug">
                    {f.label}
                  </span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============ INSURERS TICKER ============ */}
      <section className="border-y bg-white/70 backdrop-blur py-5 overflow-hidden">
        <div className="container-px mx-auto max-w-7xl flex items-center gap-6">
          <span className="shrink-0 text-[11px] uppercase tracking-widest font-bold text-muted-foreground">
            {t("home.insurersLabel")}
          </span>
          <div
            className="flex-1 overflow-hidden relative"
            style={{
              maskImage: "linear-gradient(90deg, transparent, black 8%, black 92%, transparent)",
            }}
          >
            <div className="flex gap-10 animate-marquee whitespace-nowrap font-display font-bold text-lg text-foreground/70">
              {[...INSURERS_MARQUEE, ...INSURERS_MARQUEE, ...INSURERS_MARQUEE].map((n, i) => (
                <span key={i} className="inline-flex items-center gap-2">
                  <Plus className="size-4 text-teal" strokeWidth={3} />
                  {n}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============ 2. HOSPITAL INTRODUCTION & OVERVIEW ============ */}
      <section className="relative py-20 md:py-28 bg-white">
        <div className="container-px mx-auto max-w-7xl">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <Reveal className="lg:col-span-5 space-y-6">
              <span className="eyebrow">
                <span className="size-1.5 rounded-full bg-purple" /> {t("home.overviewEyebrow")}
              </span>
              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-navy tracking-[-0.03em] leading-[1.06]">
                {t("home.overviewTitle")}{" "}
                <span className="italic text-purple font-normal">
                  {t("home.overviewTitleItalic")}
                </span>
              </h2>
              <p className="text-foreground/75 leading-relaxed">{t("home.overviewBody")}</p>
              <div className="flex flex-wrap gap-3">
                <Link to="/about" className="btn-ghost">
                  {t("home.overviewCta")} <ArrowRight className="size-4" />
                </Link>
              </div>
            </Reveal>

            <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
              {reasons.map((r, i) => {
                const Icon = REASON_ICONS[i % REASON_ICONS.length];
                return (
                  <Reveal key={r.title} delay={i * 70}>
                    <div className="rounded-2xl border bg-white p-6 h-full card-lift">
                      <div className="flex items-center justify-between mb-5">
                        <span className="grid place-items-center size-11 rounded-full bg-navy text-white">
                          <Icon className="size-5" />
                        </span>
                        <span className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
                          {r.tag}
                        </span>
                      </div>
                      <h3 className="font-display text-xl text-navy leading-tight">{r.title}</h3>
                      <p className="mt-2.5 text-sm text-muted-foreground leading-relaxed">
                        {r.body}
                      </p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ============ 3. MEDICAL SPECIALTIES & DEPARTMENTS ============ */}
      <section className="container-px mx-auto max-w-7xl py-20 md:py-28">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <Reveal>
              <span className="eyebrow mb-4">
                <Stethoscope className="size-3 text-teal" /> {DEPARTMENTS.length}{" "}
                {t("home.specialtiesEyebrow")}
              </span>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-navy tracking-tight">
                {t("home.specialtiesTitle")}
                <br />
                <span className="gradient-text">{t("home.specialtiesGradient")}</span>
              </h2>
              <p className="mt-4 text-sm sm:text-base text-muted-foreground max-w-md">
                {t("home.specialtiesSubtitle")}
              </p>
              <div className="mt-7 rounded-3xl border bg-white p-6 shadow-card transition-all duration-300">
                <div className="flex items-center gap-3">
                  <span className="grid place-items-center size-11 rounded-xl bg-navy/5 text-navy">
                    <DepartmentIcon name={dept.icon} className="size-5" />
                  </span>
                  <h3 className="font-display text-2xl text-navy font-bold">
                    {t(`departments.${dept.slug}.name`, { defaultValue: dept.name })}
                  </h3>
                </div>
                <p className="text-sm text-muted-foreground mt-3 italic">
                  "{t(`departments.${dept.slug}.tagline`, { defaultValue: dept.tagline })}"
                </p>
                <p className="text-sm mt-3 leading-relaxed text-foreground/75">
                  {t(`departments.${dept.slug}.description`, { defaultValue: dept.description })}
                </p>
                <ul className="mt-4 grid grid-cols-1 gap-2 pt-4 border-t border-dashed">
                  {(Array.isArray(deptServices) ? deptServices : dept.services)
                    .slice(0, 4)
                    .map((s) => (
                      <li key={s} className="text-sm flex items-center gap-2">
                        <CheckCircle2 className="size-4 text-teal shrink-0" />
                        <span className="text-navy font-medium">{s}</span>
                      </li>
                    ))}
                </ul>
                <div className="mt-6 flex flex-col sm:flex-row gap-2.5">
                  <Link
                    to="/services/$slug"
                    params={{ slug: dept.slug }}
                    className="btn-primary flex-1 justify-center"
                  >
                    {t("home.exploreDept")}{" "}
                    {t(`departments.${dept.slug}.name`, { defaultValue: dept.name })}{" "}
                    <ArrowRight className="size-4" />
                  </Link>
                  <Link to="/services" className="btn-ghost justify-center">
                    {t("common.viewAll")}
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-3">
            {DEPARTMENTS.map((d) => {
              const active = d.slug === activeDept;
              return (
                <button
                  type="button"
                  key={d.slug}
                  onMouseEnter={() => setActiveDept(d.slug)}
                  onFocus={() => setActiveDept(d.slug)}
                  onClick={() => setActiveDept(d.slug)}
                  className={`flex flex-col items-center justify-center p-5 rounded-2xl border text-center transition-all cursor-pointer ${
                    active
                      ? "bg-navy text-white shadow-soft border-navy"
                      : "bg-card text-foreground hover:bg-accent border-border"
                  }`}
                >
                  <DepartmentIcon
                    name={d.icon}
                    className={`size-6 mb-2.5 transition-colors ${active ? "text-white" : "text-teal"}`}
                  />
                  <span className="text-xs font-semibold leading-snug">
                    {t(`departments.${d.slug}.name`, { defaultValue: d.name })}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============ 4. DOCTORS & MEDICAL PROFESSIONALS ============ */}
      <section className="relative py-20 md:py-28 bg-white">
        <div className="container-px mx-auto max-w-7xl">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
            <Reveal>
              <span className="eyebrow">
                <span className="size-1.5 rounded-full bg-blue" /> {t("home.doctorsEyebrow")}
              </span>
              <h2 className="mt-5 font-display text-3xl sm:text-4xl md:text-5xl text-navy tracking-[-0.03em] leading-[1.05]">
                {t("home.doctorsTitle")}
                <br />
                <span className="italic text-blue font-normal">{t("home.doctorsSubtitle")}</span>
              </h2>
            </Reveal>
            <Reveal delay={100}>
              <Link to="/doctors" className="btn-ghost self-start md:self-end">
                {t("home.doctorsCta")} <ArrowRight className="size-4" />
              </Link>
            </Reveal>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {featuredDoctors.map((d, i) => (
              <Reveal key={d.name} delay={i * 70}>
                <div className="group relative overflow-hidden rounded-2xl bg-card border card-lift h-full flex flex-col">
                  <div className="aspect-[4/5] relative overflow-hidden bg-navy/5">
                    {d.photo ? (
                      <img
                        src={d.photo}
                        alt={d.name}
                        loading="lazy"
                        className="absolute inset-0 h-full w-full object-cover object-top group-hover:scale-[1.04] transition-transform duration-500"
                      />
                    ) : (
                      <div className="absolute inset-0 bg-gradient-to-br from-navy/10 via-teal/10 to-purple/10 grid place-items-center">
                        <span className="font-display text-6xl text-navy/25">
                          {getInitials(d.name)}
                        </span>
                      </div>
                    )}
                    <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-navy/55 to-transparent" />
                    {d.experience && (
                      <div className="absolute bottom-3 left-3 eyebrow bg-white/95">
                        {d.experience}
                      </div>
                    )}
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-display text-lg text-navy leading-tight">{d.name}</h3>
                      <p className="text-xs text-muted-foreground mt-1">
                        {t(`doctors.roles.${d.role}`, { defaultValue: d.role })}
                      </p>
                    </div>
                    <div className="mt-4 pt-3 border-t flex items-center justify-between gap-2">
                      <span className="text-[11px] font-semibold text-teal">
                        {t(`departments.${d.slug}.name`, { defaultValue: d.department })}
                      </span>
                      <Link
                        to="/doctors"
                        className="text-xs font-semibold text-navy hover:text-teal inline-flex items-center gap-1"
                      >
                        {t("common.learnMore")} <ArrowUpRight className="size-3" />
                      </Link>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ 5. HOSPITAL FACILITIES & INFRASTRUCTURE ============ */}
      <section className="container-px mx-auto max-w-7xl py-20 md:py-28">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <Reveal className="max-w-2xl">
            <span className="eyebrow">{t("home.facilitiesSectionEyebrow")}</span>
            <h2 className="mt-5 font-display text-3xl sm:text-4xl md:text-5xl text-navy tracking-[-0.03em] leading-[1.06]">
              {t("home.facilitiesSectionTitle")}{" "}
              <span className="italic text-teal font-normal">
                {t("home.facilitiesSectionItalic")}
              </span>
            </h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              {t("home.facilitiesSectionBody")}
            </p>
          </Reveal>
          <Reveal delay={100}>
            <Link to="/facilities" className="btn-primary self-start md:self-end">
              {t("home.facilitiesSectionCta")} <ArrowRight className="size-4" />
            </Link>
          </Reveal>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {facilitiesPreview.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 70}>
              <Link
                to="/facilities"
                className="group block rounded-2xl border bg-card overflow-hidden shadow-card hover:shadow-elegant hover:-translate-y-1 transition-all h-full"
              >
                <div className="aspect-[4/3] overflow-hidden bg-muted">
                  <img
                    src={item.image}
                    alt={t(`facilities.items.${item.id}.alt`)}
                    loading="lazy"
                    className="size-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-display text-lg text-navy leading-snug">
                    {t(`facilities.items.${item.id}.title`)}
                  </h3>
                  <p className="text-xs text-muted-foreground mt-2 leading-relaxed line-clamp-3">
                    {t(`facilities.items.${item.id}.description`)}
                  </p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ============ 6. ICU & CRITICAL CARE INFORMATION ============ */}
      <section className="relative py-12 md:py-16">
        <div className="container-px mx-auto max-w-7xl">
          <Reveal>
            <div className="relative overflow-hidden rounded-[2rem] ink-panel p-8 sm:p-12 lg:p-16">
              <div className="absolute inset-0 grid-lines opacity-20 pointer-events-none" />
              <div className="absolute -top-10 -right-10 size-80 rounded-full bg-teal/25 blur-3xl pointer-events-none" />

              <div className="relative grid lg:grid-cols-12 gap-10 items-center">
                <div className="lg:col-span-7">
                  <span className="eyebrow-dark">
                    <Siren className="size-3 text-red animate-pulse-soft" /> {t("home.icuEyebrow")}
                  </span>
                  <h2 className="mt-6 font-display text-3xl sm:text-5xl lg:text-6xl tracking-[-0.03em] leading-[1.03]">
                    {t("home.icuTitle")}
                    <br />
                    <span className="italic text-teal font-normal">{t("home.icuItalic")}</span>
                  </h2>
                  <p className="mt-5 max-w-xl text-white/75 leading-relaxed">{t("home.icuBody")}</p>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <a href={SITE.phoneLink} className="btn-red">
                      <Phone className="size-4" /> {t("home.icuPrimaryCta")} {SITE.phone}
                    </a>
                    <Link to="/icu" className="btn-ghost">
                      {t("home.icuSecondaryCta")} <ArrowRight className="size-4" />
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <div className="relative overflow-hidden rounded-2xl aspect-[4/3] lg:aspect-[4/4] border border-white/10">
                    <img
                      src={icuMainImg}
                      alt={t("facilities.items.icu.alt")}
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/30 to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4 grid grid-cols-2 gap-2">
                      {icuMetrics.map((s) => (
                        <div
                          key={s.v}
                          className="rounded-xl bg-white/12 backdrop-blur border border-white/15 px-3 py-2"
                        >
                          <div className="font-display text-base sm:text-lg text-white leading-none">
                            {s.k}
                          </div>
                          <div className="text-[10px] text-white/75 mt-1 uppercase tracking-wider">
                            {s.v}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============ 7 & 8. OPERATION THEATRES & PATIENT ROOMS ============ */}
      <section className="container-px mx-auto max-w-7xl py-20 md:py-24">
        <Reveal className="max-w-2xl mb-12 space-y-3">
          <span className="eyebrow">{t("home.otRoomsEyebrow")}</span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-navy tracking-[-0.03em] leading-[1.06]">
            {t("home.otRoomsTitle")}{" "}
            <span className="italic text-teal font-normal">{t("home.otRoomsItalic")}</span>
          </h2>
          <p className="text-muted-foreground leading-relaxed">{t("home.otRoomsBody")}</p>
        </Reveal>

        <div className="grid md:grid-cols-2 gap-6">
          <Reveal>
            <div className="rounded-3xl border bg-card overflow-hidden shadow-card h-full flex flex-col">
              <div className="aspect-[16/10] overflow-hidden bg-muted">
                <img
                  src={majorOtImg}
                  alt={t("facilities.items.major-ot.alt")}
                  loading="lazy"
                  className="size-full object-cover"
                />
              </div>
              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <h3 className="font-display text-2xl text-navy">{t("home.otCardTitle")}</h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                    {t("home.otCardDesc")}
                  </p>
                </div>
                <Link
                  to="/facilities"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal hover:gap-2.5 transition-all"
                >
                  {t("home.facilitiesSectionCta")} <ArrowRight className="size-4" />
                </Link>
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="rounded-3xl border bg-card overflow-hidden shadow-card h-full flex flex-col">
              <div className="aspect-[16/10] overflow-hidden bg-muted">
                <img
                  src={deluxeRoomImg}
                  alt={t("facilities.items.private-rooms.alt")}
                  loading="lazy"
                  className="size-full object-cover"
                />
              </div>
              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <h3 className="font-display text-2xl text-navy">{t("home.roomsCardTitle")}</h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                    {t("home.roomsCardDesc")}
                  </p>
                </div>
                <Link
                  to="/facilities"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal hover:gap-2.5 transition-all"
                >
                  {t("home.facilitiesSectionCta")} <ArrowRight className="size-4" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============ 9. INSURANCE, PMJAY & PATIENT INFO CENTRE ============ */}
      <section className="bg-soft py-20">
        <div className="container-px mx-auto max-w-7xl grid lg:grid-cols-2 gap-6">
          <Reveal>
            <div className="rounded-3xl border bg-white p-8 sm:p-10 shadow-card h-full flex flex-col justify-between gap-6">
              <div>
                <span className="eyebrow">{t("home.insuranceEyebrow")}</span>
                <h2 className="mt-4 font-display text-3xl text-navy leading-tight">
                  {t("home.insuranceTitle")}{" "}
                  <span className="italic text-teal font-normal">{t("home.insuranceItalic")}</span>
                </h2>
                <p className="mt-3 text-sm sm:text-base text-muted-foreground leading-relaxed">
                  {t("home.insuranceBody")}
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link to="/insurance" className="btn-primary">
                  {t("home.insuranceCta")} <ArrowRight className="size-4" />
                </Link>
                <Link to="/pmjay" className="btn-ghost">
                  {t("home.pmjayCta")} <ArrowRight className="size-4" />
                </Link>
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="rounded-3xl border bg-navy text-white p-8 sm:p-10 shadow-elegant h-full flex flex-col justify-between gap-6 relative overflow-hidden">
              <div className="absolute -top-12 -right-12 size-48 rounded-full bg-teal/20 blur-2xl pointer-events-none" />
              <div className="relative">
                <span className="eyebrow-dark">{t("home.patientInfoBannerEyebrow")}</span>
                <h2 className="mt-4 font-display text-3xl leading-tight">
                  {t("home.patientInfoBannerTitle")}
                </h2>
                <p className="mt-3 text-sm sm:text-base text-white/75 leading-relaxed">
                  {t("home.patientInfoBannerBody")}
                </p>
              </div>
              <div className="relative">
                <Link to="/patient-info" className="btn-ghost bg-white text-navy">
                  {t("home.patientInfoBannerCta")} <ArrowRight className="size-4" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============ FOUNDER'S NOTE ============ */}
      <section className="container-px mx-auto max-w-7xl py-20 md:py-28">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] items-center">
          <Reveal className="order-2 lg:order-1 space-y-5">
            <span className="eyebrow">
              <span className="size-1.5 rounded-full bg-teal" /> {t("home.founderEyebrow")}
            </span>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-navy tracking-[-0.03em] leading-[1.06]">
              {t("home.founderTitle")}
              <br />
              <span className="italic text-teal font-normal">{t("home.founderName")}</span>
            </h2>
            <div className="space-y-4 text-sm sm:text-base leading-relaxed text-foreground/75">
              <p>{t("home.founderP1")}</p>
              <p>{t("home.founderP2")}</p>
              <p>{t("home.founderP3")}</p>
            </div>
          </Reveal>

          <Reveal delay={120} className="order-1 lg:order-2">
            <div className="rounded-[2rem] overflow-hidden border bg-white shadow-elegant">
              <div className="relative overflow-hidden aspect-[4/5]">
                <img
                  src={founderImg}
                  alt="Dr. Shailendra Nanaware"
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/30 to-transparent" />
              </div>
              <div className="p-6 bg-gradient-to-br from-accent/20 via-muted to-white border-t">
                <div className="text-lg font-semibold text-navy">{t("home.founderName")}</div>
                <div className="mt-2 inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-xs font-semibold text-navy border">
                  {t("home.founderRole")}
                </div>
                <div className="mt-3 text-xs text-muted-foreground">{t("common.hospitalName")}</div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============ 10. PATIENT TESTIMONIALS ============ */}
      <section className="relative py-20 md:py-24 bg-soft">
        <div className="container-px mx-auto max-w-7xl">
          <Reveal>
            <div className="mb-10">
              <span className="eyebrow">
                <span className="size-1.5 rounded-full bg-yellow" /> {t("home.testimonialsEyebrow")}
              </span>
              <h2 className="mt-5 font-display text-3xl sm:text-4xl md:text-5xl text-navy tracking-[-0.03em] leading-[1.06] max-w-2xl">
                {t("home.testimonialsTitle")}
                <br />
                <span className="italic text-yellow font-normal">
                  {t("home.testimonialsSubtitle")}
                </span>
              </h2>
            </div>
          </Reveal>

          <div
            className="relative overflow-hidden w-full"
            style={{
              maskImage: "linear-gradient(90deg, transparent, black 8%, black 92%, transparent)",
            }}
          >
            <div className="flex gap-6 animate-marquee py-4 w-max">
              {[...TESTIMONIALS, ...TESTIMONIALS].map((item, i) => (
                <figure
                  key={i}
                  className="flex-shrink-0 w-[390px] max-w-[88vw] rounded-2xl bg-white border p-6 shadow-card flex flex-col gap-4"
                >
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <div className="font-display font-semibold text-base text-navy leading-snug">
                        {item.name}
                      </div>
                      <div className="text-[10px] text-muted-foreground uppercase tracking-wider mt-0.5">
                        {t("home.verifiedPatient")}
                      </div>
                    </div>
                    <div className="flex gap-0.5">
                      {[...Array(5)].map((_, s) => (
                        <Star key={s} className="size-3.5 text-yellow fill-yellow" />
                      ))}
                    </div>
                  </div>
                  <div className="border-t pt-4">
                    <Quote className="size-5 text-teal/40 mb-2" />
                    <blockquote className="text-sm text-foreground/85 leading-relaxed italic">
                      "{item.body}"
                    </blockquote>
                  </div>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============ 11. HOSPITAL PHOTO GALLERY PREVIEW ============ */}
      <section className="container-px mx-auto max-w-7xl py-20 md:py-24">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
          <Reveal className="max-w-2xl">
            <span className="eyebrow">{t("home.galleryEyebrow")}</span>
            <h2 className="mt-4 font-display text-3xl sm:text-4xl text-navy tracking-tight">
              {t("home.galleryTitle")}
            </h2>
            <p className="mt-2.5 text-muted-foreground">{t("home.galleryBody")}</p>
          </Reveal>
          <Reveal delay={100}>
            <Link to="/gallery" className="btn-ghost self-start md:self-end">
              {t("home.galleryCta")} <ArrowRight className="size-4" />
            </Link>
          </Reveal>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {galleryPreview.map((photo, idx) => (
            <Reveal key={photo.id} delay={(idx % 3) * 70}>
              <Link
                to="/gallery"
                className="group block relative rounded-2xl overflow-hidden border bg-muted aspect-[4/3] shadow-card"
              >
                <img
                  src={photo.src}
                  alt={t(`gallery.items.${photo.id}.alt`)}
                  loading="lazy"
                  className="size-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy/85 via-navy/35 to-transparent p-3 sm:p-4">
                  <div className="text-xs sm:text-sm font-medium text-white">
                    {t(`gallery.items.${photo.id}.caption`)}
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ============ 12. APPOINTMENT BOOKING & EMERGENCY CONTACT ============ */}
      <section className="relative py-12 md:py-20">
        <div className="container-px mx-auto max-w-7xl">
          <Reveal>
            <div className="grid lg:grid-cols-12 gap-4">
              <div className="lg:col-span-7 rounded-3xl bg-navy text-white p-8 sm:p-12 relative overflow-hidden">
                <div className="absolute inset-0 grid-lines opacity-15 pointer-events-none" />
                <div className="absolute -top-16 -right-16 size-72 rounded-full bg-teal/20 blur-3xl" />
                <div className="relative">
                  <span className="eyebrow-dark">{t("home.visitEyebrow")}</span>
                  <h2 className="mt-6 font-display text-3xl sm:text-5xl tracking-[-0.03em] leading-[1.06]">
                    {t("home.visitTitle")}{" "}
                    <span className="italic text-teal font-normal">{t("home.visitItalic")}</span>
                  </h2>
                  <p className="mt-5 text-white/75 max-w-lg leading-relaxed">
                    {t("home.visitBody")}
                  </p>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <a href={SITE.phoneLink} className="btn-ghost bg-white text-navy">
                      <Phone className="size-4" /> {SITE.phone}
                    </a>
                    <Link to="/contact" className="btn-red">
                      {t("common.bookAppointment")} <ArrowUpRight className="size-4" />
                    </Link>
                  </div>
                  <div className="mt-10 pt-8 border-t border-white/10 grid sm:grid-cols-2 gap-6 text-sm">
                    <div>
                      <div className="text-white/55 text-xs uppercase tracking-widest mb-2">
                        {t("home.visitAddressLabel")}
                      </div>
                      <div className="text-white/90 leading-relaxed">{t("common.addressFull")}</div>
                    </div>
                    <div>
                      <div className="text-white/55 text-xs uppercase tracking-widest mb-2">
                        {t("home.visitHoursLabel")}
                      </div>
                      <div className="text-white/90 leading-relaxed space-y-1">
                        <div>{t("common.opdHours")}</div>
                        <div>{t("common.emergencyHours")}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 rounded-3xl overflow-hidden border bg-white min-h-[360px] relative">
                <iframe
                  src={SITE.mapsEmbed}
                  className="absolute inset-0 w-full h-full"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title={t("contact.mapTitle")}
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
