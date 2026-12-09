import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/site/PageHeader";
import { TreeBrushRemovalContent, TREE_BRUSH_FAQS } from "@/components/site/services/TreeBrushRemovalContent";
import { useLanguage } from "@/hooks/useLanguage";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildPageHead,
  buildServiceSchema,
} from "@/lib/seo";

function TreeBrushRemovalPage() {
  const { t } = useLanguage();
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: "Tree & Brush Removal", path: "/services/tree-brush-removal" },
  ]);

  const serviceSchema = buildServiceSchema({
    name: "Tree Removal, Trimming & Brush Clearing",
    serviceType: "Tree Removal, Tree Trimming & Land Clearing",
    path: "/services/tree-brush-removal",
    description:
      "Safe tree cutting, small tree trimming, deadwood branch pruning, overgrown brush and land clearing, fence-line reclamation, and storm damage debris removal in Horn Lake, MS and DeSoto County.",
  });

  const faqSchema = buildFaqSchema(TREE_BRUSH_FAQS);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <PageHeader
        eyebrow={t("Tree & Brush Removal", "Remoción de Árboles y Maleza")}
        title={t("Tree Removal, Trimming & Brush Clearing in Horn Lake, MS", "Remoción de Árboles, Poda y Limpieza de Maleza en Horn Lake, MS")}
        subtitle={t(
          "Safe small and hazard tree cutting, branch pruning, overgrown land brush clearing, and business-hours storm emergency response across Horn Lake and a 50-mile radius.",
          "Corte seguro de árboles, limpieza de maleza, poda y respuesta de emergencias en Horn Lake y 50 millas.",
        )}
      />
      <TreeBrushRemovalContent />
    </>
  );
}

export const Route = createFileRoute("/services/tree-brush-removal")({
  head: () =>
    buildPageHead({
      title: "Tree Removal & Brush Clearing Horn Lake MS | Brown Lawn Care",
      description:
        "Safe tree removal, small tree trimming, overgrown brush & land clearing, and storm debris haul-off in Horn Lake, MS & DeSoto County. Call (662) 571-1048.",
      path: "/services/tree-brush-removal",
    }),
  component: TreeBrushRemovalPage,
});
