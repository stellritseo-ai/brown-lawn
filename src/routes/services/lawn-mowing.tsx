import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/site/PageHeader";
import { LawnMowingContent, LAWN_MOWING_FAQS } from "@/components/site/services/LawnMowingContent";
import { useLanguage } from "@/hooks/useLanguage";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildPageHead,
  buildServiceSchema,
} from "@/lib/seo";

function LawnMowingPage() {
  const { t } = useLanguage();
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: "Lawn Mowing & Maintenance", path: "/services/lawn-mowing" },
  ]);

  const serviceSchema = buildServiceSchema({
    name: "Lawn Mowing & Commercial Grounds Maintenance",
    serviceType: "Lawn Mowing, Edging & Grounds Maintenance",
    path: "/services/lawn-mowing",
    description:
      "Weekly and bi-weekly residential lawn mowing, precision edging, string trimming, turf striping, and commercial lawn care maintenance in Horn Lake, MS, Southaven, Olive Branch, Memphis, Germantown, and Collierville.",
  });

  const faqSchema = buildFaqSchema(LAWN_MOWING_FAQS);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <PageHeader
        eyebrow={t("Lawn Mowing & Maintenance", "Cortado y Mantenimiento de Césped")}
        title={t("Lawn Mowing & Commercial Lawn Care in Horn Lake, MS & Memphis", "Cortado de Césped y Mantenimiento en Horn Lake, MS y Memphis")}
        subtitle={t(
          "Weekly and bi-weekly precision mowing, crisp hard-surface edging, string trimming, striping, and commercial groundskeeping across DeSoto County and Greater Memphis.",
          "Cortado semanal y quincenal, orillado limpio, podado y mantenimiento comercial en Horn Lake y 50 millas a la redonda.",
        )}
      />
      <LawnMowingContent />
    </>
  );
}

export const Route = createFileRoute("/services/lawn-mowing")({
  head: () =>
    buildPageHead({
      title: "Lawn Mowing & Maintenance Horn Lake MS | Brown Lawn Care",
      description:
        "Weekly & bi-weekly lawn mowing, crisp edging, trimming, striping & commercial grounds maintenance in Horn Lake, MS, Southaven & Memphis. Call (662) 571-1048.",
      path: "/services/lawn-mowing",
    }),
  component: LawnMowingPage,
});
