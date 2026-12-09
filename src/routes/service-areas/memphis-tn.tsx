import { createFileRoute } from "@tanstack/react-router";
import { CityPageTemplate } from "@/components/site/CityPageTemplate";
import { buildCityServiceSchema, buildPageHead } from "@/lib/seo";
import memphisLandscaping from "@/assets/gallery/memphis-custom-landscaping-mulch-bed.webp";
import memphisOffice from "@/assets/gallery/memphis-office-facility-deep-cleaning.webp";
import memphisSanitize from "@/assets/gallery/memphis-commercial-office-sanitization.webp";

const cityData = {
  cityName: "Memphis",
  stateCode: "TN",
  countyName: "Shelby County",
  zipCodes: ["38103", "38104", "38116", "38119", "38125", "38141"],
  distanceFromHQ: "12 miles",
  isHQ: false,
  heroTitlePrefix: "Commercial Lawn Care, Grounds Maintenance & Cleaning in ",
  introDescription:
    "Dispatched just 12 miles south from our Horn Lake, MS headquarters, Brown Lawn Care & Cleaning Service, LLC serves commercial properties, office buildings, medical clinics, warehouses, and residential homeowners across Memphis and Shelby County with reliable lawn maintenance, landscaping, and janitorial cleaning.",
  featuredSection: {
    badge: "Memphis Commercial Grounds & Facility Care",
    heading: "Commercial Lawn Care Maintenance & Office Cleaning in Memphis, TN",
    body: "Property managers and business owners along Poplar Avenue, Whitehaven, East Memphis, Midtown, and the Memphis Airport logistics corridor rely on one accountable, insured vendor for both exterior commercial lawn maintenance and interior office, medical clinic, and warehouse cleaning.",
    highlights: [
      "Weekly commercial lawn mowing, edging, trimming & parking lot clean-off",
      "Office building grounds maintenance, bed mulching & shrub shaping",
      "Scheduled commercial janitorial, medical & doctor office sanitization",
      "Industrial warehouse floor pressure washing & loading bay cleanup",
      "Bilingual crew (English & Spanish) with upfront itemized commercial bids",
    ],
    ctaLabel: "View Commercial Cleaning & Grounds",
    ctaHref: "/services/office-commercial-cleaning",
  },
  localLandmarks: [
    "Downtown Memphis & Riverfront",
    "East Memphis Business District (Poplar Corridor)",
    "Whitehaven & Graceland area",
    "Midtown Memphis & Cooper-Young",
    "Shelby Farms Park perimeter",
    "Memphis International Airport Logistics Corridor",
  ],
  keyRoadways: [
    "Interstate 55",
    "Interstate 240 (Memphis Loop)",
    "Interstate 40",
    "US Route 51 (Elvis Presley Blvd)",
    "Poplar Avenue (US-72)",
    "Bill Morris Parkway (TN-385)",
  ],
  turfAndClimateNotes:
    "Memphis commercial grounds and residential lawns face intense summer heat and humidity that punish scalped turf. We maintain commercial mowing heights for Bermuda and Zoysia lawns, keep concrete edges sharp along sidewalks and storefronts, and offer paired interior office and warehouse cleaning contracts.",
  localProjects: [
    {
      img: memphisLandscaping,
      title: "Custom Landscaping & Mulch Bed Maintenance in Memphis, TN",
      service: "Landscaping",
      alt: "Commercial and residential landscape mulch bed maintenance in Memphis, TN",
    },
    {
      img: memphisOffice,
      title: "Commercial Office & Facility Deep Cleaning in Memphis",
      service: "Commercial Cleaning",
      alt: "Office and commercial facility deep cleaning service in Memphis, TN",
    },
    {
      img: memphisSanitize,
      title: "Scheduled Commercial Sanitization & Floor Care in Memphis",
      service: "Janitorial Services",
      alt: "Commercial office sanitization and floor waxing in Memphis, TN",
    },
  ],
  localTestimonials: [
    {
      text: "I love that they're bilingual! It made everything so much easier for my parents who speak Spanish. Our yard has never looked better. You can tell this is a family-owned business that truly cares.",
      name: "Carlos G.",
      role: "Homeowner · Memphis, TN",
      service: "Landscaping",
    },
  ],
  faqs: [
    {
      q: "Do you provide commercial lawn care maintenance in Memphis, TN?",
      a: "Yes. We maintain office buildings, retail plazas, medical clinics, industrial parks, and HOA grounds across Memphis with weekly mowing, crisp hard-surface edging, shrub pruning, mulch bed upkeep, and litter/clippings cleanup.",
    },
    {
      q: "Do you offer medical office cleaning and warehouse cleaning in Memphis?",
      a: "Yes. Our cleaning crews service doctor offices, dental clinics, corporate suites, and commercial warehouses across Memphis, including after-hours janitorial, floor waxing, carpet extraction, and high-pressure warehouse floor washing.",
    },
    {
      q: "Are you licensed and insured to service commercial properties in Tennessee?",
      a: "Yes. Brown Lawn Care & Cleaning Service, LLC is licensed, general liability insured, and bonded for both residential and commercial work across Mississippi, Tennessee, and Arkansas.",
    },
    {
      q: "Can a Memphis business bundle commercial lawn maintenance with office cleaning?",
      a: "Yes. Many business owners and property managers bundle weekly groundskeeping with scheduled janitorial care under one convenient point of contact and itemized quote.",
    },
  ],
  nearbyCities: [
    { name: "Horn Lake, MS (HQ)", slug: "horn-lake-ms" },
    { name: "Southaven, MS", slug: "southaven-ms" },
    { name: "Germantown, TN", slug: "germantown-tn" },
    { name: "Collierville, TN", slug: "collierville-tn" },
    { name: "Cordova, TN", slug: "cordova-tn" },
    { name: "West Memphis, AR", slug: "west-memphis-ar" },
  ],
};

function MemphisPage() {
  const schemas = buildCityServiceSchema({
    cityName: cityData.cityName,
    stateCode: cityData.stateCode,
    countyName: cityData.countyName,
    zipCodes: cityData.zipCodes,
    path: "/service-areas/memphis-tn",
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

export const Route = createFileRoute("/service-areas/memphis-tn")({
  head: () =>
    buildPageHead({
      title: "Commercial Lawn Care & Cleaning Memphis TN | Brown Lawn Care",
      description:
        "Commercial lawn care maintenance, weekly mowing, landscaping, medical office janitorial & warehouse cleaning in Memphis, TN. Call (662) 571-1048 today.",
      path: "/service-areas/memphis-tn",
    }),
  component: MemphisPage,
});
