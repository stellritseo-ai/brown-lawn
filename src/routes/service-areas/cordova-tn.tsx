import { createFileRoute } from "@tanstack/react-router";
import { CityPageTemplate } from "@/components/site/CityPageTemplate";
import { buildCityServiceSchema, buildPageHead } from "@/lib/seo";
import corMow from "@/assets/gallery/horn-lake-weekly-lawn-mowing.webp";
import corLandscape from "@/assets/gallery/memphis-custom-landscaping-mulch-bed.webp";
import corClean from "@/assets/gallery/memphis-commercial-office-sanitization.webp";

const cityData = {
  cityName: "Cordova",
  stateCode: "TN",
  countyName: "Shelby County",
  zipCodes: ["38016", "38018"],
  distanceFromHQ: "20 miles",
  isHQ: false,
  heroTitlePrefix: "Lawn Care, Landscaping & Cleaning Services in ",
  introDescription:
    "Cordova blends established residential subdivisions like Countrywood and Riverwood with busy commercial retail and office centers along Germantown Parkway and Macon Road. Brown Lawn Care & Cleaning Service, LLC serves 38016 and 38018 with weekly lawn mowing, dark mulch installation, shrub trimming, and residential/commercial cleaning.",
  featuredSection: {
    badge: "Cordova Residential & Retail Property Care",
    heading: "Weekly Lawn Mowing, Mulching & House Cleaning in Cordova, TN",
    body: "Busy Cordova homeowners and Germantown Parkway retail managers count on our licensed, insured crew for clean weekly lawn care, sharp sidewalk edging, seasonal flower bed mulching, and move-in/move-out deep cleaning.",
    highlights: [
      "Weekly & bi-weekly residential grass cutting, edging & string trimming",
      "Dark hardwood mulch installation, bed edging & ornamental shrub trimming",
      "Move-in/move-out residential deep cleaning & carpet steam extraction",
      "Retail storefront & office janitorial along Germantown Parkway & Macon Rd",
    ],
    ctaLabel: "Explore Lawn Mowing Details",
    ctaHref: "/services/lawn-mowing",
  },
  localLandmarks: [
    "Historic Old Cordova Country Store area",
    "Germantown Parkway Commercial District",
    "Bert Ferguson Community Center & Park",
    "Shelby Farms Park north boundary",
    "Countrywood & Riverwood subdivisions",
  ],
  keyRoadways: [
    "Germantown Parkway",
    "Macon Road",
    "Houston Levee Road",
    "Interstate 40 (Exit 16 & 18)",
    "Dexter Road",
  ],
  turfAndClimateNotes:
    "Cordova subdivision lawns thrive on consistent weekly cutting during warm Memphis-area summers, crisp edging along concrete curbs, and fresh spring hardwood mulch to suppress weeds in front foundation beds.",
  localProjects: [
    {
      img: corMow,
      title: "Weekly Subdivision Lawn Mowing & Edging",
      service: "Lawn Mowing",
      alt: "Weekly residential lawn mowing and edging serving Cordova, TN",
    },
    {
      img: corLandscape,
      title: "Landscape Bed Mulching & Detailing",
      service: "Landscaping",
      alt: "Dark hardwood mulch installation and bed edging serving Cordova, TN",
    },
    {
      img: corClean,
      title: "Commercial Office & Retail Sanitization",
      service: "Commercial Cleaning",
      alt: "Commercial office and retail cleaning service serving Cordova, TN",
    },
  ],
  faqs: [
    {
      q: "Do you offer weekly lawn mowing across Cordova subdivisions (38016 & 38018)?",
      a: "Yes. We provide weekly and bi-weekly lawn mowing, concrete edging, string trimming, shrub trimming, and leaf cleanup for homes across Cordova.",
    },
    {
      q: "Do you offer move-in and move-out house cleaning in Cordova, TN?",
      a: "Yes. Our residential cleaning crew handles thorough move-in/move-out deep cleans, kitchen and appliance degreasing, bathroom descaling, and carpet steam extraction.",
    },
    {
      q: "Do you service commercial offices and retail spaces along Germantown Parkway?",
      a: "Yes. We offer scheduled after-hours office cleaning, restroom sanitization, floor care, and commercial grounds maintenance.",
    },
  ],
  nearbyCities: [
    { name: "Germantown, TN", slug: "germantown-tn" },
    { name: "Collierville, TN", slug: "collierville-tn" },
    { name: "Memphis, TN", slug: "memphis-tn" },
    { name: "Horn Lake, MS (HQ)", slug: "horn-lake-ms" },
    { name: "Southaven, MS", slug: "southaven-ms" },
  ],
};

function CordovaPage() {
  const schemas = buildCityServiceSchema({
    cityName: cityData.cityName,
    stateCode: cityData.stateCode,
    countyName: cityData.countyName,
    zipCodes: cityData.zipCodes,
    path: "/service-areas/cordova-tn",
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

export const Route = createFileRoute("/service-areas/cordova-tn")({
  head: () =>
    buildPageHead({
      title: "Lawn Care & Cleaning Services Cordova TN | Brown Lawn Care",
      description:
        "Weekly lawn mowing, landscaping, mulch, shrub trimming & move-in house cleaning in Cordova, TN (38016, 38018). Licensed & insured. Call (662) 571-1048.",
      path: "/service-areas/cordova-tn",
    }),
  component: CordovaPage,
});
