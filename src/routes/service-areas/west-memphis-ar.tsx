import { createFileRoute } from "@tanstack/react-router";
import { CityPageTemplate } from "@/components/site/CityPageTemplate";
import { buildCityServiceSchema, buildPageHead } from "@/lib/seo";
import wmWarehouse from "@/assets/gallery/nesbit-warehouse-agricultural-cleaning.webp";
import wmOffice from "@/assets/gallery/memphis-office-facility-deep-cleaning.webp";
import wmComm from "@/assets/gallery/horn-lake-commercial-grounds-care.webp";

const cityData = {
  cityName: "West Memphis",
  stateCode: "AR",
  countyName: "Crittenden County",
  zipCodes: ["72301", "72303"],
  distanceFromHQ: "18 miles",
  isHQ: false,
  heroTitlePrefix: "Commercial Cleaning, Warehouse Washing & Lawn Care in ",
  introDescription:
    "Just across the Mississippi River bridges within our 50-mile service area, West Memphis is a major I-40 / I-55 logistics, industrial, and residential hub. Brown Lawn Care & Cleaning Service, LLC serves 72301 and 72303 with commercial janitorial contracts, warehouse pressure washing, and commercial/residential grounds maintenance.",
  featuredSection: {
    badge: "West Memphis Industrial, Commercial & Logistics Care",
    heading: "Warehouse Pressure Washing, Commercial Cleaning & Grounds in West Memphis, AR",
    body: "Distribution centers, trucking terminals, offices, and commercial properties near the I-40 / I-55 junction need dependable, insured crews for concrete floor degreasing, office janitorial, and perimeter lawn and brush maintenance.",
    highlights: [
      "Heavy-duty warehouse concrete floor pressure washing & loading dock cleanup",
      "Scheduled commercial office janitorial, breakroom & restroom sanitization",
      "Commercial grounds mowing, perimeter brush clearing & gravel lot grading",
      "Licensed, general liability insured & bonded across MS, TN, and AR",
    ],
    ctaLabel: "Explore Commercial Cleaning",
    ctaHref: "/services/office-commercial-cleaning",
  },
  localLandmarks: [
    "Southland Casino Hotel area",
    "West Memphis Port & River Industrial District",
    "Interstate Logistics Parks (I-40 / I-55 junction)",
    "Meadowbrook Country Club area",
  ],
  keyRoadways: [
    "Interstate 40",
    "Interstate 55",
    "US Route 70",
    "Missouri Street",
    "Broadway Avenue",
  ],
  turfAndClimateNotes:
    "West Memphis commercial facilities and logistics yards require consistent exterior mowing, perimeter weed and brush clearing, gravel lot grading, and heavy-duty indoor floor and warehouse pressure washing.",
  localProjects: [
    {
      img: wmWarehouse,
      title: "Warehouse & Industrial Floor Power Washing",
      service: "Warehouse Cleaning",
      alt: "Heavy-duty warehouse floor pressure washing serving West Memphis, AR",
    },
    {
      img: wmOffice,
      title: "Commercial Office & Breakroom Deep Cleaning",
      service: "Commercial Cleaning",
      alt: "Commercial office janitorial and deep cleaning serving West Memphis, AR",
    },
    {
      img: wmComm,
      title: "Commercial Building Grounds & Perimeter Care",
      service: "Commercial Grounds",
      alt: "Commercial property grounds maintenance and mowing serving West Memphis, AR",
    },
  ],
  faqs: [
    {
      q: "Do you clean commercial offices and warehouses in West Memphis, AR?",
      a: "Yes. We provide warehouse floor pressure washing, loading dock cleanup, scheduled office janitorial care, and commercial grounds maintenance for businesses across West Memphis (72301, 72303).",
    },
    {
      q: "Are you licensed and insured to work across the river in Arkansas?",
      a: "Yes. Brown Lawn Care & Cleaning Service, LLC carries general liability insurance and bonding across our tri-state MS, TN, and AR service area.",
    },
    {
      q: "Do you also handle commercial lawn mowing and brush clearing in West Memphis?",
      a: "Yes. We handle commercial lawn maintenance, fence-line brush clearing, and gravel lot regrading for West Memphis commercial properties.",
    },
  ],
  nearbyCities: [
    { name: "Memphis, TN", slug: "memphis-tn" },
    { name: "Walls, MS", slug: "walls-ms" },
    { name: "Horn Lake, MS (HQ)", slug: "horn-lake-ms" },
    { name: "Southaven, MS", slug: "southaven-ms" },
  ],
};

function WestMemphisPage() {
  const schemas = buildCityServiceSchema({
    cityName: cityData.cityName,
    stateCode: cityData.stateCode,
    countyName: cityData.countyName,
    zipCodes: cityData.zipCodes,
    path: "/service-areas/west-memphis-ar",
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

export const Route = createFileRoute("/service-areas/west-memphis-ar")({
  head: () =>
    buildPageHead({
      title: "Commercial Cleaning & Lawn West Memphis AR | Brown Lawn",
      description:
        "Commercial janitorial, warehouse pressure washing & grounds maintenance in West Memphis, AR (72301, 72303). Licensed & insured. Call (662) 571-1048.",
      path: "/service-areas/west-memphis-ar",
    }),
  component: WestMemphisPage,
});
