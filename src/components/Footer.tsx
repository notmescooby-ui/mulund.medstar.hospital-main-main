import { Link } from "@tanstack/react-router";
import { Stethoscope, Phone, Mail, MapPin, Siren } from "lucide-react";
import { useTranslation } from "react-i18next";
import { SITE, DEPARTMENTS } from "@/lib/site";

export function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="mt-24 bg-soft border-t">
      <div className="container-px mx-auto max-w-7xl py-16 grid gap-10 md:grid-cols-12">
        <div className="md:col-span-4 space-y-4">
          <div className="flex items-center gap-2.5">
            <span className="grid place-items-center size-10 rounded-xl bg-primary-gradient text-primary-foreground shadow-glow">
              <Stethoscope className="size-5" />
            </span>
            <div className="leading-tight">
              <div className="font-display font-bold">{t("common.hospitalShort")}</div>
              <div className="text-xs text-muted-foreground">{t("common.tagline")}</div>
            </div>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">{t("footer.summary")}</p>
          <a
            href={SITE.phoneLink}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-destructive text-destructive-foreground text-sm font-semibold shadow-soft hover:shadow-elegant transition"
          >
            <Siren className="size-4" /> {t("footer.emergencyBtn")}: {SITE.phone}
          </a>
        </div>

        <div className="md:col-span-3">
          <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider text-foreground/80">
            {t("footer.quickLinks")}
          </h4>
          <ul className="grid grid-cols-2 md:grid-cols-1 gap-y-2 gap-x-4 text-sm text-muted-foreground">
            <li>
              <Link to="/" className="hover:text-primary transition">
                {t("nav.home")}
              </Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-primary transition">
                {t("nav.about")}
              </Link>
            </li>
            <li>
              <Link to="/facilities" className="hover:text-primary transition">
                {t("nav.facilities")}
              </Link>
            </li>
            <li>
              <Link to="/services" className="hover:text-primary transition">
                {t("nav.services")}
              </Link>
            </li>
            <li>
              <Link to="/doctors" className="hover:text-primary transition">
                {t("nav.doctors")}
              </Link>
            </li>
            <li>
              <Link to="/icu" className="hover:text-primary transition">
                {t("nav.icu")}
              </Link>
            </li>
            <li>
              <Link to="/patient-info" className="hover:text-primary transition">
                {t("nav.patientInfo")}
              </Link>
            </li>
            <li>
              <Link to="/insurance" className="hover:text-primary transition">
                {t("nav.insurance")}
              </Link>
            </li>
            <li>
              <Link to="/pmjay" className="hover:text-primary transition">
                {t("nav.pmjay")}
              </Link>
            </li>
            <li>
              <Link to="/gallery" className="hover:text-primary transition">
                {t("nav.gallery")}
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-primary transition">
                {t("nav.contact")}
              </Link>
            </li>
          </ul>
        </div>

        <div className="md:col-span-2">
          <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider text-foreground/80">
            {t("footer.departments")}
          </h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            {DEPARTMENTS.slice(0, 7).map((d) => (
              <li key={d.slug}>
                <Link
                  to="/services/$slug"
                  params={{ slug: d.slug }}
                  className="hover:text-primary transition"
                >
                  {t(`departments.${d.slug}.name`, { defaultValue: d.name })}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-3 space-y-3 text-sm">
          <h4 className="font-semibold mb-1 text-sm uppercase tracking-wider text-foreground/80">
            {t("footer.reachUs")}
          </h4>
          <p className="flex gap-2 text-muted-foreground">
            <MapPin className="size-4 mt-0.5 text-primary shrink-0" />
            <span>{t("common.addressFull")}</span>
          </p>
          <p className="flex gap-2 text-muted-foreground">
            <Phone className="size-4 mt-0.5 text-primary shrink-0" />
            <a href={SITE.phoneLink} className="hover:text-primary transition">
              {SITE.phone}
            </a>
          </p>
          <p className="flex gap-2 text-muted-foreground">
            <Mail className="size-4 mt-0.5 text-primary shrink-0" />
            <a href={`mailto:${SITE.email}`} className="hover:text-primary transition break-all">
              {SITE.email}
            </a>
          </p>
          <div className="pt-2 text-xs text-muted-foreground space-y-1">
            <div>{t("common.opdHours")}</div>
            <div>{t("common.emergencyHours")}</div>
          </div>
        </div>
      </div>

      <div className="border-t">
        <div className="container-px mx-auto max-w-7xl py-5 text-xs text-muted-foreground flex flex-wrap items-center justify-between gap-2">
          <span>
            © {new Date().getFullYear()} {t("common.hospitalName")}. {t("footer.rights")}
          </span>
          <span>{t("footer.credit")}</span>
        </div>
      </div>
    </footer>
  );
}
