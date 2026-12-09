import { createFileRoute } from "@tanstack/react-router";
import { CityPageTemplate } from "@/components/site/CityPageTemplate";
import { buildCityServiceSchema, buildPageHead } from "@/lib/seo";
import obCleanup from "@/assets/gallery/olive-branch-yard-cleanup-transformation.webp";
import obGravel from "@/assets/gallery/olive-branch-gravel-driveway-grading.webp";
import obFence from "@/assets/gallery/olive-branch-fence-line-brush-care.webp";

const cityData = {
  cityName: "Olive Branch",
  stateCode: "MS",
  countyName: "DeSoto County",
  zipCodes: ["38654"],
  distanceFromHQ: "12 miles",
  isHQ: false,
  heroTitlePrefix: "Lawn Care, Landscaping & Property Services in ",
  introDescription:
    "Olive Branch blends historic Old Towne neighborhoods with multi-acre estates and busy industrial and commercial corridors along Hacks Cross Road and US-78 / I-22. Brown Lawn Care & Cleaning Service, LLC serves 38654 homeowners and commercial facilities with weekly lawn mowing, mulching, gravel driveway grading, tree clearing, and office/warehouse cleaning.",
  featuredSection: {
    badge: "Olive Branch Estate & Commercial Property Care",
    heading: "Estate Lawn Mowing, Gravel Driveways & Warehouse Care in Olive Branch, MS",
    body: "From larger residential lots around Cherokee Valley and Craft Road to logistics and industrial parks near Hacks Cross Road, our crew brings commercial zero-turn mowers, grading equipment, and pressure washing systems to keep Olive Branch properties looking sharp.",
    highlights: [
      "Weekly residential & multi-acre estate lawn mowing with clean striping",
      "Overgrown yard cleanups, fence-line brush clearing & storm tree removal",
      "Gravel driveway installation, pothole repair, topsoil & French drains",
      "Dark hardwood mulch beds, shrub pruning & crisp flower bed edging",
      "Commercial office janitorial & warehouse floor pressure washing",
    ],
    ctaLabel: "Explore Gravel & Driveway Work",
    ctaHref: "/services/gravel-dirt-work",
  },
  localLandmarks: [
    "Old Towne Olive Branch",
    "Olive Branch City Park",
    "Cherokee Valley Golf Club area",
    "Plantation Golf Club area",
    "Hacks Cross Industrial & Logistics Park",
    "Alexander & Craft Road Subdivisions",
  ],
  keyRoadways: [
    "MS-302 (Goodman Road)",
    "Hacks Cross Road",
    "Craft Road",
    "Alexander Road",
    "US-78 / Interstate 22 Corridor",
    "Bethel Road",
  ],
  turfAndClimateNotes:
    "Olive Branch properties often combine expansive Bermuda turf with long fence lines, mature hardwoods, and gravel drives. Commercial-grade mowers, consistent edging, and proactive brush clearing prevent perimeter overgrowth.",
  localProjects: [
    {
      img: obCleanup,
      title: "Overgrown Yard Cleanup & Transformation in Olive Branch",
      service: "Yard Cleanup",
      alt: "Overgrown residential yard cleanup and mowing transformation in Olive Branch, MS",
    },
    {
      img: obGravel,
      title: "Gravel Driveway Installation & Leveling in Olive Branch",
      service: "Gravel & Dirt Work",
      alt: "Gravel driveway installation, regrading, and leveling in Olive Branch, MS",
    },
    {
      img: obFence,
      title: "Property Perimeter Fence & Brush Clearing in Olive Branch",
      service: "Brush Clearing",
      alt: "Property fence line brush clearing and trimming in Olive Branch, MS",
    },
  ],
  localTestimonials: [
    {
      text: "A huge tree fell on our driveway during a storm. I called at 10 PM and Roy had his crew out at 7 AM the next morning. They cleared everything and even repaired the gravel. Absolute lifesavers!",
      name: "Linda R.",
      role: "Homeowner · Olive Branch, MS",
      service: "Emergency Tree Removal",
    },
  ],
  faqs: [
    {
      q: "Do you service large residential lots and estates in Olive Branch, MS?",
      a: "Yes. Our commercial zero-turn mowers and brush clearing equipment handle both subdivision lawns and multi-acre estates across Olive Branch (38654).",
    },
    {
      q: "Can you repair gravel driveways and install French drains in Olive Branch?",
      a: "Yes. We regrade rutted gravel driveways, spread compacted #57 limestone or crusher run, deliver screened topsoil, and install drainage trenches.",
    },
    {
      q: "Do you clean offices and warehouses in the Hacks Cross / US-78 business parks?",
      a: "Yes. We offer scheduled commercial janitorial cleaning, carpet extraction, and warehouse floor power washing for Olive Branch commercial and logistics facilities.",
    },
  ],
  nearbyCities: [
    { name: "Southaven, MS", slug: "southaven-ms" },
    { name: "Horn Lake, MS (HQ)", slug: "horn-lake-ms" },
    { name: "Hernando, MS", slug: "hernando-ms" },
    { name: "Collierville, TN", slug: "collierville-tn" },
    { name: "Germantown, TN", slug: "germantown-tn" },
  ],
};

function OliveBranchPage() {
  const schemas = buildCityServiceSchema({
    cityName: cityData.cityName,
    stateCode: cityData.stateCode,
    countyName: cityData.countyName,
    zipCodes: cityData.zipCodes,
    path: "/service-areas/olive-branch-ms",
    description: cityData.introDescription,
  });

  return (
    <>
      {schemas.map((schema, idx) => (
        <script key={idx} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      ))}
      <CityPageTemplate {...cityData} />
    </>
  );
}

export const Route = createFileRoute("/service-areas/olive-branch-ms")({
  head: () =>
    buildPageHead({
      title: "Lawn Care & Landscaping Olive Branch MS | Brown Lawn Care",
      description:
        "Weekly lawn mowing, landscaping, mulch, gravel driveway repair, tree removal & commercial cleaning in Olive Branch, MS (38654). Call (662) 571-1048.",
      path: "/service-areas/olive-branch-ms",
    }),
  component: OliveBranchPage,
});
