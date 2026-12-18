import { DEPARTMENTS, SITE } from "./site";

type SitemapEntry = {
  path: string;
  changefreq: "daily" | "weekly" | "monthly";
  priority: string;
};

const STATIC_ENTRIES: SitemapEntry[] = [
  { path: "/", changefreq: "weekly", priority: "1.0" },
  { path: "/facilities", changefreq: "monthly", priority: "0.9" },
  { path: "/services", changefreq: "weekly", priority: "0.9" },
  { path: "/doctors", changefreq: "weekly", priority: "0.9" },
  { path: "/icu", changefreq: "monthly", priority: "0.9" },
  { path: "/patient-info", changefreq: "monthly", priority: "0.8" },
  { path: "/contact", changefreq: "monthly", priority: "0.8" },
  { path: "/about", changefreq: "monthly", priority: "0.8" },
  { path: "/insurance", changefreq: "monthly", priority: "0.8" },
  { path: "/pmjay", changefreq: "monthly", priority: "0.8" },
  { path: "/gallery", changefreq: "monthly", priority: "0.6" },
];

export function buildRobotsTxt(baseUrl = SITE.url): string {
  const origin = baseUrl.replace(/\/+$/, "");
  return `User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap.xml\n`;
}

export function buildSitemapXml(baseUrl = SITE.url): string {
  const origin = baseUrl.replace(/\/+$/, "");
  const entries: SitemapEntry[] = [
    ...STATIC_ENTRIES,
    ...DEPARTMENTS.map((d) => ({
      path: `/services/${d.slug}`,
      changefreq: "monthly" as const,
      priority: "0.8",
    })),
  ];

  const urls = entries
    .map((entry) => {
      const loc = entry.path === "/" ? `${origin}/` : `${origin}${entry.path}`;
      return [
        "  <url>",
        `    <loc>${loc}</loc>`,
        `    <changefreq>${entry.changefreq}</changefreq>`,
        `    <priority>${entry.priority}</priority>`,
        "  </url>",
      ].join("\n");
    })
    .join("\n");

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    urls,
    "</urlset>",
    "",
  ].join("\n");
}
