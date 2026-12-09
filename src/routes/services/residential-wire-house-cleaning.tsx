import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/site/PageHeader";
import {
  ResidentialWireHouseContent,
  RESIDENTIAL_WAREHOUSE_FAQS,
} from "@/components/site/services/ResidentialWireHouseContent";
import { useLanguage } from "@/hooks/useLanguage";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildPageHead,
  buildServiceSchema,
} from "@/lib/seo";

function ResidentialWireHouseCleaningPage() {
  const { t } = useLanguage();
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: "Residential & Warehouse Cleaning", path: "/services/residential-wire-house-cleaning" },
  ]);

  const serviceSchema = buildServiceSchema({
    name: "Residential Deep Cleaning & Warehouse Cleaning Services",
    serviceType: "Residential House Cleaning & Industrial Warehouse Power Washing",
    path: "/services/residential-wire-house-cleaning",
    description:
      "Residential house deep cleaning, move-in and move-out cleaning, carpet steam extraction, and industrial warehouse and barn pressure washing in Horn Lake, MS, Southaven, Olive Branch, Memphis, TN, and West Memphis, AR.",
  });

  const faqSchema = buildFaqSchema(RESIDENTIAL_WAREHOUSE_FAQS);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <PageHeader
        eyebrow={t("Residential & Warehouse Cleaning", "Limpieza Residencial y de Almacenes")}
        title={t("Residential Deep Cleaning & Warehouse Cleaning in Horn Lake, MS & Memphis", "Limpieza Profunda Residencial y de Almacenes en Horn Lake y Memphis")}
        subtitle={t(
          "Detailed home deep cleaning, move-in/move-out turnovers, carpet steam extraction, and heavy-duty warehouse and barn pressure washing across Horn Lake, DeSoto County, and Memphis.",
          "Limpieza profunda del hogar, mudanzas, vapor de alfombras y lavado a presión de almacenes en Horn Lake y Memphis.",
        )}
      />
      <ResidentialWireHouseContent />
    </>
  );
}

export const Route = createFileRoute("/services/residential-wire-house-cleaning")({
  head: () =>
    buildPageHead({
      title: "Residential & Warehouse Cleaning Horn Lake MS & Memphis",
      description:
        "Residential deep cleaning, move-in/out housekeeping, and warehouse & barn pressure washing in Horn Lake, MS & Memphis, TN. Free quotes: (662) 571-1048.",
      path: "/services/residential-wire-house-cleaning",
    }),
  component: ResidentialWireHouseCleaningPage,
});
