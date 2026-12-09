import { createFileRoute } from "@tanstack/react-router";
import { CityPageTemplate } from "@/components/site/CityPageTemplate";
import { buildCityServiceSchema, buildPageHead } from "@/lib/seo";
import collEdging from "@/assets/gallery/horn-lake-lawn-edging-striping.webp";
import collLandscape from "@/assets/gallery/memphis-custom-landscaping-mulch-bed.webp";
import collGravel from "@/assets/gallery/olive-branch-gravel-driveway-grading.webp";

const cityData = {
  cityName: "Collierville",
  stateCode: "TN",
  countyName: "Shelby County",
  zipCodes: ["38017"],
  distanceFromHQ: "22 miles",
  isHQ: false,
  heroTitlePrefix: "Landscaping, Lawn Edging & Lawn Care Services in ",
  introDescription:
    "Known for its historic Town Square, manicured subdivisions, and upscale commercial corridors, Collierville properties demand sharp lawn edging, clean landscaping, and dependable weekly upkeep. Brown Lawn Care & Cleaning Service, LLC serves 38017 homeowners and businesses with precision lawn mowing, bed edging, dark hardwood mulching, shrub trimming, gravel driveway repair, and commercial cleaning.",
  featuredSection: {
    badge: "Collierville Lawn Edging & Landscaping Specialists",
    heading: "Precision Lawn Edging, Bed Mulching & Landscaping in Collierville, TN",
    body: "Clean vertical borders along concrete walkways, driveways, and garden beds are what separate an average cut from a showpiece Collierville lawn. Our experienced family crew delivers crisp stick edging, spade-trench flower bed edging, double-shredded hardwood mulch installs, ornamental shrub pruning, and estate lawn maintenance across 38017.",
    highlights: [
      "Sharp concrete lawn edging along sidewalks, curbs & driveways",
      "Deep spade-trench landscape bed edging & commercial weed barrier fabric",
      "Double-shredded dark hardwood mulch delivery & even 2–3 inch installation",
      "Weekly Meyer Zoysia & Tifway Bermuda lawn mowing with clean striping",
      "Ornamental boxwood, hedge & crape myrtle pruning plus full debris haul-off",
      "Gravel driveway repair, regrading & drainage solutions for acreage lots",
    ],
    ctaLabel: "Explore Landscaping & Bed Edging",
    ctaHref: "/services/landscaping",
  },
  localLandmarks: [
    "Historic Collierville Town Square",
    "Carriage Crossing Outdoor Mall",
    "W.C. Johnson Park",
    "Spring Creek Ranch area",
    "Estanaula & Frank Road acreage corridors",
    "Schilling Farms mixed-use community",
  ],
  keyRoadways: [
    "Poplar Avenue (US-72)",
    "Bill Morris Parkway (TN-385)",
    "Collierville Road",
    "Houston Levee Road",
    "Byhalia Road North",
  ],
  turfAndClimateNotes:
    "Collierville neighborhoods feature dense Meyer Zoysia and Bermuda turf paired with structured foundation beds. Regular weekly mowing, crisp vertical lawn and landscape edging, proper summer cutting heights, and spring hardwood mulching keep weeds out and preserve curb appeal all season.",
  localProjects: [
    {
      img: collEdging,
      title: "Precision Lawn Edging & Turf Striping",
      service: "Lawn Edging & Mowing",
      alt: "Crisp lawn edging and manicured turf maintenance serving Collierville, TN",
    },
    {
      img: collLandscape,
      title: "Dark Hardwood Mulch & Flower Bed Edging",
      service: "Landscaping & Mulch",
      alt: "Custom landscape bed edging and fresh dark hardwood mulch installation",
    },
    {
      img: collGravel,
      title: "Gravel Driveway Regrading & Repair",
      service: "Driveway Repair",
      alt: "Gravel driveway leveling, pothole repair, and aggregate spreading",
    },
  ],
  faqs: [
    {
      q: "Do you offer lawn edging and landscape bed edging in Collierville, TN?",
      a: "Yes. Every weekly lawn service includes crisp vertical concrete edging along driveways and walkways, and our landscaping crew also carves clean spade-trench borders around flower beds and tree rings across Collierville (38017).",
    },
    {
      q: "Can you install fresh dark mulch and weed barriers for Collierville properties?",
      a: "Yes. We clear old weeds, cut fresh bed edges, lay commercial weed barrier fabric where needed, and install double-shredded dark hardwood mulch, black mulch, or pine straw cleanly around ornamentals.",
    },
    {
      q: "Do you handle gravel driveway repair and grading on larger Collierville lots?",
      a: "Yes. For acreage properties along Frank Road, Byhalia Road, and surrounding Collierville estates, we repair washouts and potholes, regrade driveway crowns, and deliver fresh crushed limestone or screened topsoil.",
    },
    {
      q: "Do you also provide commercial office cleaning in Collierville?",
      a: "Yes. We provide recurring office janitorial care, restroom sanitization, floor care, and carpet extraction for Collierville retail suites and professional offices.",
    },
  ],
  nearbyCities: [
    { name: "Germantown, TN", slug: "germantown-tn" },
    { name: "Cordova, TN", slug: "cordova-tn" },
    { name: "Memphis, TN", slug: "memphis-tn" },
    { name: "Olive Branch, MS", slug: "olive-branch-ms" },
    { name: "Horn Lake, MS (HQ)", slug: "horn-lake-ms" },
  ],
};

function ColliervillePage() {
  const schemas = buildCityServiceSchema({
    cityName: cityData.cityName,
    stateCode: cityData.stateCode,
    countyName: cityData.countyName,
    zipCodes: cityData.zipCodes,
    path: "/service-areas/collierville-tn",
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

export const Route = createFileRoute("/service-areas/collierville-tn")({
  head: () =>
    buildPageHead({
      title: "Landscaping & Lawn Edging Collierville TN | Brown Lawn Care",
      description:
        "Precision lawn edging, bed edging, hardwood mulch, weekly mowing & gravel driveway repair in Collierville, TN (38017). Free 24-hr quotes: (662) 571-1048.",
      path: "/service-areas/collierville-tn",
    }),
  component: ColliervillePage,
});
