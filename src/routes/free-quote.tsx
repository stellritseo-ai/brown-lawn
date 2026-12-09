import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { PageHeader } from "@/components/site/PageHeader";
import { FreeQuoteContent, FREE_QUOTE_FAQS } from "@/components/site/FreeQuoteContent";
import { Toaster } from "@/components/ui/sonner";
import { useLanguage } from "@/hooks/useLanguage";
import { buildBreadcrumbSchema, buildFaqSchema, buildPageHead } from "@/lib/seo";

function FreeQuotePage() {
  const { t } = useLanguage();
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Get a Free Quote", path: "/free-quote" },
  ]);
  const faqSchema = buildFaqSchema(FREE_QUOTE_FAQS);

  return (
    <SiteLayout>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <PageHeader
        eyebrow={t("Free Estimate", "Cotización Gratis")}
        title={t("Request a Free Lawn Care or Cleaning Quote", "Solicite Una Cotización Gratis de Césped o Limpieza")}
        subtitle={t("Fast, itemized, no-obligation quotes within 24 hours for properties in Horn Lake, DeSoto County, Memphis, Collierville, and Germantown.", "Presupuestos desglosados en 24 horas para Horn Lake y 50 millas a la redonda.")}
      />
      <FreeQuoteContent />
      <Toaster />
    </SiteLayout>
  );
}

export const Route = createFileRoute("/free-quote")({
  head: () =>
    buildPageHead({
      title: "Free Lawn Care & Cleaning Quote | Brown Lawn Care MS",
      description:
        "Request a free, no-obligation itemized estimate for lawn mowing, landscaping, tree removal, gravel driveways, or commercial cleaning. Call (662) 571-1048.",
      path: "/free-quote",
    }),
  component: FreeQuotePage,
});
