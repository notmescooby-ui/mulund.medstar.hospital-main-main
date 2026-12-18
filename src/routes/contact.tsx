import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Clock, Mail, MapPin, MessageCircle, Phone, Send, Siren } from "lucide-react";
import { SITE } from "@/lib/site";
import { breadcrumbSchema, buildPageHead, webPageSchema } from "@/lib/seo";
import { Reveal } from "@/components/Reveal";

export const Route = createFileRoute("/contact")({
  head: () =>
    buildPageHead({
      title: "Contact & Book Appointment — Medstar Hospital, Mulund West",
      description:
        "Contact Medstar Multispeciality Hospital and ICU in Mulund West, Mumbai. Book appointments, request callbacks or reach our 24×7 emergency line.",
      path: "/contact",
      ogTitle: "Contact Medstar Hospital",
      ogDescription: "Reach Medstar Hospital — call, WhatsApp or visit us in Mulund West, Mumbai.",
      jsonLd: [
        webPageSchema(
          "ContactPage",
          "Contact & Book Appointment — Medstar Hospital",
          "Reach Medstar Multispeciality Hospital and ICU in Mulund West, Mumbai.",
          "/contact",
        ),
        breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ]),
      ],
    }),
  component: ContactPage,
});

function ContactPage() {
  const { t } = useTranslation();
  const [sent, setSent] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "");
    const phone = String(data.get("phone") ?? "");
    const dept = String(data.get("department") ?? "");
    const msg = String(data.get("message") ?? "");
    const text = `Hi Medstar, I'd like to book an appointment.%0A%0AName: ${encodeURIComponent(name)}%0APhone: ${encodeURIComponent(phone)}%0ADepartment: ${encodeURIComponent(dept)}%0AMessage: ${encodeURIComponent(msg)}`;
    window.open(`${SITE.whatsapp}?text=${text}`, "_blank", "noopener,noreferrer");
    setSent(true);
  };

  return (
    <div className="overflow-x-hidden">
      <section className="bg-hero">
        <div className="container-px mx-auto max-w-7xl py-16 lg:py-24 text-center space-y-5">
          <Reveal immediate>
            <span className="eyebrow">{t("contact.getInTouch")}</span>
            <h1 className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-display text-navy tracking-tight leading-tight">
              {t("contact.wereHere")}{" "}
              <span className="italic font-normal text-teal">{t("contact.wheneverNeeded")}</span>
            </h1>
            <p className="mt-4 max-w-2xl mx-auto text-muted-foreground">{t("contact.subtitle")}</p>
          </Reveal>
        </div>
      </section>

      <section className="container-px mx-auto max-w-7xl py-16">
        <div className="grid lg:grid-cols-12 gap-8">
          <Reveal className="lg:col-span-7">
            <div className="rounded-3xl border bg-card p-7 sm:p-10 shadow-elegant">
              <h2 className="font-display text-2xl sm:text-3xl text-navy font-semibold">
                {t("contact.bookAppointment")}
              </h2>
              <p className="text-sm text-muted-foreground mt-1">{t("contact.formSubtitle")}</p>
              <form onSubmit={onSubmit} className="mt-6 grid sm:grid-cols-2 gap-4">
                <Field
                  label={t("contact.fields.fullName")}
                  name="name"
                  required
                  placeholder={t("contact.placeholders.fullName")}
                />
                <Field
                  label={t("contact.fields.phone")}
                  name="phone"
                  required
                  placeholder={t("contact.placeholders.phone")}
                  type="tel"
                />
                <Field
                  label={t("contact.fields.email")}
                  name="email"
                  type="email"
                  placeholder={t("contact.placeholders.email")}
                />
                <Field
                  label={t("contact.fields.department")}
                  name="department"
                  placeholder={t("contact.placeholders.department")}
                />
                <div className="sm:col-span-2 space-y-1.5">
                  <label
                    htmlFor="contact-message"
                    className="text-xs font-semibold uppercase tracking-wider text-muted-foreground"
                  >
                    {t("contact.fields.message")}
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    placeholder={t("contact.placeholders.message")}
                    className="w-full rounded-xl border bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring resize-none"
                  />
                </div>
                <div className="sm:col-span-2 flex items-center justify-between gap-4 flex-wrap">
                  <p className="text-xs text-muted-foreground">{t("contact.consentText")}</p>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 bg-navy text-white px-6 py-3.5 rounded-full text-sm font-semibold shadow-soft hover:bg-teal transition cursor-pointer"
                  >
                    <Send className="size-4" /> {t("contact.sendRequest")}
                  </button>
                </div>
                {sent && (
                  <p className="sm:col-span-2 text-sm text-teal font-semibold mt-2">
                    {t("contact.openingWhatsApp")}
                  </p>
                )}
              </form>
            </div>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-5 space-y-4">
            <a
              href={SITE.phoneLink}
              className="block rounded-3xl bg-red text-white p-6 shadow-elegant hover:scale-[1.01] transition-transform duration-300"
            >
              <div className="flex items-center gap-3">
                <div className="grid place-items-center size-12 rounded-2xl bg-white/20">
                  <Siren className="size-6 text-white" />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-wider opacity-90">
                    {t("contact.emergency247")}
                  </div>
                  <div className="text-xl font-bold">{SITE.phone}</div>
                </div>
              </div>
            </a>
            <InfoCard
              icon={Phone}
              title={t("contact.callUs")}
              body={SITE.phone}
              href={SITE.phoneLink}
            />
            <InfoCard
              icon={MessageCircle}
              title={t("contact.whatsapp")}
              body={t("contact.chatWithTeam")}
              href={SITE.whatsapp}
              external
            />
            <InfoCard
              icon={Mail}
              title={t("contact.email")}
              body={SITE.email}
              href={`mailto:${SITE.email}`}
            />
            <InfoCard
              icon={MapPin}
              title={t("contact.visitUs")}
              body={t("common.addressFull")}
              href={SITE.mapsLink}
              external
            />
            <div className="rounded-2xl border bg-card p-5 shadow-card flex gap-4">
              <div className="grid place-items-center size-12 rounded-xl bg-navy/5 text-navy shrink-0">
                <Clock className="size-5" />
              </div>
              <div>
                <div className="text-xs uppercase tracking-wider text-muted-foreground">
                  {t("contact.hoursTitle")}
                </div>
                <div className="text-sm font-semibold mt-1">{t("common.opdHours")}</div>
                <div className="text-xs text-muted-foreground mt-0.5">
                  {t("common.emergencyHours")}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="container-px mx-auto max-w-7xl pb-20">
        <Reveal>
          <div className="rounded-3xl overflow-hidden border shadow-elegant aspect-[16/9] sm:aspect-[21/9] bg-muted">
            <iframe
              title={t("contact.mapTitle")}
              src={SITE.mapsEmbed}
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </Reveal>
      </section>
    </div>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
}) {
  const id = `contact-${name}`;
  return (
    <div className="space-y-1.5">
      <label
        htmlFor={id}
        className="text-xs font-semibold uppercase tracking-wider text-muted-foreground"
      >
        {label}
        {required && " *"}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="w-full rounded-xl border bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
      />
    </div>
  );
}

function InfoCard({
  icon: Icon,
  title,
  body,
  href,
  external,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  body: string;
  href: string;
  external?: boolean;
}) {
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className="block rounded-2xl border bg-card p-5 shadow-card hover:shadow-elegant hover:-translate-y-0.5 transition-all"
    >
      <div className="flex gap-4">
        <div className="grid place-items-center size-12 rounded-xl bg-navy/5 text-navy shrink-0">
          <Icon className="size-5" />
        </div>
        <div>
          <div className="text-xs uppercase tracking-wider text-muted-foreground">{title}</div>
          <div className="text-sm font-semibold mt-0.5 leading-snug">{body}</div>
        </div>
      </div>
    </a>
  );
}
