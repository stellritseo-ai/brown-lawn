import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { PageHeader } from "@/components/site/PageHeader";
import { ContactPageContent, CONTACT_FAQS } from "@/components/site/ContactPageContent";
import { Toaster } from "@/components/ui/sonner";
import { useLanguage } from "@/hooks/useLanguage";
import {
  BUSINESS_EMAIL,
  BUSINESS_NAME,
  BUSINESS_PHONE_E164,
  OPENING_HOURS_SPEC,
  ORG_ID,
  REAL_POSTAL_ADDRESS,
  SITE_URL,
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildPageHead,
} from "@/lib/seo";

function ContactPage() {
  const { t } = useLanguage();
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Contact Us", path: "/contact" },
  ]);

  const contactSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: `Contact ${BUSINESS_NAME}`,
    url: `${SITE_URL}/contact`,
    mainEntity: {
      "@type": "HomeAndConstructionBusiness",
      "@id": ORG_ID,
      name: BUSINESS_NAME,
      telephone: BUSINESS_PHONE_E164,
      email: BUSINESS_EMAIL,
      address: REAL_POSTAL_ADDRESS,
      openingHoursSpecification: OPENING_HOURS_SPEC,
    },
  };

  const faqSchema = buildFaqSchema(CONTACT_FAQS);

  return (
    <SiteLayout>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <PageHeader
        eyebrow={t("Contact Us", "Contáctenos")}
        title={t("Contact Brown Lawn Care & Cleaning Service", "Contacto con Brown Lawn Care & Cleaning Service")}
        subtitle={t("Call (662) 571-1048, email royleebrown@ymail.com, or send a message for hours, scheduling, and fast estimates.", "Llame al (662) 571-1048, envíe un correo o solicite su estimado hoy.")}
      />
      <ContactPageContent />
      <Toaster />
    </SiteLayout>
  );
}

export const Route = createFileRoute("/contact")({
  head: () =>
    buildPageHead({
      title: "Contact Brown Lawn Care & Cleaning | Call (662) 571-1048",
      description:
        "Reach Brown Lawn Care & Cleaning Service, LLC by phone at (662) 571-1048 or online. Check business hours, Horn Lake office location, and response times.",
      path: "/contact",
    }),
  component: ContactPage,
});
