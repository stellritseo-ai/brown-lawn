import { createFileRoute } from "@tanstack/react-router";
import { CityPageTemplate } from "@/components/site/CityPageTemplate";
import { buildCityServiceSchema, buildPageHead } from "@/lib/seo";
import nesbitLawn from "@/assets/gallery/nesbit-residential-lawn-overhaul.webp";
import nesbitBarn from "@/assets/gallery/nesbit-warehouse-agricultural-cleaning.webp";
import nesbitGravel from "@/assets/gallery/olive-branch-gravel-driveway-grading.webp";

const cityData = {
  cityName: "Nesbit",
  stateCode: "MS",
  countyName: "DeSoto County",
  zipCodes: ["38651"],
  distanceFromHQ: "7 miles",
  isHQ: false,
  heroTitlePrefix: "Lawn Care, Gravel Driveways & Property Care in ",
  introDescription:
    "Situated 7 miles from our Horn Lake headquarters between Southaven and Hernando, Nesbit features peaceful acreage homesteads, wooded residential lots, and agricultural outbuildings along Highway 51 and Pleasant Hill Road. Brown Lawn Care & Cleaning Service, LLC serves 38651 with weekly mowing, gravel driveway installation, tree clearing, and residential/barn cleaning.",
  featuredSection: {
    badge: "7 Miles From Horn Lake HQ · Central DeSoto County",
    heading: "Acreage Lawn Care, Gravel Driveways & Barn Cleaning in Nesbit, MS",
    body: "Nesbit homeowners appreciate a local, dependable family crew that can handle both finely mowed residential lawns and heavy-duty outdoor maintenance like long gravel lanes, storm limb removal, and barn pressure washing.",
    highlights: [
      "Weekly & bi-weekly mowing, edging & trimming for large Nesbit yards",
      "Gravel driveway installation, pothole repair & compacted limestone grading",
      "Small tree cutting, branch trimming & storm debris haul-off",
      "Move-in/move-out house deep cleaning & agricultural barn power washing",
    ],
    ctaLabel: "Explore Gravel & Dirt Work",
    ctaHref: "/services/gravel-dirt-work",
  },
  localLandmarks: [
    "Pleasant Hill Road Corridor",
    "Nesbit Water Association area",
    "Scenic rural homesteads along Hwy 51",
    "I-55 Nesbit Overpass area",
  ],
  keyRoadways: [
    "US Highway 51",
    "Pleasant Hill Road",
    "Interstate 55 Corridor",
    "Church Road East",
  ],
  turfAndClimateNotes:
    "Nesbit's rolling terrain and mature trees create mixed sun-and-shade lawns that benefit from proper deck-height control (preventing scalping on ridges) and thorough autumn leaf cleanup.",
  localProjects: [
    {
      img: nesbitLawn,
      title: "Residential Property Lawn Overhaul in Nesbit, MS",
      service: "Lawn Care",
      alt: "Residential lawn mowing and yard overhaul in Nesbit, MS",
    },
    {
      img: nesbitBarn,
      title: "Warehouse & Agricultural Facility Cleaning in Nesbit",
      service: "Warehouse Cleaning",
      alt: "Agricultural barn and warehouse pressure washing in Nesbit, MS",
    },
    {
      img: nesbitGravel,
      title: "Gravel Driveway Installation & Compaction",
      service: "Gravel Work",
      alt: "Compacted gravel driveway installation and grading serving Nesbit, MS",
    },
  ],
  localTestimonials: [
    {
      text: "Fantastic gravel driveway installation. Level, compacted perfectly, and it looks beautiful. They even hauled away all the old material without being asked. No mess, no hassle. Will definitely use again.",
      name: "Mike D.",
      role: "Homeowner · Nesbit, MS",
      service: "Gravel Work",
    },
  ],
  faqs: [
    {
      q: "Do you service multi-acre lots and private gravel driveways in Nesbit, MS?",
      a: "Yes. We regularly mow multi-acre yards, trim fence lines, regrade long gravel driveways, and deliver fresh crushed limestone or screened topsoil across Nesbit (38651).",
    },
    {
      q: "Can you set up recurring weekly lawn mowing in Nesbit?",
      a: "Yes. Our weekly and bi-weekly routes through Nesbit include precision mowing, string trimming, crisp edging, and hard-surface blower cleanup.",
    },
    {
      q: "Do you clean barns and homes in Nesbit?",
      a: "Yes. We provide residential deep cleaning as well as high-pressure washing and sanitization for barns, workshops, and storage sheds.",
    },
  ],
  nearbyCities: [
    { name: "Horn Lake, MS (HQ)", slug: "horn-lake-ms" },
    { name: "Southaven, MS", slug: "southaven-ms" },
    { name: "Hernando, MS", slug: "hernando-ms" },
    { name: "Olive Branch, MS", slug: "olive-branch-ms" },
    { name: "Walls, MS", slug: "walls-ms" },
  ],
};

function NesbitPage() {
  const schemas = buildCityServiceSchema({
    cityName: cityData.cityName,
    stateCode: cityData.stateCode,
    countyName: cityData.countyName,
    zipCodes: cityData.zipCodes,
    path: "/service-areas/nesbit-ms",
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

export const Route = createFileRoute("/service-areas/nesbit-ms")({
  head: () =>
    buildPageHead({
      title: "Lawn Care & Gravel Driveways Nesbit MS | Brown Lawn Care",
      description:
        "Weekly lawn mowing, gravel driveway installation & repair, landscaping, tree trimming & barn cleaning in Nesbit, MS (38651). Call (662) 571-1048.",
      path: "/service-areas/nesbit-ms",
    }),
  component: NesbitPage,
});
