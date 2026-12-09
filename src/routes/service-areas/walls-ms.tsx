import { createFileRoute } from "@tanstack/react-router";
import { CityPageTemplate } from "@/components/site/CityPageTemplate";
import { buildCityServiceSchema, buildPageHead } from "@/lib/seo";
import wallsMow from "@/assets/gallery/horn-lake-residential-grass-cutting.webp";
import wallsBrush from "@/assets/gallery/hernando-heavy-brush-clearing.webp";
import wallsGravel from "@/assets/gallery/olive-branch-gravel-driveway-grading.webp";

const cityData = {
  cityName: "Walls",
  stateCode: "MS",
  countyName: "DeSoto County",
  zipCodes: ["38680"],
  distanceFromHQ: "5 miles",
  isHQ: false,
  heroTitlePrefix: "Lawn Care, Brush Clearing & Gravel Driveway Services in ",
  introDescription:
    "Just 5 miles west of our Horn Lake headquarters along Highway 61 and Goodman Road West, Walls features rural Delta homesteads, agricultural structures, and growing residential subdivisions. Brown Lawn Care & Cleaning Service, LLC serves 38680 with weekly lawn mowing, ditch and brush clearing, gravel driveway repair, and barn/warehouse cleaning.",
  featuredSection: {
    badge: "5 Miles From Horn Lake HQ · Western DeSoto County",
    heading: "Rural Property Lawn Care, Brush Clearing & Barn Cleaning in Walls, MS",
    body: "Rich Delta soils along Highway 61 and Starlanding Road fuel fast-growing grass and thick perimeter brush. Our local crew keeps Walls residences, long gravel lanes, ditches, and farm buildings clean, graded, and well-maintained.",
    highlights: [
      "Weekly & bi-weekly residential and large-lot lawn mowing in 38680",
      "Heavy-duty brush cutting, briar clearing & ditch/fence-line cleanup",
      "Gravel driveway grading, pothole repair & fill dirt / topsoil delivery",
      "Storm tree limb removal with rapid business-hours dispatch from Horn Lake",
      "Barn, equipment shed & warehouse pressure washing and sanitization",
    ],
    ctaLabel: "Explore Residential & Warehouse Cleaning",
    ctaHref: "/services/residential-wire-house-cleaning",
  },
  localLandmarks: [
    "Town of Walls Municipal area",
    "Highway 61 Delta corridor",
    "Delta View & Lake Cormorant rural edges",
    "Starlanding Road residential subdivisions",
  ],
  keyRoadways: [
    "US Route 61 (Blues Highway)",
    "MS-302 (Goodman Road West)",
    "Starlanding Road",
    "Delta View Road",
  ],
  turfAndClimateNotes:
    "Walls properties sit on fertile Delta soils that encourage rapid summer grass and weed growth. High-lift mower blades, consistent perimeter string trimming, and seasonal brush clearing keep both subdivision lawns and large rural lots accessible and sharp.",
  localProjects: [
    {
      img: wallsMow,
      title: "Residential Grass Cutting & Perimeter Trimming",
      service: "Lawn Mowing",
      alt: "Residential grass cutting and perimeter trimming serving Walls, MS",
    },
    {
      img: wallsBrush,
      title: "Heavy Brush & Briar Clearing",
      service: "Brush Removal",
      alt: "Heavy brush and overgrown lot clearing serving Walls, MS",
    },
    {
      img: wallsGravel,
      title: "Gravel Driveway Repair & Regrading",
      service: "Gravel & Dirt Work",
      alt: "Gravel driveway grading and pothole repair serving Walls, MS",
    },
  ],
  faqs: [
    {
      q: "Do you service homes and agricultural properties along Hwy 61 in Walls, MS?",
      a: "Yes. Being just 5 miles away in Horn Lake, we regularly serve residential neighborhoods, farm residences, and small businesses along Highway 61, Goodman Road West, and Starlanding Road.",
    },
    {
      q: "Can you repair gravel driveways and clear overgrown brush in Walls?",
      a: "Yes. We grade gravel driveways, deliver crushed stone and fill dirt, clear thick briars and fence lines, and haul away fallen storm limbs across Walls (38680).",
    },
    {
      q: "Do you pressure wash barns and storage warehouses in Walls?",
      a: "Yes. Our high-pressure washing crew cleans agricultural barns, concrete pads, equipment rooms, and storage warehouses.",
    },
  ],
  nearbyCities: [
    { name: "Horn Lake, MS (HQ)", slug: "horn-lake-ms" },
    { name: "Southaven, MS", slug: "southaven-ms" },
    { name: "Hernando, MS", slug: "hernando-ms" },
    { name: "Memphis, TN", slug: "memphis-tn" },
    { name: "West Memphis, AR", slug: "west-memphis-ar" },
  ],
};

function WallsPage() {
  const schemas = buildCityServiceSchema({
    cityName: cityData.cityName,
    stateCode: cityData.stateCode,
    countyName: cityData.countyName,
    zipCodes: cityData.zipCodes,
    path: "/service-areas/walls-ms",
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

export const Route = createFileRoute("/service-areas/walls-ms")({
  head: () =>
    buildPageHead({
      title: "Lawn Care, Brush & Gravel Walls MS | Brown Lawn Care",
      description:
        "Weekly lawn mowing, brush clearing, gravel driveway repair, tree removal & barn cleaning in Walls, MS (38680). 5 miles from Horn Lake HQ. Call (662) 571-1048.",
      path: "/service-areas/walls-ms",
    }),
  component: WallsPage,
});
