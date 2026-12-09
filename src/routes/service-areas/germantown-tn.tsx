import { createFileRoute } from "@tanstack/react-router";
import { CityPageTemplate } from "@/components/site/CityPageTemplate";
import { buildCityServiceSchema, buildPageHead } from "@/lib/seo";
import gtMowing from "@/assets/gallery/horn-lake-weekly-lawn-mowing.webp";
import gtShrub from "@/assets/gallery/southaven-shrub-pruning-garden-bed.webp";
import gtClean from "@/assets/gallery/memphis-office-facility-deep-cleaning.webp";

const cityData = {
  cityName: "Germantown",
  stateCode: "TN",
  countyName: "Shelby County",
  zipCodes: ["38138", "38139"],
  distanceFromHQ: "18 miles",
  isHQ: false,
  heroTitlePrefix: "Lawn Mowing, Landscaping & Cleaning Company in ",
  introDescription:
    "Germantown is known for mature tree canopies, refined residential neighborhoods, and professional offices along Poplar Avenue, Poplar Pike, and Wolf River Boulevard. Brown Lawn Care & Cleaning Service, LLC serves 38138 and 38139 with dependable weekly lawn mowing, turf striping, dark mulch installation, shrub pruning, and commercial office cleaning.",
  featuredSection: {
    badge: "Germantown Weekly Lawn Mowing & Landscaping",
    heading: "Dependable Weekly Lawn Mowing & Landscape Care in Germantown, TN",
    body: "Finding a lawn mowing company in Germantown that shows up on schedule, closes gates, edges every walkway cleanly, and blows off patios thoroughly makes all the difference. Our family-owned crew maintains sun-and-shade Germantown yards with sharp commercial blades and detail-focused bed care.",
    highlights: [
      "Scheduled weekly & bi-weekly lawn mowing with clean turf striping",
      "Precision string trimming around mature trees, fences & stone walls",
      "Crisp concrete edging & spotless blower clean-off on driveways and patios",
      "Formal hedge, boxwood & foundation shrub pruning with haul-off",
      "Dark hardwood mulch installation & seasonal fall leaf removal",
      "Evening medical, dental & corporate office janitorial in Germantown",
    ],
    ctaLabel: "See Weekly Lawn Mowing Details",
    ctaHref: "/services/lawn-mowing",
  },
  localLandmarks: [
    "Wolf River Greenway & Nature Area",
    "Germantown Performing Arts Center (GPAC)",
    "Saddle Creek Shopping Center",
    "Old Germantown & Poplar Pike historic corridor",
    "Farmington & Dogwood residential subdivisions",
  ],
  keyRoadways: [
    "Poplar Avenue (US-72)",
    "Poplar Pike",
    "Wolf River Boulevard",
    "Germantown Parkway",
    "Farmington Boulevard",
  ],
  turfAndClimateNotes:
    "Germantown's mature tree canopies create mixed sun-and-shade lawns that require careful blade-height selection so shaded turf stays healthy while sunny Bermuda and Zoysia sections stay thick. We pair weekly mowing with autumn leaf management and 2–3 inch hardwood mulch beds to conserve root moisture.",
  localProjects: [
    {
      img: gtMowing,
      title: "Weekly Residential Lawn Mowing & Detailing",
      service: "Lawn Mowing",
      alt: "Precision weekly lawn mowing service for Germantown, TN residential yards",
    },
    {
      img: gtShrub,
      title: "Ornamental Shrub Pruning & Bed Upkeep",
      service: "Landscaping",
      alt: "Shrub trimming and manicured garden bed detailing serving Germantown, TN",
    },
    {
      img: gtClean,
      title: "Commercial Office & Medical Suite Cleaning",
      service: "Office Cleaning",
      alt: "Commercial office and medical suite janitorial cleaning serving Germantown, TN",
    },
  ],
  faqs: [
    {
      q: "Do you offer weekly lawn mowing in Germantown, TN (38138 & 38139)?",
      a: "Yes. Our weekly lawn mowing service in Germantown includes precision mowing at the right height for your turf, string trimming around trees and fences, crisp concrete edging, and complete blower cleanup of driveways, patios, and walkways.",
    },
    {
      q: "Can you handle shrub pruning, flower bed edging, and mulch installation in Germantown?",
      a: "Yes. We shape hedges, boxwoods, and foundation plantings, carve clean bed edges, install weed barrier fabric, and spread fresh double-shredded dark hardwood mulch.",
    },
    {
      q: "Do you handle seasonal leaf cleanup for Germantown's wooded yards?",
      a: "Yes. During autumn we provide thorough leaf blowing, removal, and yard cleanups so heavy leaf cover doesn't smother your turf over winter.",
    },
    {
      q: "Do you clean commercial medical and dental offices in Germantown?",
      a: "Yes. We provide scheduled after-hours janitorial care, restroom sanitization, floor waxing, and carpet extraction for professional and medical offices in Germantown.",
    },
  ],
  nearbyCities: [
    { name: "Collierville, TN", slug: "collierville-tn" },
    { name: "Cordova, TN", slug: "cordova-tn" },
    { name: "Memphis, TN", slug: "memphis-tn" },
    { name: "Olive Branch, MS", slug: "olive-branch-ms" },
    { name: "Horn Lake, MS (HQ)", slug: "horn-lake-ms" },
  ],
};

function GermantownPage() {
  const schemas = buildCityServiceSchema({
    cityName: cityData.cityName,
    stateCode: cityData.stateCode,
    countyName: cityData.countyName,
    zipCodes: cityData.zipCodes,
    path: "/service-areas/germantown-tn",
    description: cityData.introDescription,
  });

  return (
    <>
      {schemas.map((schema, idx) => (
        <script
          key={idx}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <CityPageTemplate {...cityData} />
    </>
  );
}

export const Route = createFileRoute("/service-areas/germantown-tn")({
  head: () =>
    buildPageHead({
      title: "Lawn Mowing & Landscaping Germantown TN | Brown Lawn Care",
      description:
        "Weekly lawn mowing, turf striping, dark mulch, shrub pruning & office cleaning in Germantown, TN (38138, 38139). Licensed & insured. Call (662) 571-1048.",
      path: "/service-areas/germantown-tn",
    }),
  component: GermantownPage,
});
