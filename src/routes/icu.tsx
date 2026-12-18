import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Activity,
  Ambulance,
  ArrowRight,
  Phone,
  ShieldCheck,
  Siren,
  Stethoscope,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { Reveal } from "@/components/Reveal";
import { SITE } from "@/lib/site";
import { breadcrumbSchema, buildPageHead, webPageSchema } from "@/lib/seo";
import icuMainImg from "@/assets/iccu 2.jpg";

export const Route = createFileRoute("/icu")({
  head: () =>
    buildPageHead({
      title: "ICU & Emergency Care — Medstar Hospital Mulund",
      description:
        "24×7 multi-parameter ICU, trained intensivists, ventilator support and rapid emergency response at Medstar, Mulund West.",
      path: "/icu",
      ogTitle: "24×7 ICU & Emergency Care — Medstar Hospital Mulund",
      ogDescription:
        "10-bed multi-parameter ICU, ventilator support, intensivists and in-house ambulance ready around the clock in Mulund West, Mumbai.",
      jsonLd: [
        webPageSchema(
          "MedicalWebPage",
          "ICU & Emergency Care — Medstar Hospital Mulund",
          "24×7 multi-parameter ICU, trained intensivists, ventilator support and rapid emergency response.",
          "/icu",
        ),
        breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "ICU & Emergency", path: "/icu" },
        ]),
      ],
    }),
  component: ICU,
});

const CAPABILITY_ICONS = [Activity, Stethoscope, ShieldCheck, Ambulance] as const;

function ICU() {
  const { t } = useTranslation();
  const capabilities = t("icu.capabilities", {
    returnObjects: true,
  }) as Array<{ title: string; body: string }>;

  return (
    <div>
      <section className="relative overflow-hidden">
        <div className="container-px mx-auto max-w-7xl py-16 md:py-24">
          <div className="relative overflow-hidden rounded-[2rem] ink-panel p-8 sm:p-12 lg:p-16">
            <div className="absolute inset-0 grid-lines opacity-20 pointer-events-none" />
            <div className="absolute -top-10 -right-10 size-80 rounded-full bg-teal/25 blur-3xl pointer-events-none" />
            <div className="absolute -bottom-16 -left-10 size-96 rounded-full bg-red/15 blur-3xl pointer-events-none" />
            <div className="relative grid lg:grid-cols-12 gap-10 items-center">
              <Reveal immediate className="lg:col-span-7">
                <span className="eyebrow-dark">
                  <Siren className="size-3 text-red animate-pulse-soft" /> {t("icu.badge")}
                </span>
                <h1 className="mt-6 font-display text-4xl sm:text-6xl lg:text-7xl tracking-[-0.03em] leading-[1.02]">
                  {t("icu.title")}{" "}
                  <span className="italic text-teal font-normal">{t("icu.titleItalic")}</span>
                </h1>
                <p className="mt-6 max-w-xl text-white/75 leading-relaxed">{t("icu.subtitle")}</p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <a href={SITE.phoneLink} className="btn-red">
                    <Phone className="size-4" /> {t("icu.emergencyBtn")} {SITE.phone}
                  </a>
                  <Link to="/contact" className="btn-ghost bg-white text-navy">
                    {t("icu.directionsBtn")} <ArrowRight className="size-4" />
                  </Link>
                </div>
              </Reveal>

              <Reveal immediate delay={120} className="lg:col-span-5">
                <div className="rounded-2xl overflow-hidden border border-white/15 aspect-[4/3]">
                  <img
                    src={icuMainImg}
                    alt={t("facilities.items.icu.alt")}
                    className="size-full object-cover"
                  />
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="container-px mx-auto max-w-7xl py-16 md:py-24">
        <Reveal>
          <span className="eyebrow">
            <span className="size-1.5 rounded-full bg-red" /> {t("icu.capabilitiesEyebrow")}
          </span>
          <h2 className="mt-5 font-display text-3xl sm:text-4xl md:text-5xl text-navy tracking-[-0.03em] leading-[1.06] max-w-2xl">
            {t("icu.capabilitiesTitle")}
          </h2>
        </Reveal>
        <div className="mt-12 grid sm:grid-cols-2 gap-4">
          {capabilities.map((c, i) => {
            const Icon = CAPABILITY_ICONS[i % CAPABILITY_ICONS.length];
            return (
              <Reveal key={c.title} delay={i * 70}>
                <div className="rounded-2xl border bg-white p-7 h-full card-lift">
                  <span className="grid place-items-center size-11 rounded-full bg-navy text-white mb-6">
                    <Icon className="size-5" />
                  </span>
                  <h3 className="font-display text-2xl text-navy">{c.title}</h3>
                  <p className="mt-2.5 text-sm text-muted-foreground leading-relaxed">{c.body}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>
    </div>
  );
}
