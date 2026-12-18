import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Phone } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Reveal } from "@/components/Reveal";
import { SITE } from "@/lib/site";
import { breadcrumbSchema, buildPageHead, webPageSchema } from "@/lib/seo";
import pmjayLogo from "@/assets/pmjay-logo.png";
import mjpjayLogo from "@/assets/mjpjay-logo.png";
import pmjaysite from "@/assets/pmjay-site.jpg";

export const Route = createFileRoute("/pmjay")({
  head: () =>
    buildPageHead({
      title: "PMJAY & MJPJAY Scheme Benefits — Medstar Hospital Mulund",
      description:
        "Avail scheme benefits for treatment under Ayushman Bharat PMJAY & Mahatma Jyotirao Phule Jan Arogya Yojana (MJPJAY) at Medstar Hospital, Mulund West.",
      path: "/pmjay",
      ogTitle: "PMJAY & MJPJAY Scheme Benefits — Medstar Hospital",
      ogDescription:
        "100% cashless healthcare for orange/yellow ration card holders. Fully empanelled hospital in Mumbai.",
      jsonLd: [
        webPageSchema(
          "WebPage",
          "PMJAY & MJPJAY Scheme Benefits — Medstar Hospital Mulund",
          "Cashless treatment under Ayushman Bharat PMJAY & MJPJAY at Medstar Multispeciality Hospital and ICU.",
          "/pmjay",
        ),
        breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "PMJAY & MJPJAY", path: "/pmjay" },
        ]),
      ],
    }),
  component: PmjayPage,
});

function PmjayPage() {
  const { t } = useTranslation();
  const steps = t("pmjay.steps", {
    returnObjects: true,
  }) as Array<{ title: string; body: string; foot: string }>;

  return (
    <div className="overflow-x-hidden">
      <section className="relative bg-hero">
        <div className="absolute inset-0 grid-lines opacity-40 pointer-events-none" />
        <div className="container-px mx-auto max-w-7xl py-16 lg:py-24 text-center space-y-6 relative">
          <Reveal immediate className="flex justify-center items-center gap-4 sm:gap-6 mb-2">
            <div className="bg-white rounded-2xl p-2.5 shadow-soft border size-36 sm:size-44 flex items-center justify-center">
              <img
                src={pmjayLogo}
                alt="Ayushman Bharat AB-PMJAY Logo"
                width={300}
                height={300}
                className="max-h-full max-w-full object-contain"
              />
            </div>
            <div className="bg-white rounded-2xl p-2.5 shadow-soft border size-36 sm:size-44 flex items-center justify-center">
              <img
                src={mjpjayLogo}
                alt="Mahatma Jyotirao Phule Jan Arogya Yojana MJPJAY Logo"
                width={400}
                height={403}
                className="max-h-full max-w-full object-contain"
              />
            </div>
          </Reveal>

          <Reveal immediate>
            <span className="eyebrow bg-teal/15 text-navy inline-flex">
              <span className="size-2 rounded-full bg-teal animate-pulse-soft" /> {t("pmjay.badge")}
            </span>
            <h1 className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-display text-navy tracking-tight leading-tight max-w-4xl mx-auto">
              {t("pmjay.title")}{" "}
              <span className="italic font-normal text-teal">{t("pmjay.titleItalic")}</span>{" "}
              {t("pmjay.titleEnd")}
            </h1>
            <p className="mt-4 max-w-2xl mx-auto text-muted-foreground text-base sm:text-lg">
              {t("pmjay.subtitle")}
            </p>
            <div className="flex flex-wrap gap-3 justify-center pt-5">
              <a href={SITE.phoneLink} className="btn-primary">
                {t("pmjay.callHelpDesk")} <ArrowRight className="size-4" />
              </a>
              <Link to="/contact" className="btn-ghost">
                {t("pmjay.visitHospital")}
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <Reveal className="flex justify-center items-center my-12 px-4">
        <img
          src={pmjaysite}
          alt={t("pmjay.posterAlt")}
          loading="lazy"
          className="w-full max-w-xl rounded-3xl shadow-elegant border"
        />
      </Reveal>

      <section className="bg-soft py-16 md:py-24">
        <div className="container-px mx-auto max-w-7xl">
          <Reveal className="text-center max-w-2xl mx-auto mb-14 space-y-3">
            <span className="eyebrow">{t("pmjay.checklistEyebrow")}</span>
            <h2 className="font-display text-3xl sm:text-4xl text-navy leading-tight">
              {t("pmjay.checklistTitle")}
            </h2>
            <p className="text-muted-foreground text-sm sm:text-base">
              {t("pmjay.checklistSubtitle")}
            </p>
          </Reveal>

          <div className="grid md:grid-cols-3 gap-6">
            {steps.map((s, idx) => (
              <Reveal key={s.title} delay={idx * 80}>
                <div className="rounded-2xl bg-white border p-7 h-full flex flex-col justify-between shadow-card">
                  <div>
                    <div className="font-display text-4xl text-teal/40 font-bold mb-4">
                      0{idx + 1}
                    </div>
                    <h3 className="font-semibold text-lg text-navy">{s.title}</h3>
                    <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{s.body}</p>
                  </div>
                  <div className="mt-5 pt-4 border-t text-xs text-muted-foreground">{s.foot}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="container-px mx-auto max-w-7xl pb-16 md:pb-24">
        <div className="rounded-[2.5rem] bg-navy text-white p-10 sm:p-14 text-center shadow-elegant relative overflow-hidden">
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
              backgroundSize: "24px 24px",
            }}
          />
          <div className="relative space-y-6 max-w-xl mx-auto">
            <h2 className="font-display text-3xl sm:text-5xl tracking-tight leading-tight">
              {t("pmjay.ctaTitle")}
            </h2>
            <p className="opacity-90 max-w-md mx-auto text-sm leading-relaxed">
              {t("pmjay.ctaBody")}
            </p>
            <div className="flex flex-wrap gap-3 justify-center pt-2">
              <a
                href={SITE.phoneLink}
                className="btn-ghost bg-white text-navy inline-flex items-center gap-2"
              >
                <Phone className="size-4" /> {t("pmjay.callHelpDesk")}: {SITE.phone}
              </a>
              <Link
                to="/contact"
                className="btn-primary bg-white/10 hover:bg-white/20 text-white border-white/20 border"
              >
                {t("pmjay.getDirections")}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
