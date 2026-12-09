import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/site/PageHeader";
import { LandscapingContent, LANDSCAPING_FAQS } from "@/components/site/services/LandscapingContent";
import { useLanguage } from "@/hooks/useLanguage";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildPageHead,
  buildServiceSchema,
} from "@/lib/seo";

function LandscapingPage() {
  const { t } = useLanguage();
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: "Landscaping & Design", path: "/services/landscaping" },
  ]);

  const serviceSchema = buildServiceSchema({
    name: "Landscaping, Mulch Installation & Bed Edging",
    serviceType: "Landscape Design, Mulching & Shrub Trimming",
    path: "/services/landscaping",
    description:
      "Custom landscape design, dark hardwood mulch installation, flower bed edging, commercial weed barrier fabric, shrub pruning, and seasonal property cleanups in Horn Lake, MS, Collierville, Germantown, Southaven, and Olive Branch.",
  });

  const faqSchema = buildFaqSchema(LANDSCAPING_FAQS);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <PageHeader
        eyebrow={t("Landscaping & Design", "Paisajismo y Diseño")}
        title={t("Landscaping, Mulch Installation & Bed Edging in Horn Lake, MS", "Paisajismo, Mantillo y Orillado de Jardines en Horn Lake, MS")}
        subtitle={t(
          "Custom landscape design, double-shredded hardwood mulch, spade trench bed edging, shrub trimming, weed barriers, and hardscapes across Horn Lake, Collierville, Germantown & DeSoto County.",
          "Diseño de paisajismo, mantillo oscuro, poda de arbustos, orillado y control de maleza en Horn Lake y 50 millas.",
        )}
      />
      <LandscapingContent />
    </>
  );
}

export const Route = createFileRoute("/services/landscaping")({
  head: () =>
    buildPageHead({
      title: "Landscaping, Mulch & Edging Horn Lake MS | Brown Lawn Care",
      description:
        "Custom landscape design, hardwood mulch, flower bed edging & shrub trimming in Horn Lake, MS, Collierville & Germantown. Free quotes: (662) 571-1048.",
      path: "/services/landscaping",
    }),
  component: LandscapingPage,
});
