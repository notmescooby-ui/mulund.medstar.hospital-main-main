import { DEPARTMENTS, SITE, type Department } from "./site";

export type SeoPageOptions = {
  title: string;
  description: string;
  path: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  noindex?: boolean;
  jsonLd?: Record<string, unknown> | Array<Record<string, unknown>>;
};

export function absoluteUrl(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return normalized === "/" ? `${SITE.url}/` : `${SITE.url}${normalized.replace(/\/+$/, "")}`;
}

export function buildPageHead({
  title,
  description,
  path,
  ogTitle,
  ogDescription,
  ogImage = "/og-image.jpg",
  noindex = false,
  jsonLd,
}: SeoPageOptions) {
  const canonicalUrl = absoluteUrl(path);
  const imageUrl = ogImage.startsWith("http") ? ogImage : absoluteUrl(ogImage);
  const socialTitle = ogTitle ?? title;
  const socialDescription = ogDescription ?? description;

  const meta: Array<Record<string, string>> = [
    { title },
    { name: "description", content: description },
    {
      name: "robots",
      content: noindex
        ? "noindex, nofollow"
        : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
    },
    { property: "og:title", content: socialTitle },
    { property: "og:description", content: socialDescription },
    { property: "og:url", content: canonicalUrl },
    { property: "og:image", content: imageUrl },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    { property: "og:image:alt", content: `${SITE.name} — ${SITE.shortAddress}` },
    { name: "twitter:title", content: socialTitle },
    { name: "twitter:description", content: socialDescription },
    { name: "twitter:image", content: imageUrl },
  ];

  const links = noindex ? [] : [{ rel: "canonical", href: canonicalUrl }];

  const schemas = jsonLd ? (Array.isArray(jsonLd) ? jsonLd : [jsonLd]) : [];
  const scripts = schemas.map((schema) => ({
    type: "application/ld+json",
    children: JSON.stringify(schema),
  }));

  return { meta, links, scripts };
}

export function hospitalSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Hospital",
    "@id": `${SITE.url}/#hospital`,
    name: SITE.name,
    alternateName: SITE.short,
    slogan: SITE.tagline,
    url: `${SITE.url}/`,
    logo: absoluteUrl("/favicon-192x192.png"),
    image: absoluteUrl("/og-image.jpg"),
    telephone: SITE.phoneInternational,
    email: SITE.email,
    hasMap: SITE.mapsLink,
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE.streetAddress,
      addressLocality: SITE.addressLocality,
      addressRegion: SITE.addressRegion,
      postalCode: SITE.postalCode,
      addressCountry: SITE.addressCountry,
    },
    areaServed: [
      { "@type": "City", name: "Mumbai" },
      { "@type": "Place", name: "Mulund West, Mumbai" },
    ],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        opens: "00:00",
        closes: "23:59",
      },
    ],
    medicalSpecialty: DEPARTMENTS.map((d) => d.name),
    isAcceptingNewPatients: true,
    sameAs: [SITE.mapsLink],
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE.url}/#website`,
    url: `${SITE.url}/`,
    name: SITE.name,
    publisher: { "@id": `${SITE.url}/#hospital` },
    inLanguage: "en-IN",
  };
}

export function breadcrumbSchema(items: Array<{ name: string; path: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function webPageSchema(
  type:
    | "WebPage"
    | "AboutPage"
    | "ContactPage"
    | "CollectionPage"
    | "MedicalWebPage"
    | "ImageGallery",
  name: string,
  description: string,
  path: string,
) {
  return {
    "@context": "https://schema.org",
    "@type": type,
    name,
    description,
    url: absoluteUrl(path),
    isPartOf: { "@id": `${SITE.url}/#website` },
    about: { "@id": `${SITE.url}/#hospital` },
  };
}

export function departmentSchema(
  dept: Department,
  faqItems: ReadonlyArray<{ q: string; a: string }>,
) {
  const path = `/services/${dept.slug}`;
  return [
    {
      "@context": "https://schema.org",
      "@type": "MedicalWebPage",
      name: `${dept.name} — ${SITE.short}`,
      description: dept.description,
      url: absoluteUrl(path),
      isPartOf: { "@id": `${SITE.url}/#website` },
      about: {
        "@type": "MedicalClinic",
        name: `${dept.name} Department — ${SITE.name}`,
        parentOrganization: { "@id": `${SITE.url}/#hospital` },
        medicalSpecialty: dept.name,
        availableService: dept.services.map((s) => ({
          "@type": "MedicalProcedure",
          name: s,
        })),
      },
      ...(dept.doctors?.length
        ? {
            mainEntity: dept.doctors.map((doc) => ({
              "@type": "Physician",
              name: doc.name,
              jobTitle: doc.role ?? `${dept.name} Specialist`,
              medicalSpecialty: dept.name,
              worksFor: { "@id": `${SITE.url}/#hospital` },
            })),
          }
        : {}),
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqItems.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.a,
        },
      })),
    },
    breadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
      { name: dept.name, path },
    ]),
  ];
}

export function servicesIndexSchema() {
  return [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: `Services & Departments — ${SITE.short}`,
      description: `Explore ${DEPARTMENTS.length} specialist departments at ${SITE.name} in Mulund West, Mumbai.`,
      url: absoluteUrl("/services"),
      isPartOf: { "@id": `${SITE.url}/#website` },
      mainEntity: {
        "@type": "ItemList",
        itemListElement: DEPARTMENTS.map((dept, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: dept.name,
          url: absoluteUrl(`/services/${dept.slug}`),
        })),
      },
    },
    breadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
    ]),
  ];
}

export function doctorsDirectorySchema() {
  const seen = new Set<string>();
  const physicians: Array<Record<string, unknown>> = [];

  for (const dept of DEPARTMENTS) {
    for (const doc of dept.doctors ?? []) {
      if (seen.has(doc.name)) continue;
      seen.add(doc.name);
      physicians.push({
        "@type": "Physician",
        name: doc.name,
        jobTitle: doc.role ?? `${dept.name} Specialist`,
        medicalSpecialty: dept.name,
        worksFor: { "@id": `${SITE.url}/#hospital` },
      });
    }
  }

  return [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: `Our Doctors — ${SITE.short}`,
      description: `Meet the specialists at ${SITE.name} in Mulund West, Mumbai.`,
      url: absoluteUrl("/doctors"),
      isPartOf: { "@id": `${SITE.url}/#website` },
      mainEntity: {
        "@type": "ItemList",
        itemListElement: physicians.map((p, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          item: p,
        })),
      },
    },
    breadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Doctors", path: "/doctors" },
    ]),
  ];
}
