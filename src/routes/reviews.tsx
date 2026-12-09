import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { PageHeader } from "@/components/site/PageHeader";
import { Testimonials } from "@/components/site/Testimonials";
import { EmergencyCTA } from "@/components/site/EmergencyCTA";
import { useLanguage } from "@/hooks/useLanguage";
import { buildBreadcrumbSchema, buildPageHead } from "@/lib/seo";

function ReviewsPage() {
  const { t } = useLanguage();
  const schema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Reviews", path: "/reviews" },
  ]);

  return (
    <SiteLayout>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <PageHeader
        eyebrow={t("Customer Testimonials", "Testimonios de Clientes")}
        title={t("Brown Lawn Care & Cleaning Customer Reviews", "Reseñas de Clientes de Brown Lawn Care & Cleaning")}
        subtitle={t("Feedback from residential homeowners and commercial property managers across Horn Lake, Southaven, Olive Branch, Hernando, Nesbit, and Memphis.", "Experiencias reales de propietarios y empresas en Horn Lake, MS y áreas cercanas.")}
      />
      <Testimonials isGrid={true} />
      <EmergencyCTA />
    </SiteLayout>
  );
}

export const Route = createFileRoute("/reviews")({
  head: () =>
    buildPageHead({
      title: "Customer Reviews | Brown Lawn Care & Cleaning Horn Lake MS",
      description:
        "Read customer testimonials for Brown Lawn Care & Cleaning Service, LLC covering lawn mowing, landscaping, tree removal, gravel work, and office cleaning.",
      path: "/reviews",
    }),
  component: ReviewsPage,
});
