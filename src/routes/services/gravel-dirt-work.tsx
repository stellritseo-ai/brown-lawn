import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/site/PageHeader";
import { GravelDirtWorkContent, GRAVEL_DIRT_FAQS } from "@/components/site/services/GravelDirtWorkContent";
import { useLanguage } from "@/hooks/useLanguage";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildPageHead,
  buildServiceSchema,
} from "@/lib/seo";

function GravelDirtWorkPage() {
  const { t } = useLanguage();
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: "Gravel & Dirt Work", path: "/services/gravel-dirt-work" },
  ]);

  const serviceSchema = buildServiceSchema({
    name: "Gravel Driveway Repair, Installation & Site Grading",
    serviceType: "Gravel Driveway Repair, Land Grading & Topsoil Delivery",
    path: "/services/gravel-dirt-work",
    description:
      "Gravel driveway installation, pothole and washout repair, crown regrading, screened topsoil and fill dirt delivery, and French drain installation across Horn Lake, MS, Hernando, Olive Branch, Collierville, and Memphis.",
  });

  const faqSchema = buildFaqSchema(GRAVEL_DIRT_FAQS);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <PageHeader
        eyebrow={t("Gravel & Dirt Work", "Trabajos de Grava y Tierra")}
        title={t("Gravel Driveway Repair, Land Grading & Topsoil in Horn Lake, MS", "Reparación de Entradas de Grava y Nivelación en Horn Lake, MS")}
        subtitle={t(
          "Gravel driveway installation and regrading, pothole and washout repair, screened topsoil and fill dirt delivery, and drainage trenching across Horn Lake, DeSoto County, and Memphis.",
          "Instalación y reparación de entradas de grava, nivelación, tierra vegetal y drenajes en Horn Lake y 50 millas.",
        )}
      />
      <GravelDirtWorkContent />
    </>
  );
}

export const Route = createFileRoute("/services/gravel-dirt-work")({
  head: () =>
    buildPageHead({
      title: "Gravel Driveways & Grading Horn Lake MS | Brown Lawn Care",
      description:
        "Gravel driveway repair, pothole regrading, topsoil & fill dirt delivery, and French drains in Horn Lake, MS, Hernando & Collierville. Call (662) 571-1048.",
      path: "/services/gravel-dirt-work",
    }),
  component: GravelDirtWorkPage,
});
