import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { AlertCircle, ArrowUpRight, Award, Clock, GraduationCap, Search, Star } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Reveal } from "@/components/Reveal";
import { DEPARTMENTS, getAllDoctors } from "@/lib/site";
import { buildPageHead, doctorsDirectorySchema } from "@/lib/seo";

export const Route = createFileRoute("/doctors")({
  head: () =>
    buildPageHead({
      title: "Our Doctors — Medstar Hospital Mulund",
      description:
        "Meet the specialists at Medstar Multispeciality Hospital & ICU in Mulund West, Mumbai.",
      path: "/doctors",
      ogTitle: "Our Specialist Doctors — Medstar Hospital Mulund",
      ogDescription:
        "Senior consultants across orthopaedics, cardiology, neurology, gynaecology, surgery, pediatrics and more in Mulund West, Mumbai.",
      jsonLd: doctorsDirectorySchema(),
    }),
  component: Doctors,
});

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

function Doctors() {
  const { t } = useTranslation();
  const [selectedDept, setSelectedDept] = useState<string>("all");
  const [query, setQuery] = useState("");

  const allDoctors = useMemo(() => getAllDoctors(), []);
  const deptOptions = useMemo(() => DEPARTMENTS.filter((d) => (d.doctors?.length ?? 0) > 0), []);

  const filteredDoctors = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allDoctors.filter((d) => {
      if (selectedDept !== "all" && d.slug !== selectedDept) return false;
      if (!q) return true;
      const translatedDept = t(`departments.${d.slug}.name`, { defaultValue: d.department });
      const translatedRole = t(`doctors.roles.${d.role}`, { defaultValue: d.role });
      return (
        d.name.toLowerCase().includes(q) ||
        d.department.toLowerCase().includes(q) ||
        translatedDept.toLowerCase().includes(q) ||
        translatedRole.toLowerCase().includes(q)
      );
    });
  }, [allDoctors, selectedDept, query, t]);

  return (
    <div className="overflow-x-hidden">
      <section className="bg-hero">
        <div className="container-px mx-auto max-w-7xl py-16 lg:py-24 text-center space-y-5">
          <Reveal immediate>
            <span className="eyebrow">
              <span className="size-2 rounded-full bg-teal animate-pulse-soft" />{" "}
              {t("doctors.eyebrow")}
            </span>
            <h1 className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-display text-navy tracking-tight leading-tight">
              {t("doctors.title")}{" "}
              <span className="italic font-normal text-teal">{t("doctors.titleAccent")}</span>
            </h1>
            <p className="mt-4 max-w-2xl mx-auto text-muted-foreground leading-relaxed">
              {t("doctors.subtitle")}
            </p>
          </Reveal>
        </div>
      </section>

      {/* Admin Verification Transparency Note */}
      <section className="container-px mx-auto max-w-7xl pt-8">
        <div className="rounded-2xl border border-teal/25 bg-accent/40 p-4 flex items-start gap-3 text-xs sm:text-sm text-navy">
          <AlertCircle className="size-5 text-teal shrink-0 mt-0.5" />
          <p className="leading-relaxed">{t("doctors.adminNote")}</p>
        </div>
      </section>

      {/* Search & Department Filter */}
      <section className="container-px mx-auto max-w-7xl pt-8">
        <div className="flex flex-col md:flex-row gap-4 md:items-center md:justify-between">
          <div className="relative max-w-sm w-full">
            <Search className="size-4 text-muted-foreground absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t("doctors.searchPlaceholder")}
              aria-label={t("doctors.searchPlaceholder")}
              className="w-full rounded-full border bg-card pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedDept("all")}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition cursor-pointer ${
                selectedDept === "all"
                  ? "bg-navy text-white border-navy"
                  : "bg-card text-navy border-border hover:bg-accent"
              }`}
            >
              {t("doctors.filterAll")} ({allDoctors.length})
            </button>
            {deptOptions.map((dept) => (
              <button
                type="button"
                key={dept.slug}
                onClick={() => setSelectedDept(dept.slug)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition cursor-pointer ${
                  selectedDept === dept.slug
                    ? "bg-navy text-white border-navy"
                    : "bg-card text-navy border-border hover:bg-accent"
                }`}
              >
                {t(`departments.${dept.slug}.name`, { defaultValue: dept.name })}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Doctors Grid */}
      <section className="container-px mx-auto max-w-7xl py-12">
        {filteredDoctors.length === 0 ? (
          <div className="rounded-3xl border bg-card p-12 text-center text-muted-foreground">
            {t("doctors.emptyState")}
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filteredDoctors.map((d, i) => {
              const gradient = AVATAR_GRADIENTS[i % AVATAR_GRADIENTS.length];
              const initials = getInitials(d.name);
              const deptName = t(`departments.${d.slug}.name`, { defaultValue: d.department });
              const roleName = t(`doctors.roles.${d.role}`, { defaultValue: d.role });
              return (
                <Reveal key={d.name} delay={(i % 4) * 50}>
                  <article className="group relative overflow-hidden rounded-2xl bg-card border card-lift h-full flex flex-col">
                    <div className="aspect-[4/5] relative bg-navy/5 overflow-hidden">
                      {d.photo ? (
                        <img
                          src={d.photo}
                          alt={d.name}
                          loading="lazy"
                          className="absolute inset-0 h-full w-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                        />
                      ) : (
                        <div
                          className={`absolute inset-0 bg-gradient-to-br ${gradient} grid place-items-center p-4 text-center`}
                        >
                          <span className="font-display text-6xl text-white/30 group-hover:scale-110 transition-transform duration-700">
                            {initials}
                          </span>
                          <span className="absolute top-3 right-3 rounded-full bg-white/85 px-2.5 py-0.5 text-[10px] font-semibold text-navy">
                            {t("doctors.photoPlaceholder")}
                          </span>
                        </div>
                      )}
                      <span className="absolute bottom-3 left-3 eyebrow bg-white/95">
                        {deptName}
                      </span>
                    </div>

                    <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                      <div>
                        {d.isFounder && (
                          <div className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-teal mb-1.5">
                            <Star className="size-3 fill-yellow text-yellow" />{" "}
                            {t("doctors.founderBadge")}
                          </div>
                        )}
                        <h2 className="font-display text-lg text-navy leading-tight">{d.name}</h2>
                        <p className="text-xs font-medium text-teal mt-1">{roleName}</p>

                        <dl className="mt-4 pt-3 border-t space-y-2 text-xs">
                          <div className="flex items-start gap-2">
                            <GraduationCap className="size-3.5 text-navy/60 shrink-0 mt-0.5" />
                            <div>
                              <dt className="text-[10px] uppercase tracking-wider text-muted-foreground">
                                {t("doctors.qualificationsLabel")}
                              </dt>
                              <dd
                                className={
                                  d.qualifications
                                    ? "font-medium text-navy"
                                    : "italic text-amber-800"
                                }
                              >
                                {d.qualifications ?? t("doctors.qualificationPlaceholder")}
                              </dd>
                            </div>
                          </div>

                          <div className="flex items-start gap-2">
                            <Award className="size-3.5 text-navy/60 shrink-0 mt-0.5" />
                            <div>
                              <dt className="text-[10px] uppercase tracking-wider text-muted-foreground">
                                {t("doctors.experienceLabel")}
                              </dt>
                              <dd
                                className={
                                  d.experience ? "font-medium text-navy" : "italic text-amber-800"
                                }
                              >
                                {d.experience ?? t("doctors.experiencePlaceholder")}
                              </dd>
                            </div>
                          </div>

                          <div className="flex items-start gap-2">
                            <Clock className="size-3.5 text-navy/60 shrink-0 mt-0.5" />
                            <div>
                              <dt className="text-[10px] uppercase tracking-wider text-muted-foreground">
                                {t("doctors.timingsLabel")}
                              </dt>
                              <dd
                                className={
                                  d.timings ? "font-medium text-navy" : "italic text-amber-800"
                                }
                              >
                                {d.timings ?? t("doctors.timingsPlaceholder")}
                              </dd>
                            </div>
                          </div>
                        </dl>
                      </div>

                      <div className="pt-3 border-t">
                        {d.slug === "ophthalmology" ? (
                          <a
                            href="https://mulundeyecare.com/contact"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-1.5 w-full rounded-xl bg-navy text-white px-4 py-2.5 text-xs font-semibold hover:bg-teal transition-colors"
                          >
                            {t("doctors.bookBtn")} <ArrowUpRight className="size-3.5" />
                          </a>
                        ) : (
                          <Link
                            to="/contact"
                            className="inline-flex items-center justify-center gap-1.5 w-full rounded-xl bg-navy text-white px-4 py-2.5 text-xs font-semibold hover:bg-teal transition-colors"
                          >
                            {t("doctors.bookBtn")} <ArrowUpRight className="size-3.5" />
                          </Link>
                        )}
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
