import { createFileRoute, Link } from "@tanstack/react-router";
import { AlertCircle, ArrowRight, CheckCircle2, Phone } from "lucide-react";
import { useTranslation } from "react-i18next";
import { FACILITIES_ITEMS, SITE } from "@/lib/site";
import { breadcrumbSchema, buildPageHead, webPageSchema } from "@/lib/seo";
import { Reveal } from "@/components/Reveal";

export const Route = createFileRoute("/facilities")({
  head: () =>
    buildPageHead({
      title: "Hospital Facilities & Infrastructure — Medstar Hospital Mulund",
      description:
        "Explore verified facilities at Medstar Multispeciality Hospital and ICU in Mulund West: 10-bed ICU, modular Major & Minor OT, Recovery Room, Wards, Deluxe Rooms, OPD, and Pharmacy.",
      path: "/facilities",
      ogTitle: "Facilities & Infrastructure — Medstar Hospital",
      ogDescription:
        "Genuine photographs and details of our ICU, operation theatres, patient rooms, OPD, and clinical infrastructure in Mulund West, Mumbai.",
      jsonLd: [
        webPageSchema(
          "WebPage",
          "Hospital Facilities & Infrastructure — Medstar Hospital",
          "10-bed ICU, modular operation theatres, patient rooms, OPD, reception, and pharmacy at Medstar Hospital Mulund.",
          "/facilities",
        ),
        breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Facilities", path: "/facilities" },
        ]),
      ],
    }),
  component: FacilitiesPage,
});

function FacilitiesPage() {
  const { t } = useTranslation();

  return (
    <div className="overflow-x-hidden">
      <section className="bg-hero">
        <div className="container-px mx-auto max-w-7xl py-16 lg:py-24 text-center space-y-5">
          <Reveal immediate>
            <span className="eyebrow">{t("facilities.eyebrow")}</span>
            <h1 className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-display text-navy tracking-tight leading-tight">
              {t("facilities.title")}{" "}
              <span className="italic font-normal text-teal">{t("facilities.titleAccent")}</span>.
            </h1>
            <p className="mt-4 max-w-2xl mx-auto text-muted-foreground leading-relaxed">
              {t("facilities.subtitle")}
            </p>
          </Reveal>
        </div>
      </section>

      {/* Transparency / Admin Verification Banner */}
      <section className="container-px mx-auto max-w-7xl pt-10">
        <div className="rounded-2xl border border-teal/25 bg-accent/40 p-4 sm:p-5 flex items-start gap-3 text-sm text-navy">
          <AlertCircle className="size-5 text-teal shrink-0 mt-0.5" />
          <p className="leading-relaxed">{t("facilities.verificationBanner")}</p>
        </div>
      </section>

      {/* Facilities Grid */}
      <section className="container-px mx-auto max-w-7xl py-12 lg:py-16">
        <div className="grid md:grid-cols-2 gap-8">
          {FACILITIES_ITEMS.map((item, idx) => {
            const title = t(`facilities.items.${item.id}.title`);
            const description = t(`facilities.items.${item.id}.description`);
            const alt = t(`facilities.items.${item.id}.alt`);
            return (
              <Reveal key={item.id} delay={(idx % 2) * 80}>
                <article
                  id={item.id}
                  className="rounded-3xl border bg-card overflow-hidden shadow-card hover:shadow-elegant transition-all h-full flex flex-col"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-2 p-2 bg-muted/40">
                    <div
                      className={`${
                        item.secondaryImage ? "sm:col-span-7" : "sm:col-span-12"
                      } aspect-[16/10] overflow-hidden rounded-2xl bg-muted`}
                    >
                      <img
                        src={item.image}
                        alt={alt}
                        loading={idx < 2 ? "eager" : "lazy"}
                        className="size-full object-cover hover:scale-[1.03] transition-transform duration-500"
                      />
                    </div>
                    {item.secondaryImage && (
                      <div className="sm:col-span-5 aspect-[16/10] sm:aspect-auto overflow-hidden rounded-2xl bg-muted">
                        <img
                          src={item.secondaryImage}
                          alt={alt}
                          loading="lazy"
                          className="size-full object-cover hover:scale-[1.03] transition-transform duration-500"
                        />
                      </div>
                    )}
                  </div>

                  <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between gap-5">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <span
                          className={`inline-flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-1 rounded-full ${
                            item.needsVerification
                              ? "bg-amber-50 text-amber-800 border border-amber-200"
                              : "bg-teal/10 text-navy border border-teal/20"
                          }`}
                        >
                          {item.needsVerification
                            ? t("facilities.reviewLabel")
                            : t("facilities.verifiedLabel")}
                        </span>
                      </div>
                      <h2 className="font-display text-2xl text-navy leading-tight">{title}</h2>
                      <p className="mt-2.5 text-sm text-muted-foreground leading-relaxed">
                        {description}
                      </p>
                      <ul className="mt-4 flex flex-wrap gap-2">
                        {item.verifiedSpecs.map((spec) => (
                          <li
                            key={spec}
                            className="inline-flex items-center gap-1.5 text-xs font-medium text-navy bg-soft border rounded-full px-3 py-1"
                          >
                            <CheckCircle2 className="size-3.5 text-teal shrink-0" />
                            {spec}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-4 border-t flex flex-wrap items-center justify-between gap-3">
                      <Link
                        to="/contact"
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal hover:gap-2.5 transition-all"
                      >
                        {t("facilities.bookCta")} <ArrowRight className="size-4" />
                      </Link>
                      <a
                        href={SITE.phoneLink}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy hover:text-teal transition"
                      >
                        <Phone className="size-3.5" /> {SITE.phone}
                      </a>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>
    </div>
  );
}
