import { createFileRoute, Link, Outlet, useLocation } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import { DEPARTMENTS } from "@/lib/site";
import { buildPageHead, servicesIndexSchema } from "@/lib/seo";
import { Reveal } from "@/components/Reveal";
import { DepartmentIcon } from "@/components/DepartmentIcon";

export const Route = createFileRoute("/services")({
  head: ({ matches }) => {
    const isChildRoute = matches.some(
      (m) => (m.routeId as string) !== "__root__" && (m.routeId as string) !== "/services",
    );
    if (isChildRoute) return {};
    return buildPageHead({
      title: "Services & Departments — Medstar Hospital",
      description: `Explore ${DEPARTMENTS.length} specialist departments at Medstar — orthopaedics, cardiology, neurology, oncology, ICU, gynaecology, pediatrics and more.`,
      path: "/services",
      ogTitle: "Medstar Hospital — Specialist Departments",
      ogDescription: "Multispeciality care under one roof in Mulund West, Mumbai.",
      jsonLd: servicesIndexSchema(),
    });
  },
  component: ServicesLayout,
});

function ServicesLayout() {
  const loc = useLocation();
  const isIndex = loc.pathname === "/services" || loc.pathname === "/services/";
  if (!isIndex) return <Outlet />;
  return <ServicesIndex />;
}

function ServicesIndex() {
  const { t } = useTranslation();

  return (
    <div className="overflow-x-hidden">
      <section className="bg-hero">
        <div className="container-px mx-auto max-w-7xl py-16 lg:py-24 text-center space-y-5">
          <Reveal immediate>
            <span className="eyebrow">{t("servicesPage.eyebrow")}</span>
            <h1 className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-display text-navy tracking-tight leading-tight">
              {t("servicesPage.title")}{" "}
              <span className="italic font-normal text-teal">{t("servicesPage.titleAccent")}</span>
            </h1>
            <p className="mt-4 max-w-2xl mx-auto text-muted-foreground">
              {t("servicesPage.subtitle")}
            </p>
          </Reveal>
        </div>
      </section>

      <section className="container-px mx-auto max-w-7xl py-16 lg:py-24">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {DEPARTMENTS.map((d, i) => (
            <Reveal key={d.slug} delay={(i % 3) * 70}>
              <Link
                to="/services/$slug"
                params={{ slug: d.slug }}
                className="group block h-full rounded-2xl border bg-card p-7 shadow-card hover:shadow-elegant hover:-translate-y-1 transition-all relative overflow-hidden"
              >
                <div className="absolute -top-12 -right-12 size-40 rounded-full bg-primary-gradient opacity-0 group-hover:opacity-10 blur-2xl transition-all duration-500" />
                <div className="relative">
                  <div className="grid place-items-center size-14 rounded-2xl bg-navy/5 text-navy group-hover:bg-navy group-hover:text-white transition-all duration-300 mb-5">
                    <DepartmentIcon name={d.icon} className="size-7" />
                  </div>
                  <h2 className="font-display text-xl text-navy font-bold">
                    {t(`departments.${d.slug}.name`, { defaultValue: d.name })}
                  </h2>
                  <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
                    {t(`departments.${d.slug}.description`, { defaultValue: d.description })}
                  </p>
                  <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-teal group-hover:gap-2.5 transition-all">
                    {t("servicesPage.viewDept")} <ArrowRight className="size-4" />
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
