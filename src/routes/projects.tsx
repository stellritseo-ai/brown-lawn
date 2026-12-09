import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { PageHeader } from "@/components/site/PageHeader";
import { Projects } from "@/components/site/Projects";
import { EmergencyCTA } from "@/components/site/EmergencyCTA";
import { useLanguage } from "@/hooks/useLanguage";
import { buildBreadcrumbSchema, buildPageHead } from "@/lib/seo";

function ProjectsPage() {
  const { t } = useLanguage();
  const schema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Gallery", path: "/projects" },
  ]);

  return (
    <SiteLayout>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <PageHeader
        eyebrow={t("Project Gallery", "Galería de Proyectos")}
        title={t("Lawn Care, Landscaping & Cleaning Project Gallery", "Galería de Proyectos de Césped, Paisajismo y Limpieza")}
        subtitle={t("Real results across Horn Lake, Southaven, Olive Branch, Hernando, and Memphis — before and after lawn maintenance, mulching, tree clearing, gravel driveways, and cleaning.", "Resultados reales en Horn Lake, Southaven, Olive Branch, Hernando y Memphis.")}
      />
      <Projects />
      <EmergencyCTA />
    </SiteLayout>
  );
}

export const Route = createFileRoute("/projects")({
  head: () =>
    buildPageHead({
      title: "Project Gallery & Before/After Photos | Brown Lawn Care MS",
      description:
        "See real lawn mowing, landscaping, mulch, tree removal, gravel driveway, and commercial cleaning photos from Horn Lake, Southaven, Olive Branch & Memphis.",
      path: "/projects",
    }),
  component: ProjectsPage,
});
