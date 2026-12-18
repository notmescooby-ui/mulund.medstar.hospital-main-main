import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, ChevronDown, Phone, Stethoscope } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { DEPARTMENTS, FACILITIES_ITEMS, SITE, type Department, type Doctor } from "@/lib/site";
import { buildPageHead, departmentSchema } from "@/lib/seo";
import { Reveal } from "@/components/Reveal";
import { DepartmentIcon } from "@/components/DepartmentIcon";
import cardioBg from "@/assets/cardio-bg.jpg";
import entBg from "@/assets/ent-bg.jpg";
import eyeBg from "@/assets/eye-bg.jpg";
import gastroBg from "@/assets/gastro-bg.jpg";
import generalSurgeryBg from "@/assets/general-surgery-bg.jpg";
import gynecBg from "@/assets/gynec-bg.jpg";
import genMedBg from "@/assets/gen-med.jpg";
import icuBg from "@/assets/icu-bg.jpg";
import spineBg from "@/assets/spine-bg.jpg";
import nephroBg from "@/assets/nephro.jpg";
import neuroBg from "@/assets/neuro-bg.jpg";
import neurologyBg from "@/assets/neurology-bg.jpg";
import oncoBg from "@/assets/onco-bg.jpg";
import orthoBg from "@/assets/ortho-bg.jpg";
import pedBg from "@/assets/ped-bg.jpg";
import plasticBg from "@/assets/plastic-bg.jpg";
import urologyBg from "@/assets/urology-bg.jpg";
import hematologyBg from "@/assets/hematology-bg.jpg";

const DEFAULT_FAQ = [
  {
    q: "How do I book a consultation?",
    a: "You can book by calling us, using WhatsApp, or filling the appointment form on the contact page.",
  },
  {
    q: "Do you accept insurance?",
    a: "Yes — we offer cashless treatment with leading insurers including Mediassist, Tata AIG, Bajaj Allianz, ACKO, Care Health and AB-PMJAY / MJPJAY.",
  },
  {
    q: "What about emergencies?",
    a: "Our ICU and Emergency department are open 24×7. Call us immediately on 099200 14466.",
  },
];

export const Route = createFileRoute("/services/$slug")({
  head: ({ params }) => {
    const dept = DEPARTMENTS.find((d) => d.slug === params.slug);
    if (!dept) {
      return buildPageHead({
        title: "Department Not Found — Medstar Hospital",
        description:
          "The requested medical department page could not be found at Medstar Hospital.",
        path: `/services/${params.slug}`,
        noindex: true,
      });
    }
    return buildPageHead({
      title: `${dept.name} — Medstar Hospital, Mulund West`,
      description: `${dept.name} at Medstar Hospital: ${dept.description}`,
      path: `/services/${dept.slug}`,
      ogTitle: `${dept.name} — Medstar Hospital`,
      ogDescription: dept.description,
      jsonLd: departmentSchema(dept, DEFAULT_FAQ),
    });
  },
  loader: ({ params }) => {
    const dept = DEPARTMENTS.find((d) => d.slug === params.slug);
    if (!dept) throw notFound();
    return { dept } as { dept: Department };
  },
  component: DepartmentPage,
  notFoundComponent: DepartmentNotFound,
});

function DepartmentNotFound() {
  const { t } = useTranslation();
  return (
    <div className="container-px mx-auto max-w-3xl py-24 text-center">
      <h1 className="text-3xl font-bold">{t("servicesPage.notFoundTitle")}</h1>
      <Link to="/services" className="mt-4 inline-block text-primary font-semibold">
        {t("servicesPage.notFoundBack")}
      </Link>
    </div>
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

const AVATAR_GRADIENTS = [
  "from-teal via-primary/80 to-blue/80",
  "from-blue via-navy/80 to-purple/80",
  "from-teal via-green/80 to-teal/70",
  "from-purple via-teal/80 to-blue/85",
];

function DoctorCard({ doctor, index, slug }: { doctor: Doctor; index: number; slug?: string }) {
  const { t } = useTranslation();
  const gradient = AVATAR_GRADIENTS[index % AVATAR_GRADIENTS.length];
  const initials = getInitials(doctor.name);
  const translatedRole = doctor.role
    ? t(`doctors.roles.${doctor.role}`, { defaultValue: doctor.role })
    : "";

  return (
    <div className="group relative rounded-2xl bg-card shadow-card overflow-hidden hover:shadow-elegant hover:-translate-y-1 transition-all duration-300 border border-border/80 hover:border-teal/30 h-full flex flex-col justify-between">
      <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-teal via-primary to-blue opacity-60 group-hover:opacity-100 transition-opacity duration-300 rounded-t-2xl" />
      <div className="relative p-6 flex flex-col items-center text-center gap-4 flex-1 justify-between">
        <div className="flex flex-col items-center gap-3 w-full">
          <div className="relative">
            {doctor.photo ? (
              <img
                src={doctor.photo}
                alt={doctor.name}
                loading="lazy"
                className="size-20 rounded-2xl object-cover object-top shadow-soft border"
              />
            ) : (
              <div
                className={`grid place-items-center size-16 rounded-2xl bg-gradient-to-br ${gradient} text-white font-bold text-xl shadow-soft`}
              >
                {initials}
              </div>
            )}
            <div className="absolute -bottom-2 -right-2 grid place-items-center size-7 rounded-full bg-white border-2 border-border shadow-sm">
              <Stethoscope className="size-3.5 text-teal" />
            </div>
          </div>

          <div className="mt-1 space-y-1">
            <h3 className="font-display font-semibold text-base text-navy leading-snug">
              {doctor.name}
            </h3>
            {translatedRole && (
              <p className="text-xs text-muted-foreground font-medium">{translatedRole}</p>
            )}
            <p className="text-[11px] italic text-amber-800">
              {doctor.qualifications ?? t("doctors.qualificationPlaceholder")}
            </p>
            {doctor.experience && (
              <p className="text-[11px] font-semibold text-teal">{doctor.experience}</p>
            )}
          </div>
        </div>

        {slug === "ophthalmology" ? (
          <a
            href="https://mulundeyecare.com/contact"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy border border-border/80 rounded-xl px-4 py-2 hover:bg-navy hover:text-white hover:border-navy transition-all duration-200 w-full justify-center"
          >
            {t("doctors.bookBtn")} <ArrowRight className="size-3" />
          </a>
        ) : (
          <Link
            to="/contact"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy border border-border/80 rounded-xl px-4 py-2 hover:bg-navy hover:text-white hover:border-navy transition-all duration-200 w-full justify-center"
          >
            {t("doctors.bookBtn")} <ArrowRight className="size-3" />
          </Link>
        )}
      </div>
    </div>
  );
}

const DEPT_HERO_IMAGES: Record<string, string> = {
  cardiology: cardioBg,
  orthopaedics: orthoBg,
  oncology: oncoBg,
  neurology: neurologyBg,
  gastroenterology: gastroBg,
  "general-surgery": generalSurgeryBg,
  "plastic-surgery": plasticBg,
  pediatrics: pedBg,
  gynecology: gynecBg,
  "general-medicine": genMedBg,
  nephrology: nephroBg,
  neurosurgery: neuroBg,
  "spine-surgery": spineBg,
  urology: urologyBg,
  "icu-emergency": icuBg,
  ent: entBg,
  ophthalmology: eyeBg,
  hematology: hematologyBg,
};

function DepartmentHeroBackground({ dept }: { dept: Department }) {
  const heroImage = DEPT_HERO_IMAGES[dept.slug];
  if (!heroImage) return null;

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <img
        src={heroImage}
        alt=""
        className="absolute inset-0 size-full object-cover object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/70 to-background/20" />
      <div className="absolute inset-0 bg-gradient-to-b from-background/10 via-transparent to-background/35" />
    </div>
  );
}

function DepartmentPage() {
  const { dept } = Route.useLoaderData() as { dept: Department };
  const { t } = useTranslation();

  const deptName = t(`departments.${dept.slug}.name`, { defaultValue: dept.name });
  const deptTagline = t(`departments.${dept.slug}.tagline`, { defaultValue: dept.tagline });
  const deptDescription = t(`departments.${dept.slug}.description`, {
    defaultValue: dept.description,
  });
  const deptServices = t(`departments.${dept.slug}.services`, {
    returnObjects: true,
  }) as string[];
  const deptHighlights = t(`departments.${dept.slug}.highlights`, {
    returnObjects: true,
  }) as Array<{ title: string; body: string }>;
  const faqList = t("servicesPage.faq", {
    returnObjects: true,
  }) as Array<{ q: string; a: string }>;

  const related = DEPARTMENTS.filter((d) => d.slug !== dept.slug).slice(0, 4);
  const doctors = dept.doctors ?? [];
  const hasDoctors = doctors.length > 0;
  const linkedFacilities = FACILITIES_ITEMS.filter((f) => dept.relatedFacilities.includes(f.id));

  return (
    <div className="overflow-x-hidden">
      <section className="relative overflow-hidden bg-hero">
        <DepartmentHeroBackground dept={dept} />
        <div className="container-px relative mx-auto max-w-7xl py-16 lg:py-20 grid lg:grid-cols-12 gap-10 items-center">
          <Reveal immediate className="lg:col-span-8 space-y-5">
            <Link
              to="/services"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal hover:gap-2.5 transition-all"
            >
              {t("servicesPage.allServicesBack")}
            </Link>
            <div className="flex items-center gap-4">
              <div className="grid place-items-center size-16 rounded-2xl bg-navy text-white shadow-soft shrink-0">
                <DepartmentIcon name={dept.icon} className="size-8" />
              </div>
              <div>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-display text-navy tracking-tight leading-none">
                  {deptName}
                </h1>
                <p className="text-teal font-medium mt-1.5">{deptTagline}</p>
              </div>
            </div>
            <p className="text-foreground/80 max-w-2xl leading-relaxed">{deptDescription}</p>
            <div className="flex flex-wrap gap-3">
              {dept.slug === "ophthalmology" ? (
                <a
                  href="https://mulundeyecare.com/contact"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  {t("common.bookConsultation")} <ArrowRight className="size-4" />
                </a>
              ) : (
                <Link to="/contact" className="btn-primary">
                  {t("common.bookConsultation")} <ArrowRight className="size-4" />
                </Link>
              )}
              <a href={SITE.phoneLink} className="btn-ghost">
                <Phone className="size-4" /> {t("common.callUs")} {SITE.phone}
              </a>
            </div>
          </Reveal>

          <Reveal immediate delay={120} className="lg:col-span-4">
            <div className="rounded-3xl border bg-white/90 backdrop-blur-xl p-6 shadow-elegant space-y-4">
              <div className="text-xs uppercase font-semibold text-navy tracking-wider">
                {t("servicesPage.whyMedstar")}
              </div>
              {(Array.isArray(deptHighlights) ? deptHighlights : dept.highlights).map((h) => (
                <div key={h.title} className="rounded-xl bg-card p-4 border shadow-card">
                  <div className="font-display font-semibold text-sm text-navy">{h.title}</div>
                  <p className="text-xs text-muted-foreground mt-1 leading-relaxed">{h.body}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Consulting Doctors */}
      {hasDoctors && (
        <section className="bg-soft py-16 lg:py-20">
          <div className="container-px mx-auto max-w-7xl">
            <Reveal className="space-y-3 mb-10 text-center">
              <span className="eyebrow">{t("servicesPage.ourSpecialistsEyebrow")}</span>
              <h2 className="text-3xl sm:text-4xl font-display text-navy tracking-tight leading-tight">
                {t("servicesPage.meetDoctorsTitle")}{" "}
                <span className="italic font-normal text-teal">
                  {t("servicesPage.meetDoctorsItalic")}
                </span>
              </h2>
              <p className="text-muted-foreground max-w-xl mx-auto text-sm">
                {t("servicesPage.meetDoctorsSubtitle")}
              </p>
            </Reveal>

            <div
              className={`grid gap-5
                ${doctors.length === 1 ? "sm:grid-cols-1 max-w-xs mx-auto" : ""}
                ${doctors.length === 2 ? "sm:grid-cols-2 max-w-lg mx-auto" : ""}
                ${doctors.length === 3 ? "sm:grid-cols-2 lg:grid-cols-3 max-w-3xl mx-auto" : ""}
                ${doctors.length >= 4 ? "sm:grid-cols-2 lg:grid-cols-4" : ""}
              `}
            >
              {doctors.map((doc, i) => (
                <Reveal key={doc.name} delay={i * 70}>
                  <DoctorCard doctor={doc} index={i} slug={dept.slug} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Services Offered & Clinical Scope */}
      <section className="container-px mx-auto max-w-7xl py-16 lg:py-20">
        <Reveal className="space-y-2 mb-8">
          <span className="eyebrow">{t("servicesPage.servicesOfferedEyebrow")}</span>
          <h2 className="text-3xl sm:text-4xl font-display text-navy tracking-tight leading-tight">
            {t("servicesPage.servicesOfferedTitle")}
          </h2>
          <p className="text-xs sm:text-sm text-muted-foreground max-w-2xl">
            <strong className="text-navy">{t("servicesPage.conditionsTitle")}:</strong>{" "}
            {t("servicesPage.conditionsNote")}
          </p>
        </Reveal>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {(Array.isArray(deptServices) ? deptServices : dept.services).map((s, i) => (
            <Reveal key={s} delay={(i % 3) * 50}>
              <div className="flex items-start gap-3 rounded-2xl border bg-card p-5 shadow-card h-full">
                <CheckCircle2 className="size-5 text-teal shrink-0 mt-0.5" />
                <div>
                  <div className="font-display font-semibold text-sm text-navy">{s}</div>
                  <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                    {t("servicesPage.serviceCardDesc")}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Supporting Facilities */}
        {linkedFacilities.length > 0 && (
          <div className="mt-14 pt-10 border-t">
            <h2 className="text-2xl font-display text-navy mb-5">
              {t("servicesPage.facilitiesTitle")}
            </h2>
            <div className="grid sm:grid-cols-3 gap-4">
              {linkedFacilities.map((f) => (
                <Link
                  key={f.id}
                  to="/facilities"
                  className="group rounded-2xl border bg-card overflow-hidden shadow-card hover:shadow-elegant transition-all flex items-center gap-3.5 p-3"
                >
                  <img
                    src={f.image}
                    alt={t(`facilities.items.${f.id}.alt`)}
                    loading="lazy"
                    className="size-16 rounded-xl object-cover shrink-0"
                  />
                  <div>
                    <div className="font-display font-semibold text-sm text-navy group-hover:text-teal transition-colors">
                      {t(`facilities.items.${f.id}.title`)}
                    </div>
                    <div className="text-xs text-muted-foreground mt-0.5">
                      {t("common.learnMore")} →
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* FAQ */}
      <section className="bg-soft py-16 lg:py-20">
        <div className="container-px mx-auto max-w-3xl">
          <Reveal className="space-y-3 mb-8 text-center">
            <span className="eyebrow">{t("servicesPage.faqEyebrow")}</span>
            <h2 className="text-3xl sm:text-4xl font-display text-navy tracking-tight leading-tight">
              {t("servicesPage.faqTitle")}
            </h2>
          </Reveal>
          <div className="space-y-3">
            {(Array.isArray(faqList) ? faqList : DEFAULT_FAQ).map((f, i) => (
              <FaqItem key={f.q} {...f} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Related */}
      <section className="container-px mx-auto max-w-7xl py-16 lg:py-20">
        <Reveal className="mb-8 flex items-end justify-between">
          <div>
            <span className="eyebrow">{t("servicesPage.moreDeptsEyebrow")}</span>
            <h2 className="text-2xl sm:text-3xl font-display text-navy mt-2">
              {t("servicesPage.exploreRelated")}
            </h2>
          </div>
          <Link
            to="/services"
            className="hidden sm:inline-flex items-center gap-1.5 text-sm font-semibold text-teal hover:gap-2.5 transition-all"
          >
            {t("common.viewAll")} <ArrowRight className="size-4" />
          </Link>
        </Reveal>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {related.map((d) => (
            <Link
              key={d.slug}
              to="/services/$slug"
              params={{ slug: d.slug }}
              className="group rounded-2xl border bg-card p-5 shadow-card hover:shadow-elegant hover:-translate-y-1 transition-all"
            >
              <div className="grid place-items-center size-11 rounded-xl bg-navy/5 text-navy group-hover:bg-navy group-hover:text-white transition-all mb-3">
                <DepartmentIcon name={d.icon} className="size-5" />
              </div>
              <div className="font-display font-semibold text-navy">
                {t(`departments.${d.slug}.name`, { defaultValue: d.name })}
              </div>
              <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                {t(`departments.${d.slug}.tagline`, { defaultValue: d.tagline })}
              </p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

function FaqItem({ q, a, index }: { q: string; a: string; index: number }) {
  const [open, setOpen] = useState(index === 0);
  return (
    <div className="rounded-2xl border bg-card shadow-card overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="w-full flex items-center justify-between gap-4 p-5 text-left cursor-pointer"
      >
        <span className="font-semibold text-sm sm:text-base text-navy">{q}</span>
        <ChevronDown
          className={`size-5 text-teal transition-transform duration-200 shrink-0 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>
      <div
        className={`grid transition-all duration-300 ${
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <p className="px-5 pb-5 text-sm text-muted-foreground leading-relaxed">{a}</p>
        </div>
      </div>
    </div>
  );
}
