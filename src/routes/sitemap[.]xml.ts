import { createFileRoute } from "@tanstack/react-router";
import { SITE_URL } from "@/lib/seo";

interface SitemapEntry {
  path: string;
  changefreq: "weekly" | "monthly";
  priority: string;
  lastmod?: string;
}

const LAST_MOD = "2026-12-10";

const SITEMAP_ENTRIES: SitemapEntry[] = [
  { path: "/", changefreq: "weekly", priority: "1.0" },
  { path: "/about", changefreq: "monthly", priority: "0.8" },
  { path: "/services", changefreq: "weekly", priority: "0.9" },
  { path: "/services/lawn-mowing", changefreq: "weekly", priority: "0.9" },
  { path: "/services/landscaping", changefreq: "weekly", priority: "0.9" },
  { path: "/services/tree-brush-removal", changefreq: "weekly", priority: "0.9" },
  { path: "/services/gravel-dirt-work", changefreq: "monthly", priority: "0.8" },
  { path: "/services/office-commercial-cleaning", changefreq: "weekly", priority: "0.9" },
  { path: "/services/residential-wire-house-cleaning", changefreq: "weekly", priority: "0.9" },
  { path: "/service-areas", changefreq: "weekly", priority: "0.9" },
  { path: "/service-areas/horn-lake-ms", changefreq: "weekly", priority: "0.9" },
  { path: "/service-areas/southaven-ms", changefreq: "weekly", priority: "0.9" },
  { path: "/service-areas/olive-branch-ms", changefreq: "weekly", priority: "0.9" },
  { path: "/service-areas/hernando-ms", changefreq: "weekly", priority: "0.8" },
  { path: "/service-areas/walls-ms", changefreq: "monthly", priority: "0.8" },
  { path: "/service-areas/nesbit-ms", changefreq: "monthly", priority: "0.8" },
  { path: "/service-areas/memphis-tn", changefreq: "weekly", priority: "0.9" },
  { path: "/service-areas/collierville-tn", changefreq: "weekly", priority: "0.9" },
  { path: "/service-areas/germantown-tn", changefreq: "weekly", priority: "0.9" },
  { path: "/service-areas/cordova-tn", changefreq: "monthly", priority: "0.8" },
  { path: "/service-areas/west-memphis-ar", changefreq: "monthly", priority: "0.8" },
  { path: "/free-quote", changefreq: "weekly", priority: "0.9" },
  { path: "/projects", changefreq: "monthly", priority: "0.8" },
  { path: "/reviews", changefreq: "monthly", priority: "0.8" },
  { path: "/contact", changefreq: "monthly", priority: "0.8" },
];

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const urls = SITEMAP_ENTRIES.map(
          (e) =>
            `  <url>\n    <loc>${SITE_URL}${e.path === "/" ? "/" : e.path}</loc>\n    <lastmod>${e.lastmod || LAST_MOD}</lastmod>\n    <changefreq>${e.changefreq}</changefreq>\n    <priority>${e.priority}</priority>\n  </url>`,
        );

        const xml = [
          `<?xml version="1.0" encoding="UTF-8"?>`,
          `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
          ...urls,
          `</urlset>`,
        ].join("\n");

        return new Response(xml, {
          headers: {
            "Content-Type": "application/xml; charset=utf-8",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
