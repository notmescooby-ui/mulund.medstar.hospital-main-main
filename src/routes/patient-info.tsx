import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  AlertTriangle,
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  ChevronDown,
  Clock,
  FileText,
  LogOut,
  Phone,
  ShieldCheck,
  Stethoscope,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { SITE } from "@/lib/site";
import { breadcrumbSchema, buildPageHead, webPageSchema } from "@/lib/seo";
import { Reveal } from "@/components/Reveal";

export const Route = createFileRoute("/patient-info")({
  head: () =>
    buildPageHead({
      title: "Patient Information Centre — Medstar Hospital Mulund",
      description:
        "Patient admission guide, required documents, OPD consultation process, appointment enquiry, visiting hours, cashless insurance, AB-PMJAY / MJPJAY, and FAQs at Medstar Hospital.",
      path: "/patient-info",
      ogTitle: "Patient Information Centre — Medstar Hospital Mulund",
      ogDescription:
        "Admission, OPD, documents, insurance, PMJAY, discharge guidance, and FAQs for patients and families.",
      jsonLd: [
        webPageSchema(
          "WebPage",
          "Patient Information Centre — Medstar Hospital Mulund",
          "Patient guide covering admission, documents, OPD, appointments, visiting hours, insurance, PMJAY, discharge, and FAQs.",
          "/patient-info",
        ),
        breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Patient Information Centre", path: "/patient-info" },
        ]),
      ],
    }),
  component: PatientInfoPage,
});

function PatientInfoPage() {
  const { t } = useTranslation();
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const admissionSteps = t("patientInfo.sections.admission.steps", {
    returnObjects: true,
  }) as string[];
  const docItems = t("patientInfo.sections.documents.items", { returnObjects: true }) as string[];
  const opdItems = t("patientInfo.sections.opd.items", { returnObjects: true }) as string[];
  const dischargeItems = t("patientInfo.sections.discharge.items", {
    returnObjects: true,
  }) as string[];
  const faqs = t("patientInfo.faqs", { returnObjects: true }) as Array<{ q: string; a: string }>;

  return (
    <div className="overflow-x-hidden">
      <section className="bg-hero">
        <div className="container-px mx-auto max-w-7xl py-16 lg:py-24 text-center space-y-5">
          <Reveal immediate>
            <span className="eyebrow">{t("patientInfo.eyebrow")}</span>
            <h1 className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-display text-navy tracking-tight leading-tight">
              {t("patientInfo.title")}{" "}
              <span className="italic font-normal text-teal">{t("patientInfo.titleAccent")}</span>.
            </h1>
            <p className="mt-4 max-w-2xl mx-auto text-muted-foreground leading-relaxed">
              {t("patientInfo.subtitle")}
            </p>
          </Reveal>
        </div>
      </section>

      {/* Policy Verification Notice */}
      <section className="container-px mx-auto max-w-7xl pt-10">
        <div className="rounded-2xl border border-amber-300/70 bg-amber-50/70 p-5 flex items-start gap-3 text-sm text-amber-950">
          <AlertTriangle className="size-5 text-amber-700 shrink-0 mt-0.5" />
          <div>
            <div className="font-semibold">{t("patientInfo.policyNoticeTitle")}</div>
            <p className="mt-1 leading-relaxed text-amber-900/90">
              {t("patientInfo.policyNoticeBody")}
            </p>
          </div>
        </div>
      </section>

      {/* Main Patient Guide Cards */}
      <section className="container-px mx-auto max-w-7xl py-12 lg:py-16">
        <div className="grid lg:grid-cols-2 gap-6">
          {/* 1. Admission Procedure */}
          <GuideCard
            icon={CalendarCheck}
            title={t("patientInfo.sections.admission.title")}
            badge={t("patientInfo.sections.admission.badge")}
          >
            <ol className="space-y-2.5 text-sm text-foreground/80">
              {admissionSteps.map((step, i) => (
                <li key={i} className="flex gap-2.5">
                  <span className="font-display font-bold text-teal shrink-0">0{i + 1}.</span>
                  <span className="leading-relaxed">{step}</span>
                </li>
              ))}
            </ol>
          </GuideCard>

          {/* 2. Documents Required */}
          <GuideCard
            icon={FileText}
            title={t("patientInfo.sections.documents.title")}
            badge={t("patientInfo.sections.documents.badge")}
          >
            <ul className="space-y-2.5 text-sm text-foreground/80">
              {docItems.map((item, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <CheckCircle2 className="size-4 text-teal shrink-0 mt-1" />
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </GuideCard>

          {/* 3. OPD Consultation Process */}
          <GuideCard
            icon={Stethoscope}
            title={t("patientInfo.sections.opd.title")}
            badge={t("patientInfo.sections.opd.badge")}
          >
            <ul className="space-y-2.5 text-sm text-foreground/80">
              {opdItems.map((item, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <CheckCircle2 className="size-4 text-teal shrink-0 mt-1" />
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </GuideCard>

          {/* 4. Appointment Enquiries */}
          <GuideCard
            icon={Phone}
            title={t("patientInfo.sections.appointments.title")}
            badge={t("patientInfo.sections.appointments.badge")}
          >
            <p className="text-sm text-foreground/80 leading-relaxed">
              {t("patientInfo.sections.appointments.body")}
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link to="/contact" className="btn-primary text-xs py-2.5 px-4">
                {t("common.bookAppointment")} <ArrowRight className="size-3.5" />
              </Link>
              <a href={SITE.phoneLink} className="btn-ghost text-xs py-2.5 px-4">
                <Phone className="size-3.5" /> {SITE.phone}
              </a>
            </div>
          </GuideCard>

          {/* 5. Visiting Hours */}
          <GuideCard
            icon={Clock}
            title={t("patientInfo.sections.visiting.title")}
            badge={t("patientInfo.sections.visiting.badge")}
            pending
          >
            <p className="text-sm text-foreground/80 leading-relaxed">
              {t("patientInfo.sections.visiting.body")}
            </p>
          </GuideCard>

          {/* 6. Discharge Procedure */}
          <GuideCard
            icon={LogOut}
            title={t("patientInfo.sections.discharge.title")}
            badge={t("patientInfo.sections.discharge.badge")}
            pending
          >
            <ul className="space-y-2.5 text-sm text-foreground/80">
              {dischargeItems.map((item, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <CheckCircle2 className="size-4 text-teal shrink-0 mt-1" />
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </GuideCard>

          {/* 7. Insurance & Cashless */}
          <GuideCard
            icon={ShieldCheck}
            title={t("patientInfo.sections.insurance.title")}
            badge={t("patientInfo.sections.insurance.badge")}
          >
            <p className="text-sm text-foreground/80 leading-relaxed">
              {t("patientInfo.sections.insurance.body")}
            </p>
            <div className="mt-5">
              <Link
                to="/insurance"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal hover:gap-2.5 transition-all"
              >
                {t("patientInfo.sections.insurance.cta")} <ArrowRight className="size-4" />
              </Link>
            </div>
          </GuideCard>

          {/* 8. PMJAY / MJPJAY */}
          <GuideCard
            icon={ShieldCheck}
            title={t("patientInfo.sections.pmjay.title")}
            badge={t("patientInfo.sections.pmjay.badge")}
          >
            <p className="text-sm text-foreground/80 leading-relaxed">
              {t("patientInfo.sections.pmjay.body")}
            </p>
            <div className="mt-5">
              <Link
                to="/pmjay"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal hover:gap-2.5 transition-all"
              >
                {t("patientInfo.sections.pmjay.cta")} <ArrowRight className="size-4" />
              </Link>
            </div>
          </GuideCard>
        </div>
      </section>

      {/* FAQs */}
      <section className="bg-soft py-16 lg:py-20">
        <div className="container-px mx-auto max-w-3xl">
          <div className="text-center space-y-3 mb-8">
            <span className="eyebrow">{t("servicesPage.faqEyebrow")}</span>
            <h2 className="text-3xl sm:text-4xl font-display text-navy tracking-tight">
              {t("patientInfo.faqTitle")}
            </h2>
          </div>
          <div className="space-y-3">
            {faqs.map((item, i) => {
              const isOpen = openFaq === i;
              return (
                <div
                  key={item.q}
                  className="rounded-2xl border bg-card shadow-card overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 p-5 text-left cursor-pointer"
                  >
                    <span className="font-semibold text-sm sm:text-base text-navy">{item.q}</span>
                    <ChevronDown
                      className={`size-5 text-teal shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 text-sm text-muted-foreground leading-relaxed">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}

function GuideCard({
  icon: Icon,
  title,
  badge,
  pending = false,
  children,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  badge: string;
  pending?: boolean;
  children: React.ReactNode;
}) {
  return (
    <Reveal>
      <div className="rounded-3xl border bg-card p-6 sm:p-8 shadow-card h-full flex flex-col">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-3">
            <span className="grid place-items-center size-11 rounded-2xl bg-navy text-white shrink-0">
              <Icon className="size-5" />
            </span>
            <h2 className="font-display text-xl sm:text-2xl text-navy leading-tight">{title}</h2>
          </div>
          <span
            className={`text-[11px] font-semibold px-3 py-1 rounded-full ${
              pending
                ? "bg-amber-50 text-amber-800 border border-amber-200"
                : "bg-teal/10 text-navy border border-teal/20"
            }`}
          >
            {badge}
          </span>
        </div>
        <div className="flex-1">{children}</div>
      </div>
    </Reveal>
  );
}
