import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { PageHeader } from "@/components/site/PageHeader";
import { AboutPageContent } from "@/components/site/AboutPageContent";
import { WhyChooseUs } from "@/components/site/WhyChooseUs";
import { Process } from "@/components/site/Process";
import { EmergencyCTA } from "@/components/site/EmergencyCTA";
import { useLanguage } from "@/hooks/useLanguage";
import {
  BUSINESS_EMAIL,
  BUSINESS_NAME,
  BUSINESS_PHONE_E164,
  ORG_ID,
  REAL_POSTAL_ADDRESS,
  SITE_URL,
  buildBreadcrumbSchema,
  buildPageHead,
} from "@/lib/seo";

function AboutPage() {
  const { t } = useLanguage();
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
  ]);

  const aboutSchema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: `About ${BUSINESS_NAME}`,
    description:
      "Family-owned lawn care, landscaping, tree removal, and cleaning company founded by Roy Lee Brown in Horn Lake, MS with 15+ years experience.",
    url: `${SITE_URL}/about`,
    mainEntity: {
      "@type": "HomeAndConstructionBusiness",
      "@id": ORG_ID,
      name: BUSINESS_NAME,
      founder: { "@type": "Person", name: "Roy Lee Brown" },
      telephone: BUSINESS_PHONE_E164,
      email: BUSINESS_EMAIL,
      address: REAL_POSTAL_ADDRESS,
    },
  };

  return (
    <SiteLayout>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutSchema) }}
      />
      <PageHeader
        eyebrow={t("Where Quality Meets Community", "Donde la Calidad Encuentra la Comunidad")}
        title={t("About Brown Lawn Care & Cleaning Service, LLC", "Acerca de Brown Lawn Care & Cleaning Service, LLC")}
        subtitle={t("Family-owned and operated in Horn Lake, MS, serving homeowners and businesses across DeSoto County, Memphis, and a 50-mile radius.", "Empresa familiar con sede en Horn Lake, MS, sirviendo en un radio de 50 millas en MS, TN y AR.")}
      />
      <AboutPageContent />
      <WhyChooseUs />
      <Process />
      <EmergencyCTA />
    </SiteLayout>
  );
}

export const Route = createFileRoute("/about")({
  head: () =>
    buildPageHead({
      title: "About Brown Lawn Care & Cleaning Service LLC | Horn Lake MS",
      description:
        "Meet Roy Lee Brown and our family-owned lawn care, landscaping, tree removal & cleaning team in Horn Lake, MS. Licensed, insured, 15+ years experience.",
      path: "/about",
    }),
  component: AboutPage,
});
