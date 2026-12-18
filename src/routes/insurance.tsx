import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BadgeCheck,
  Building2,
  Clock,
  HeartHandshake,
  ShieldCheck,
  Wallet,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { INSURERS } from "@/lib/site";
import { breadcrumbSchema, buildPageHead, webPageSchema } from "@/lib/seo";
import { Reveal } from "@/components/Reveal";

export const Route = createFileRoute("/insurance")({
  head: () =>
    buildPageHead({
      title: "Insurance & Cashless — Medstar Hospital",
      description:
        "Cashless insurance at Medstar Hospital with Mediassist, Tata AIG, Bajaj Allianz, ACKO, Care Health, Heritage and more.",
      path: "/insurance",
      ogTitle: "Insurance Partners — Medstar Hospital",
      ogDescription:
        "Cashless treatment, faster admission and stress-free claims with our insurance network.",
      jsonLd: [
        webPageSchema(
          "WebPage",
          "Insurance & Cashless Treatment — Medstar Hospital",
          "Cashless health insurance and TPA empanelment at Medstar Multispeciality Hospital and ICU.",
          "/insurance",
        ),
        breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Insurance", path: "/insurance" },
        ]),
      ],
    }),
  component: InsurancePage,
});

const BENEFIT_ICONS = [Wallet, Clock, HeartHandshake, ShieldCheck, Building2, BadgeCheck] as const;

function InsurancePage() {
  const { t } = useTranslation();
  const benefits = t("insurance.benefits", {
    returnObjects: true,
  }) as Array<{ title: string; body: string }>;

  return (
    <div className="overflow-x-hidden">
      <section className="bg-hero">
        <div className="container-px mx-auto max-w-7xl py-16 lg:py-24 text-center space-y-5">
          <Reveal immediate>
            <span className="eyebrow">{t("insurance.eyebrow")}</span>
            <h1 className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-display text-navy tracking-tight leading-tight">
              {t("insurance.title")}{" "}
              <span className="italic font-normal text-teal">{t("insurance.titleItalic")}</span>
            </h1>
            <p className="mt-4 max-w-2xl mx-auto text-muted-foreground">
              {t("insurance.subtitle")}
            </p>
          </Reveal>
        </div>
      </section>

      <section className="container-px mx-auto max-w-7xl py-20">
        <Reveal className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <h2 className="text-3xl sm:text-4xl font-display text-navy tracking-tight leading-tight">
            {t("insurance.partnersTitle")}
          </h2>
          <p className="text-muted-foreground">{t("insurance.partnersSubtitle")}</p>
        </Reveal>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
          {INSURERS.map((name, i) => (
            <Reveal key={name} delay={(i % 4) * 60}>
              <div className="group rounded-2xl border bg-card p-6 text-center shadow-card hover:shadow-elegant hover:-translate-y-1 transition-all relative overflow-hidden h-full">
                <div className="absolute inset-0 bg-hero opacity-0 group-hover:opacity-60 transition-opacity" />
                <div className="relative">
                  <div className="grid place-items-center mx-auto size-14 rounded-2xl bg-navy/5 text-navy group-hover:bg-navy group-hover:text-white transition-all mb-3">
                    <ShieldCheck className="size-6" />
                  </div>
                  <div className="font-display font-semibold text-navy">{name}</div>
                  <div className="text-xs text-muted-foreground mt-1 font-medium">
                    {t("insurance.cashlessApproved")}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-soft py-20">
        <div className="container-px mx-auto max-w-7xl">
          <Reveal className="text-center mb-12 space-y-3">
            <span className="eyebrow">{t("insurance.benefitsEyebrow")}</span>
            <h2 className="text-3xl sm:text-4xl font-display text-navy tracking-tight leading-tight">
              {t("insurance.benefitsTitle")}
            </h2>
          </Reveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {benefits.map((b, i) => {
              const Icon = BENEFIT_ICONS[i % BENEFIT_ICONS.length];
              return (
                <Reveal key={b.title} delay={(i % 3) * 70}>
                  <div className="h-full rounded-2xl border bg-card p-6 shadow-card hover:shadow-elegant hover:-translate-y-1 transition-all">
                    <div className="grid place-items-center size-12 rounded-xl bg-navy text-white shadow-soft mb-4">
                      <Icon className="size-5" />
                    </div>
                    <h3 className="font-display font-semibold text-navy">{b.title}</h3>
                    <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{b.body}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="container-px mx-auto max-w-7xl py-20">
        <div className="rounded-[2rem] bg-navy p-10 sm:p-14 text-white text-center shadow-elegant relative overflow-hidden">
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
              backgroundSize: "24px 24px",
            }}
          />
          <div className="relative space-y-5 max-w-xl mx-auto">
            <h2 className="font-display text-3xl sm:text-4xl tracking-tight leading-tight">
              {t("insurance.ctaTitle")}
            </h2>
            <p className="opacity-90 max-w-md mx-auto text-sm leading-relaxed">
              {t("insurance.ctaBody")}
            </p>
            <div className="pt-2">
              <Link to="/contact" className="btn-ghost bg-white text-navy">
                {t("insurance.ctaBtn")} <ArrowRight className="size-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
