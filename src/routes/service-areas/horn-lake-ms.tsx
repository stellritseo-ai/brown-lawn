import { createFileRoute } from "@tanstack/react-router";
import { CityPageTemplate } from "@/components/site/CityPageTemplate";
import { buildCityServiceSchema, buildPageHead } from "@/lib/seo";
import hlMowing from "@/assets/gallery/horn-lake-weekly-lawn-mowing.webp";
import hlEdging from "@/assets/gallery/horn-lake-lawn-edging-striping.webp";
import hlTree from "@/assets/gallery/horn-lake-storm-tree-removal.webp";

const cityData = {
  cityName: "Horn Lake",
  stateCode: "MS",
  countyName: "DeSoto County",
  zipCodes: ["38637"],
  distanceFromHQ: "0 miles (Headquarters)",
  isHQ: true,
  heroTitlePrefix: "Lawn Care, Landscaping & Cleaning Services in ",
  introDescription:
    "Headquartered right here in Horn Lake on Alden Lake Dr W, Brown Lawn Care & Cleaning Service, LLC is your hometown partner for weekly lawn mowing, precision edging, dark hardwood mulching, tree and brush removal, gravel driveway repair, and commercial/residential cleaning across 38637.",
  featuredSection: {
    badge: "Horn Lake Headquarters · Primary Market",
    heading: "Weekly Lawn Mowing, Landscaping & Full Property Care in Horn Lake, MS",
    body: "Because our shop and equipment are based directly in Horn Lake, our crews serve residential neighborhoods around Shadow Oaks, Alden Lake, Nail Road, and Latimer Lakes Park as well as commercial corridors along Goodman Road and US-51 with dependable weekly routes and rapid storm response.",
    highlights: [
      "Weekly & bi-weekly lawn mowing, striping, string trimming & concrete edging",
      "Dark hardwood mulch installation, flower bed edging & shrub pruning",
      "Safe small tree removal, overgrown brush clearing & business-hours storm dispatch",
      "Gravel driveway regrading, pothole repair, topsoil delivery & drainage work",
      "Commercial office janitorial & residential deep cleaning in Horn Lake (38637)",
    ],
    ctaLabel: "Explore Lawn Mowing Details",
    ctaHref: "/services/lawn-mowing",
  },
  localLandmarks: [
    "Alden Lake",
    "Latimer Lakes Park",
    "Horn Lake City Hall area",
    "Goodman Road Commercial Corridor",
    "Nail Road Residential Neighborhoods",
    "Shadow Oaks Subdivision",
  ],
  keyRoadways: [
    "US Route 51",
    "Goodman Road (MS-302)",
    "Nail Road",
    "Interstate 55 (nearby access)",
    "Center Street",
  ],
  turfAndClimateNotes:
    "Horn Lake's humid Mid-South summers drive rapid growth for Bermuda, Zoysia, and St. Augustine grass from April through September. We keep commercial mower blades sharp and cut at turf-safe heights weekly during peak summer, shifting smoothly into fall leaf cleanup and winter bed preparation.",
  localProjects: [
    {
      img: hlMowing,
      title: "Weekly Residential Lawn Mowing in Horn Lake, MS",
      service: "Lawn Mowing",
      alt: "Freshly mowed residential lawn in Horn Lake, MS by Brown Lawn Care",
    },
    {
      img: hlEdging,
      title: "Precision Lawn Edging & Striping in Horn Lake",
      service: "Edging & Maintenance",
      alt: "Manicured turf and crisp sidewalk edging in Horn Lake, MS",
    },
    {
      img: hlTree,
      title: "Storm Emergency Tree Clearing in Horn Lake",
      service: "Tree & Brush Removal",
      alt: "Fallen storm tree clearing and debris cleanup in Horn Lake, MS",
    },
  ],
  localTestimonials: [
    {
      text: "Roy and his team transformed our overgrown yard into a total showpiece! They arrived on time, stayed professional all day, and the price was more than fair. I've never seen our lawn look this good.",
      name: "Sarah M.",
      role: "Homeowner · Horn Lake, MS",
      service: "Lawn Mowing",
    },
    {
      text: "Brown Lawn Care did a brush clearing job on our 3-acre property. It was a big job and they knocked it out in one day! Reasonable quote, zero mess left behind, and very courteous crew.",
      name: "Patricia W.",
      role: "Homeowner · Horn Lake, MS",
      service: "Brush Removal",
    },
  ],
  faqs: [
    {
      q: "Are you based directly in Horn Lake, MS?",
      a: "Yes. Brown Lawn Care & Cleaning Service, LLC is headquartered in Horn Lake, MS (38637) on Alden Lake Dr W. Being local lets us provide prompt on-site estimates, dependable weekly mowing routes, and quick storm debris dispatch during business hours.",
    },
    {
      q: "What lawn maintenance schedule works best for Horn Lake homes?",
      a: "Weekly mowing is recommended from April through September when Bermuda, Zoysia, and St. Augustine grasses grow rapidly. Bi-weekly visits and leaf cleanup are ideal during slower spring and fall months.",
    },
    {
      q: "Do you handle commercial lawn care and office cleaning along Goodman Road and Hwy 51?",
      a: "Yes. We provide recurring commercial groundskeeping as well as office janitorial, restroom sanitation, and floor care for businesses throughout Horn Lake.",
    },
    {
      q: "Are you licensed, insured, and bonded in Mississippi?",
      a: "Yes. We are fully licensed, insured, and bonded for both residential and commercial lawn care, landscaping, tree cutting, gravel work, and cleaning.",
    },
  ],
  nearbyCities: [
    { name: "Southaven, MS", slug: "southaven-ms" },
    { name: "Olive Branch, MS", slug: "olive-branch-ms" },
    { name: "Walls, MS", slug: "walls-ms" },
    { name: "Hernando, MS", slug: "hernando-ms" },
    { name: "Nesbit, MS", slug: "nesbit-ms" },
    { name: "Memphis, TN", slug: "memphis-tn" },
  ],
};

function HornLakePage() {
  const schemas = buildCityServiceSchema({
    cityName: cityData.cityName,
    stateCode: cityData.stateCode,
    countyName: cityData.countyName,
    zipCodes: cityData.zipCodes,
    path: "/service-areas/horn-lake-ms",
    description: cityData.introDescription,
    isHQ: true,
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

export const Route = createFileRoute("/service-areas/horn-lake-ms")({
  head: () =>
    buildPageHead({
      title: "Horn Lake MS Lawn Care, Mowing & Cleaning | Brown Lawn Care",
      description:
        "Hometown lawn care, weekly mowing, landscaping, mulch, tree removal, gravel driveways & office cleaning in Horn Lake, MS (38637). Call (662) 571-1048.",
      path: "/service-areas/horn-lake-ms",
    }),
  component: HornLakePage,
});
