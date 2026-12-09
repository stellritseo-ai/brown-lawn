import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/site/PageHeader";
import {
  OfficeCommercialCleaningContent,
  OFFICE_CLEANING_FAQS,
} from "@/components/site/services/OfficeCommercialCleaningContent";
import { useLanguage } from "@/hooks/useLanguage";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildPageHead,
  buildServiceSchema,
} from "@/lib/seo";

function OfficeCommercialCleaningPage() {
  const { t } = useLanguage();
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: "Office & Commercial Cleaning", path: "/services/office-commercial-cleaning" },
  ]);

  const serviceSchema = buildServiceSchema({
    name: "Office Cleaning & Commercial Janitorial Services",
    serviceType: "Commercial Janitorial, Office & Medical Clinic Cleaning",
    path: "/services/office-commercial-cleaning",
    description:
      "Scheduled daily, weekly, and monthly commercial janitorial cleaning, corporate office sanitation, medical and dental office cleaning, VCT floor waxing, and carpet extraction across Horn Lake, MS, Southaven, Olive Branch, and Memphis, TN.",
  });

  const faqSchema = buildFaqSchema(OFFICE_CLEANING_FAQS);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <PageHeader
        eyebrow={t("Office & Commercial Cleaning", "Limpieza de Oficinas y Comercial")}
        title={t("Commercial Cleaning & Janitorial Services in Horn Lake, MS & Memphis, TN", "Limpieza Comercial y de Oficinas en Horn Lake, MS y Memphis, TN")}
        subtitle={t(
          "Scheduled office janitorial contracts, medical and doctor office cleaning, floor stripping and waxing, carpet extraction, and restroom sanitization across DeSoto County and Memphis.",
          "Mantenimiento janitorial programado, limpieza de oficinas médicas, encerado de pisos y desinfección en Horn Lake y Memphis.",
        )}
      />
      <OfficeCommercialCleaningContent />
    </>
  );
}

export const Route = createFileRoute("/services/office-commercial-cleaning")({
  head: () =>
    buildPageHead({
      title: "Commercial & Office Cleaning Horn Lake MS & Memphis TN",
      description:
        "Scheduled commercial janitorial, office cleaning, medical clinic sanitization & floor waxing in Horn Lake, MS, Southaven & Memphis, TN. (662) 571-1048.",
      path: "/services/office-commercial-cleaning",
    }),
  component: OfficeCommercialCleaningPage,
});
