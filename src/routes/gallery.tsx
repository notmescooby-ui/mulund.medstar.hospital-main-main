import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Reveal } from "@/components/Reveal";
import { GALLERY_ITEMS, type GalleryCategory } from "@/lib/site";
import { breadcrumbSchema, buildPageHead, webPageSchema } from "@/lib/seo";

export const Route = createFileRoute("/gallery")({
  head: () =>
    buildPageHead({
      title: "Gallery — Medstar Multispeciality Hospital and ICU",
      description:
        "Explore Medstar Hospital's gallery showcasing our ICU, operation theatres, patient rooms, OPD, reception, and hospital facilities in Mulund West.",
      path: "/gallery",
      ogTitle: "Hospital Gallery — Medstar Multispeciality Hospital and ICU",
      ogDescription:
        "Tour our 10-bed ICU, modular operation theatres, deluxe rooms, OPD and reception in Mulund West, Mumbai.",
      jsonLd: [
        webPageSchema(
          "ImageGallery",
          "Gallery — Medstar Multispeciality Hospital and ICU",
          "Photos of Medstar Hospital's ICU, modular OT, patient rooms and clinical spaces in Mulund West.",
          "/gallery",
        ),
        breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Gallery", path: "/gallery" },
        ]),
      ],
    }),
  component: GalleryPage,
});

const CATEGORY_ORDER: GalleryCategory[] = [
  "all",
  "infrastructure",
  "icu",
  "ot",
  "rooms",
  "opd",
  "reception",
  "facilities",
];

function GalleryPage() {
  const { t } = useTranslation();
  const [category, setCategory] = useState<GalleryCategory>("all");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const filtered = useMemo(
    () =>
      category === "all"
        ? GALLERY_ITEMS
        : GALLERY_ITEMS.filter((item) => item.category === category),
    [category],
  );

  useEffect(() => {
    setActiveIndex(null);
  }, [category]);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowRight") {
        setActiveIndex((prev) => (prev === null ? null : (prev + 1) % filtered.length));
      }
      if (e.key === "ArrowLeft") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + filtered.length) % filtered.length,
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, filtered.length]);

  const activeItem = activeIndex !== null ? filtered[activeIndex] : null;

  return (
    <div className="overflow-x-hidden">
      <section className="bg-hero">
        <div className="container-px mx-auto max-w-7xl py-16 lg:py-24 text-center space-y-5">
          <Reveal immediate>
            <span className="eyebrow">{t("gallery.eyebrow")}</span>
            <h1 className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-display text-navy tracking-tight leading-tight">
              {t("gallery.title")}
            </h1>
            <p className="mt-4 max-w-2xl mx-auto text-muted-foreground text-base leading-relaxed">
              {t("gallery.subtitle")}
            </p>
          </Reveal>
        </div>
      </section>

      {/* Category Filter */}
      <section className="container-px mx-auto max-w-7xl pt-10">
        <div className="flex flex-wrap justify-center gap-2">
          {CATEGORY_ORDER.map((cat) => {
            const count =
              cat === "all"
                ? GALLERY_ITEMS.length
                : GALLERY_ITEMS.filter((i) => i.category === cat).length;
            const active = category === cat;
            return (
              <button
                type="button"
                key={cat}
                onClick={() => setCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold border transition cursor-pointer ${
                  active
                    ? "bg-navy text-white border-navy shadow-soft"
                    : "bg-card text-navy border-border hover:bg-accent"
                }`}
              >
                {t(`gallery.categories.${cat}`)} ({count})
              </button>
            );
          })}
        </div>
      </section>

      {/* Responsive Image Grid */}
      <section className="container-px mx-auto max-w-7xl py-12 lg:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filtered.map((item, idx) => {
            const caption = t(`gallery.items.${item.id}.caption`);
            const alt = t(`gallery.items.${item.id}.alt`);
            const catLabel = t(`gallery.categories.${item.category}`);
            return (
              <Reveal key={item.id} delay={(idx % 4) * 40}>
                <button
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className="group w-full text-left overflow-hidden rounded-2xl border shadow-card bg-card hover:shadow-elegant hover:-translate-y-1 transition-all duration-300 cursor-pointer flex flex-col h-full"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-muted">
                    <img
                      src={item.src}
                      alt={alt}
                      loading={idx < 4 ? "eager" : "lazy"}
                      className="size-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-3 right-3 grid place-items-center size-8 rounded-full bg-navy/75 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                      <ZoomIn className="size-4" />
                    </span>
                  </div>
                  <div className="p-4 flex-1 flex flex-col justify-between gap-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-teal">
                      {catLabel}
                    </span>
                    <span className="font-display text-sm sm:text-base font-semibold text-navy leading-snug">
                      {caption}
                    </span>
                  </div>
                </button>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Lightbox Modal */}
      {activeItem && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t(`gallery.items.${activeItem.id}.caption`)}
          className="fixed inset-0 z-50 bg-navy/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="relative max-w-5xl w-full bg-white rounded-3xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label={t("gallery.closeLightbox")}
              onClick={() => setActiveIndex(null)}
              className="absolute top-3 right-3 z-10 grid place-items-center size-10 rounded-full bg-navy/85 text-white hover:bg-navy cursor-pointer"
            >
              <X className="size-5" />
            </button>

            <div className="relative bg-black/95 flex items-center justify-center max-h-[75vh]">
              <img
                src={activeItem.src}
                alt={t(`gallery.items.${activeItem.id}.alt`)}
                className="max-h-[75vh] w-auto max-w-full object-contain"
              />
              {filtered.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label={t("gallery.prevPhoto")}
                    onClick={() =>
                      setActiveIndex((activeIndex - 1 + filtered.length) % filtered.length)
                    }
                    className="absolute left-3 top-1/2 -translate-y-1/2 grid place-items-center size-10 rounded-full bg-white/90 text-navy hover:bg-white shadow cursor-pointer"
                  >
                    <ChevronLeft className="size-5" />
                  </button>
                  <button
                    type="button"
                    aria-label={t("gallery.nextPhoto")}
                    onClick={() => setActiveIndex((activeIndex + 1) % filtered.length)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 grid place-items-center size-10 rounded-full bg-white/90 text-navy hover:bg-white shadow cursor-pointer"
                  >
                    <ChevronRight className="size-5" />
                  </button>
                </>
              )}
            </div>

            <div className="p-4 sm:p-5 flex flex-wrap items-center justify-between gap-2 bg-white border-t">
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-teal">
                  {t(`gallery.categories.${activeItem.category}`)}
                </div>
                <div className="font-display text-lg text-navy font-semibold">
                  {t(`gallery.items.${activeItem.id}.caption`)}
                </div>
              </div>
              <div className="text-xs font-medium text-muted-foreground">
                {activeIndex + 1} / {filtered.length}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
