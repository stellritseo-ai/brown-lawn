import { createFileRoute } from "@tanstack/react-router";
import { CityPageTemplate } from "@/components/site/CityPageTemplate";
import { buildCityServiceSchema, buildPageHead } from "@/lib/seo";
import hernBrush from "@/assets/gallery/hernando-heavy-brush-clearing.webp";
import hernSeed from "@/assets/gallery/hernando-lawn-aeration-seeding.webp";
import hernGravel from "@/assets/gallery/olive-branch-gravel-driveway-grading.webp";

const cityData = {
  cityName: "Hernando",
  stateCode: "MS",
  countyName: "DeSoto County",
  zipCodes: ["38632"],
  distanceFromHQ: "9 miles",
  isHQ: false,
  heroTitlePrefix: "Lawn Care, Brush Clearing & Gravel Work in ",
  introDescription:
    "As the historic seat of DeSoto County, Hernando combines charming town homes around the Courthouse Square with spacious multi-acre rural homesteads. Brown Lawn Care & Cleaning Service, LLC serves 38632 with dependable weekly lawn mowing, heavy brush clearing, gravel driveway regrading, landscaping, and commercial maintenance.",
  featuredSection: {
    badge: "Hernando Residential, Acreage & Commercial Care",
    heading: "Weekly Lawn Mowing, Heavy Brush Clearing & Driveway Grading in Hernando, MS",
    body: "Whether you have a manicured yard in Hernando Hills or a rolling acreage property with a long gravel lane and overgrown back fence line, our crew brings the right commercial mowers, brush cutters, and grading attachments for clean, lasting results.",
    highlights: [
      "Weekly residential & commercial lawn mowing along Commerce St & McIngvale Rd",
      "Heavy brush clearing, briar removal & fence-line reclamation for acreage lots",
      "Gravel driveway washout repair, crown regrading & screened topsoil delivery",
      "Dark hardwood mulch beds, shrub shaping & seasonal property cleanups",
      "Commercial janitorial & storefront cleaning near Historic Hernando Square",
    ],
    ctaLabel: "Explore Tree & Brush Clearing",
    ctaHref: "/services/tree-brush-removal",
  },
  localLandmarks: [
    "Historic DeSoto County Courthouse Square",
    "Conger Park & Renasant Park",
    "Commerce Street Business District",
    "Hernando Hills & McIngvale Subdivisions",
    "Nesbit / Hernando rural corridors",
  ],
  keyRoadways: [
    "Commerce Street (MS-304)",
    "Interstate 55 Corridor (Exit 280 & 284)",
    "McIngvale Road",
    "Hwy 51 South",
    "Byhalia Road",
  ],
  turfAndClimateNotes:
    "Hernando's rolling lots and wooded edges demand attentive mowing heights on slopes, reliable storm limb cleanup, and proper gravel driveway crowning to withstand heavy Mid-South rainstorms.",
  localProjects: [
    {
      img: hernBrush,
      title: "Heavy-Duty Brush Clearing in Hernando, MS",
      service: "Brush Removal",
      alt: "Heavy-duty overgrown brush clearing project in Hernando, MS",
    },
    {
      img: hernSeed,
      title: "Lawn Care & Turf Seeding in Hernando, MS",
      service: "Lawn Care",
      alt: "Lawn care, soil prep, and turf seeding project in Hernando, MS",
    },
    {
      img: hernGravel,
      title: "Gravel Driveway Grading & Stone Spreading",
      service: "Gravel & Dirt Work",
      alt: "Gravel driveway leveling and stone spreading serving Hernando, MS",
    },
  ],
  localTestimonials: [
    {
      text: "We use Brown for our commercial property on a weekly basis — mowing, landscaping, and seasonal cleanups. Consistently on time and always professional. Highly recommend for any business property.",
      name: "Diana K.",
      role: "Property Manager · Hernando, MS",
      service: "Commercial Maintenance",
    },
  ],
  faqs: [
    {
      q: "Do you service rural and multi-acre properties around Hernando, MS?",
      a: "Yes. We service both town lots near the Courthouse Square and multi-acre Hernando properties with commercial mowers, brush clearing, fence-line trimming, and gravel driveway grading.",
    },
    {
      q: "Can you repair washed-out gravel driveways after heavy rains in Hernando?",
      a: "Yes. We fill ruts and potholes, regrade the driveway crown for proper runoff, and spread fresh compacted crushed limestone.",
    },
    {
      q: "Do you offer commercial lawn maintenance and office cleaning in Hernando?",
      a: "Yes. We provide recurring weekly commercial lawn maintenance and office janitorial care for Hernando businesses and property managers.",
    },
  ],
  nearbyCities: [
    { name: "Horn Lake, MS (HQ)", slug: "horn-lake-ms" },
    { name: "Southaven, MS", slug: "southaven-ms" },
    { name: "Nesbit, MS", slug: "nesbit-ms" },
    { name: "Olive Branch, MS", slug: "olive-branch-ms" },
    { name: "Walls, MS", slug: "walls-ms" },
  ],
};

function HernandoPage() {
  const schemas = buildCityServiceSchema({
    cityName: cityData.cityName,
    stateCode: cityData.stateCode,
    countyName: cityData.countyName,
    zipCodes: cityData.zipCodes,
    path: "/service-areas/hernando-ms",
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

export const Route = createFileRoute("/service-areas/hernando-ms")({
  head: () =>
    buildPageHead({
      title: "Lawn Care, Brush & Gravel Hernando MS | Brown Lawn Care",
      description:
        "Weekly lawn mowing, commercial grounds, heavy brush clearing, gravel driveway repair & office cleaning in Hernando, MS (38632). Call (662) 571-1048.",
      path: "/service-areas/hernando-ms",
    }),
  component: HernandoPage,
});
