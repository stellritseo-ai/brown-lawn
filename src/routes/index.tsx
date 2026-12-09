import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Hero } from "@/components/site/Hero";
import { Welcome } from "@/components/site/Welcome";
import { Services } from "@/components/site/Services";
import { WhyChooseUs } from "@/components/site/WhyChooseUs";
import { Projects } from "@/components/site/Projects";
import { Testimonials } from "@/components/site/Testimonials";
import { ContactIllustrationSection, HOME_FAQS } from "@/components/site/ContactIllustrationSection";
import { ServiceArea } from "@/components/site/ServiceArea";
import { GetInTouch } from "@/components/site/GetInTouch";
import { Process } from "@/components/site/Process";
import { EmergencyCTA } from "@/components/site/EmergencyCTA";
import {
  buildFaqSchema,
  buildLocalBusinessSchema,
  buildPageHead,
  buildWebSiteSchema,
} from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () =>
    buildPageHead({
      title: "Lawn Care Horn Lake MS | Brown Lawn Care & Cleaning LLC",
      description:
        "Trusted lawn care, mowing, landscaping, tree removal, gravel work & commercial cleaning in Horn Lake, MS, Southaven, Olive Branch & Memphis. (662) 571-1048.",
      path: "/",
    }),
  component: Index,
});

function Index() {
  const localBusinessSchema = buildLocalBusinessSchema();
  const websiteSchema = buildWebSiteSchema();
  const faqSchema = buildFaqSchema(HOME_FAQS.map((item) => ({ q: item.q, a: item.a })));

  return (
    <SiteLayout>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Hero />
      <Welcome />
      <Services />
      <EmergencyCTA />
      <Process />
      <WhyChooseUs />
      <Projects isLanding={true} />
      <Testimonials />
      <ContactIllustrationSection />
      <ServiceArea />
      <GetInTouch />
    </SiteLayout>
  );
}
