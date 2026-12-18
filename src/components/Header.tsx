import { Link, useLocation } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X, Phone, ArrowUpRight, Globe } from "lucide-react";
import { useTranslation } from "react-i18next";
import { SITE } from "@/lib/site";
import { LANG_STORAGE_KEY, type SupportedLanguage } from "@/lib/i18n";
import medstarLogo from "@/assets/medstar-seal.png";

const NAV_ITEMS = [
  { to: "/", key: "nav.home" },
  { to: "/about", key: "nav.about" },
  { to: "/facilities", key: "nav.facilities" },
  { to: "/services", key: "nav.services" },
  { to: "/doctors", key: "nav.doctors" },
  { to: "/icu", key: "nav.icu" },
  { to: "/patient-info", key: "nav.patientInfo" },
  { to: "/insurance", key: "nav.insurance" },
  { to: "/pmjay", key: "nav.pmjay" },
  { to: "/gallery", key: "nav.gallery" },
  { to: "/contact", key: "nav.contact" },
] as const;

const LANGUAGES: Array<{ code: SupportedLanguage; short: string; native: string }> = [
  { code: "en", short: "EN", native: "English" },
  { code: "hi", short: "हिं", native: "हिन्दी" },
  { code: "mr", short: "म", native: "मराठी" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const loc = useLocation();
  const { t, i18n } = useTranslation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [loc.pathname]);

  const currentLang = (i18n.language?.slice(0, 2) || "en") as SupportedLanguage;

  const setLanguage = (code: SupportedLanguage) => {
    void i18n.changeLanguage(code);
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, code);
      document.documentElement.lang = code;
    } catch {
      // Ignore storage failures in restricted contexts
    }
  };

  return (
    <header
      className={`fixed inset-x-0 z-50 transition-all duration-500 ${scrolled ? "top-3" : "top-5"}`}
    >
      <div className="container-px mx-auto max-w-[96rem]">
        <div className="glass-nav rounded-full pl-3 pr-2 py-2 flex items-center justify-between gap-2">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 pl-1.5 pr-2 shrink-0 group">
            <span className="relative grid place-items-center size-9 rounded-full bg-white overflow-hidden shadow-soft border transition-transform duration-300 group-hover:scale-105 shrink-0">
              <img
                src={medstarLogo}
                alt="Medstar Hospital logo"
                width={36}
                height={36}
                className="h-full w-full object-cover"
              />
              <span className="absolute inset-0 rounded-full ring-1 ring-teal/40 animate-pulse-ring" />
            </span>
            <span className="flex flex-col leading-tight">
              <span className="font-display text-[14px] sm:text-[15px] font-semibold text-navy tracking-tight whitespace-nowrap">
                {t("common.hospitalShort")}
              </span>
              <span className="text-[9px] font-medium text-muted-foreground uppercase tracking-[0.18em] -mt-0.5 whitespace-nowrap">
                {t("common.hospitalShortSub")}
              </span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Main navigation" className="hidden xl:flex items-center gap-0.5">
            {NAV_ITEMS.map((n) => {
              const active = n.to === "/" ? loc.pathname === "/" : loc.pathname.startsWith(n.to);
              return (
                <Link
                  key={n.to}
                  to={n.to}
                  className={`relative px-2.5 py-1.5 text-[12.5px] font-medium rounded-full transition-colors whitespace-nowrap ${
                    active ? "text-navy font-semibold" : "text-foreground/65 hover:text-navy"
                  }`}
                >
                  {active && <span className="absolute inset-0 rounded-full bg-navy/5" />}
                  <span className="relative">{t(n.key)}</span>
                </Link>
              );
            })}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-1.5 shrink-0">
            {/* Language Switcher */}
            <div
              role="group"
              aria-label={t("lang.label")}
              className="inline-flex items-center rounded-full border border-navy/12 bg-white/90 p-0.5 shadow-soft"
            >
              <Globe className="size-3.5 text-teal ml-1.5 mr-1 hidden sm:block" aria-hidden />
              {LANGUAGES.map((l) => {
                const isSelected = currentLang === l.code;
                return (
                  <button
                    key={l.code}
                    type="button"
                    onClick={() => setLanguage(l.code)}
                    aria-pressed={isSelected}
                    aria-label={l.native}
                    title={l.native}
                    className={`px-2 py-1 text-[11px] font-semibold rounded-full transition-colors cursor-pointer ${
                      isSelected
                        ? "bg-navy text-white"
                        : "text-navy/70 hover:text-navy hover:bg-navy/5"
                    }`}
                  >
                    {l.short}
                  </button>
                );
              })}
            </div>

            <a
              href={SITE.phoneLink}
              className="hidden 2xl:inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[12.5px] font-semibold text-navy hover:text-teal transition whitespace-nowrap"
            >
              <Phone className="size-3.5" /> {SITE.phone}
            </a>

            <Link
              to="/contact"
              className="hidden sm:inline-flex items-center gap-1.5 bg-navy text-white pl-3.5 pr-2.5 py-2 rounded-full text-[12.5px] font-semibold hover:bg-teal transition-colors group whitespace-nowrap"
            >
              {t("common.bookAppointment")}
              <span className="grid place-items-center size-5 rounded-full bg-white/15 group-hover:bg-white/25 transition">
                <ArrowUpRight className="size-3" />
              </span>
            </Link>

            <button
              type="button"
              aria-label="Toggle menu"
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className="xl:hidden grid place-items-center size-9 rounded-full bg-navy text-white cursor-pointer"
            >
              {open ? <X className="size-4" /> : <Menu className="size-4" />}
            </button>
          </div>
        </div>

        {/* Mobile / Tablet Drawer */}
        {open && (
          <div className="xl:hidden mt-2 glass-nav rounded-3xl p-4 animate-fade-in max-h-[80vh] overflow-y-auto">
            <div className="flex flex-col">
              {NAV_ITEMS.map((n) => {
                const active = n.to === "/" ? loc.pathname === "/" : loc.pathname.startsWith(n.to);
                return (
                  <Link
                    key={n.to}
                    to={n.to}
                    className={`px-2 py-2.5 text-sm font-medium border-b border-border/60 last:border-0 ${
                      active ? "text-teal font-semibold" : "text-navy"
                    }`}
                  >
                    {t(n.key)}
                  </Link>
                );
              })}
              <div className="flex items-center justify-between gap-2 pt-3 mt-1 border-t border-border/60">
                <span className="text-xs font-semibold text-muted-foreground">
                  {t("lang.label")}
                </span>
                <div className="flex gap-1.5">
                  {LANGUAGES.map((l) => (
                    <button
                      key={l.code}
                      type="button"
                      onClick={() => setLanguage(l.code)}
                      className={`px-3 py-1 rounded-full text-xs font-semibold border cursor-pointer ${
                        currentLang === l.code
                          ? "bg-navy text-white border-navy"
                          : "bg-white text-navy border-border"
                      }`}
                    >
                      {l.native}
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex gap-2 mt-3">
                <a href={SITE.phoneLink} className="flex-1 btn-ghost justify-center">
                  <Phone className="size-4" /> {t("common.callUs")}
                </a>
                <Link to="/contact" className="flex-1 btn-primary justify-center">
                  {t("common.bookAppointment")}
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
