import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/site/PageHeader";
import { Services } from "@/components/site/Services";
import { Process } from "@/components/site/Process";
import { EmergencyCTA } from "@/components/site/EmergencyCTA";
import { ServiceAreasLinksCard } from "@/components/site/ServiceAreasLinksCard";
import { useLanguage } from "@/hooks/useLanguage";
import {
  BUSINESS_NAME,
  BUSINESS_PHONE_E164,
  ORG_ID,
  REAL_POSTAL_ADDRESS,
  SITE_URL,
  VERIFIED_SERVICE_AREAS,
  buildBreadcrumbSchema,
  buildPageHead,
} from "@/lib/seo";

export const Route = createFileRoute("/services/")({
  head: () =>
    buildPageHead({
      title: "Lawn Care, Landscaping & Cleaning Services | Horn Lake MS",
      description:
        "Explore weekly lawn mowing, commercial groundskeeping, landscaping, mulch, tree removal, gravel driveways & commercial cleaning in Horn Lake, MS and Memphis.",
      path: "/services",
    }),
  component: ServicesIndex,
});

function ServicesIndex() {
  const { t } = useLanguage();
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
  ]);

  const serviceHubSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "Lawn Care, Landscaping, Tree Removal & Cleaning Services",
    provider: {
      "@type": "HomeAndConstructionBusiness",
      "@id": ORG_ID,
      name: BUSINESS_NAME,
      telephone: BUSINESS_PHONE_E164,
      address: REAL_POSTAL_ADDRESS,
    },
    areaServed: VERIFIED_SERVICE_AREAS.map((a) => ({ "@type": "City", name: a.name })),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Full Property Maintenance & Cleaning Catalog",
      itemListElement: [
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Lawn Mowing & Maintenance", url: `${SITE_URL}/services/lawn-mowing` } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Landscaping & Design", url: `${SITE_URL}/services/landscaping` } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Tree & Brush Removal", url: `${SITE_URL}/services/tree-brush-removal` } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Gravel & Dirt Work", url: `${SITE_URL}/services/gravel-dirt-work` } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Office & Commercial Cleaning", url: `${SITE_URL}/services/office-commercial-cleaning` } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Residential & Warehouse Cleaning", url: `${SITE_URL}/services/residential-wire-house-cleaning` } },
      ],
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceHubSchema) }}
      />
      <PageHeader
        eyebrow={t("Services", "Servicios")}
        title={t("Lawn Care, Landscaping & Cleaning Services in Horn Lake, MS", "Servicios de Césped, Paisajismo y Limpieza en Horn Lake, MS")}
        subtitle={t("Licensed, insured, and bonded residential and commercial property care across Horn Lake, DeSoto County, and Greater Memphis.", "Cuidado de propiedad licenciado y asegurado en Horn Lake y 50 millas a la redonda.")}
      />
      <Services />
      <ServiceAreasLinksCard
        heading={t("Communities We Serve Across MS, TN & AR", "Comunidades Que Servimos en MS, TN y AR")}
        description={t("Headquartered in Horn Lake, MS, our lawn care and cleaning crews operate weekly routes throughout DeSoto County, Shelby County, and West Memphis.", "Con sede en Horn Lake, MS, nuestros equipos operan rutas semanales en el condado de DeSoto, Shelby y West Memphis.")}
      />
      <Process />
      <EmergencyCTA />
    </>
  );
}
