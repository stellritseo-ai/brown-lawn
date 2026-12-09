import { createFileRoute } from "@tanstack/react-router";
import { CityPageTemplate } from "@/components/site/CityPageTemplate";
import { buildCityServiceSchema, buildPageHead } from "@/lib/seo";
import shComm from "@/assets/gallery/southaven-commercial-lawn-maintenance.webp";
import shShrub from "@/assets/gallery/southaven-shrub-pruning-garden-bed.webp";
import shLeaf from "@/assets/gallery/southaven-seasonal-leaf-debris-cleanup.webp";

const cityData = {
  cityName: "Southaven",
  stateCode: "MS",
  countyName: "DeSoto County",
  zipCodes: ["38671", "38672"],
  distanceFromHQ: "4 miles",
  isHQ: false,
  heroTitlePrefix: "Lawn Care, Landscaping & Commercial Cleaning in ",
  introDescription:
    "Located just 4 miles from our Horn Lake headquarters, Southaven is one of our busiest weekly service routes. From residential subdivisions along Church Road, Getwell Road, and Snowden Grove to commercial offices and retail plazas along Goodman Road and Stateline Road, Brown Lawn Care & Cleaning Service, LLC delivers dependable mowing, mulching, tree care, and office janitorial across 38671 and 38672.",
  featuredSection: {
    badge: "4 Miles From Horn Lake HQ · Weekly Routes",
    heading: "Residential Lawn Care & Commercial Office Cleaning in Southaven, MS",
    body: "With crews running multiple days every week across Southaven, we serve both busy families in Cherry Valley and DeSoto Central neighborhoods and commercial tenants, apartment complexes, and medical offices near Tanger Outlets and Goodman Road.",
    highlights: [
      "Weekly & bi-weekly residential lawn mowing, edging & blower clean-off",
      "Commercial apartment complex & retail groundskeeping in 38671 & 38672",
      "Dark hardwood mulch installs, flower bed edging & shrub pruning",
      "After-hours office cleaning & doctor/medical office sanitization",
      "Seasonal fall leaf removal & business-hours storm limb cleanup",
    ],
    ctaLabel: "Explore Lawn Mowing Plans",
    ctaHref: "/services/lawn-mowing",
  },
  localLandmarks: [
    "Snowden Grove Park & Amphitheater",
    "Tanger Outlets Southaven",
    "BankPlus Amphitheater",
    "Southaven Towne Center",
    "Central Park Southaven",
    "Cherry Valley & DeSoto Central neighborhoods",
  ],
  keyRoadways: [
    "Goodman Road (MS-302)",
    "Church Road",
    "Getwell Road",
    "Interstate 55 / I-69 Corridor",
    "Stateline Road",
    "Malone Road",
  ],
  turfAndClimateNotes:
    "Southaven residential yards and commercial fronts typically feature hybrid Bermuda and Zoysia turf. Consistent weekly mowing with sharp commercial blades, crisp concrete edging, and seasonal leaf removal prevent turf thinning and keep curb appeal sharp.",
  localProjects: [
    {
      img: shComm,
      title: "Commercial Lawn Maintenance in Southaven, MS",
      service: "Commercial Grounds",
      alt: "Commercial lawn mowing and grounds maintenance in Southaven, MS",
    },
    {
      img: shShrub,
      title: "Shrub Pruning & Garden Bed Care in Southaven",
      service: "Landscaping",
      alt: "Shrub trimming and garden bed upkeep in Southaven, MS",
    },
    {
      img: shLeaf,
      title: "Seasonal Yard Debris & Leaf Cleanup in Southaven",
      service: "Seasonal Cleanup",
      alt: "Autumn leaf removal and yard debris cleanup in Southaven, MS",
    },
  ],
  localTestimonials: [
    {
      text: "We hired Brown Lawn Care for a full office deep cleaning. Everything was spotless — they even came back the next day to touch up a few areas at no charge. Incredible service and professionalism.",
      name: "James T.",
      role: "Business Owner · Southaven, MS",
      service: "Office Cleaning",
    },
    {
      text: "We needed our entire apartment complex landscaped and maintained seasonally. Roy gave a very competitive bid and delivered on every promise. Our tenants constantly compliment the curb appeal now!",
      name: "Robert A.",
      role: "Landlord · Southaven, MS",
      service: "Commercial Landscaping",
    },
  ],
  faqs: [
    {
      q: "How frequently do you run lawn care routes in Southaven, MS?",
      a: "Our crews operate in Southaven (38671 and 38672) multiple days every week, providing dependable weekly and bi-weekly residential lawn mowing as well as commercial grounds maintenance.",
    },
    {
      q: "Do you offer doctor office and commercial office cleaning in Southaven?",
      a: "Yes. We provide scheduled evening and weekend office cleaning, medical clinic sanitization, restroom hygiene, carpet extraction, and VCT floor care for Southaven businesses.",
    },
    {
      q: "Can you handle shrub trimming and dark mulch installation in Southaven?",
      a: "Yes. We shape hedges and foundation shrubs, cut clean flower bed edges, lay weed barrier fabric, and install dark hardwood mulch across Southaven subdivisions.",
    },
  ],
  nearbyCities: [
    { name: "Horn Lake, MS (HQ)", slug: "horn-lake-ms" },
    { name: "Olive Branch, MS", slug: "olive-branch-ms" },
    { name: "Hernando, MS", slug: "hernando-ms" },
    { name: "Memphis, TN", slug: "memphis-tn" },
    { name: "Walls, MS", slug: "walls-ms" },
  ],
};

function SouthavenPage() {
  const schemas = buildCityServiceSchema({
    cityName: cityData.cityName,
    stateCode: cityData.stateCode,
    countyName: cityData.countyName,
    zipCodes: cityData.zipCodes,
    path: "/service-areas/southaven-ms",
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

export const Route = createFileRoute("/service-areas/southaven-ms")({
  head: () =>
    buildPageHead({
      title: "Lawn Care & Cleaning Southaven MS | Brown Lawn Care",
      description:
        "Weekly lawn mowing, landscaping, mulch, tree trimming & office cleaning in Southaven, MS (38671, 38672), 4 miles from Horn Lake. Call (662) 571-1048.",
      path: "/service-areas/southaven-ms",
    }),
  component: SouthavenPage,
});
