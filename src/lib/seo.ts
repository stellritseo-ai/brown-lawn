export const SITE_URL = "https://www.brownlawncarecleaningservicellc.com";
export const BUSINESS_NAME = "Brown Lawn Care & Cleaning Service, LLC";
export const BUSINESS_SHORT_NAME = "Brown Lawn Care";
export const BUSINESS_PHONE_DISPLAY = "(662) 571-1048";
export const BUSINESS_PHONE_E164 = "+16625711048";
export const BUSINESS_EMAIL = "royleebrown@ymail.com";
export const BBB_PROFILE_URL =
  "https://www.bbb.org/us/ms/horn-lake/profile/lawn-care/brown-lawn-care-cleaning-service-llc-0543-44186181";
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.jpg`;
export const ORG_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export const REAL_POSTAL_ADDRESS = {
  "@type": "PostalAddress",
  streetAddress: "Alden Lake Dr W",
  addressLocality: "Horn Lake",
  addressRegion: "MS",
  postalCode: "38637",
  addressCountry: "US",
} as const;

export const OPENING_HOURS_SPEC = [
  {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    opens: "10:00",
    closes: "19:00",
  },
  {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Saturday"],
    opens: "15:00",
    closes: "20:00",
  },
] as const;

export const VERIFIED_SERVICE_AREAS = [
  { name: "Horn Lake, MS", slug: "horn-lake-ms", state: "MS", county: "DeSoto County" },
  { name: "Southaven, MS", slug: "southaven-ms", state: "MS", county: "DeSoto County" },
  { name: "Olive Branch, MS", slug: "olive-branch-ms", state: "MS", county: "DeSoto County" },
  { name: "Hernando, MS", slug: "hernando-ms", state: "MS", county: "DeSoto County" },
  { name: "Walls, MS", slug: "walls-ms", state: "MS", county: "DeSoto County" },
  { name: "Nesbit, MS", slug: "nesbit-ms", state: "MS", county: "DeSoto County" },
  { name: "Memphis, TN", slug: "memphis-tn", state: "TN", county: "Shelby County" },
  { name: "Collierville, TN", slug: "collierville-tn", state: "TN", county: "Shelby County" },
  { name: "Germantown, TN", slug: "germantown-tn", state: "TN", county: "Shelby County" },
  { name: "Cordova, TN", slug: "cordova-tn", state: "TN", county: "Shelby County" },
  { name: "West Memphis, AR", slug: "west-memphis-ar", state: "AR", county: "Crittenden County" },
] as const;

export interface PageHeadOptions {
  title: string;
  description: string;
  path: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  noindex?: boolean;
}

export function buildCanonicalUrl(path: string): string {
  if (!path || path === "/") return `${SITE_URL}/`;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${normalized.replace(/\/+$/, "")}`;
}

export function buildPageHead({
  title,
  description,
  path,
  ogTitle,
  ogDescription,
  ogImage = DEFAULT_OG_IMAGE,
  noindex = false,
}: PageHeadOptions) {
  const canonicalUrl = buildCanonicalUrl(path);
  const socialTitle = ogTitle || title;
  const socialDescription = ogDescription || description;

  return {
    meta: [
      { title },
      { name: "description", content: description },
      { name: "robots", content: noindex ? "noindex, nofollow" : "index, follow" },
      { property: "og:title", content: socialTitle },
      { property: "og:description", content: socialDescription },
      { property: "og:url", content: canonicalUrl },
      { property: "og:type", content: "website" },
      { property: "og:image", content: ogImage },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:site_name", content: BUSINESS_NAME },
      { property: "og:locale", content: "en_US" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: socialTitle },
      { name: "twitter:description", content: socialDescription },
      { name: "twitter:image", content: ogImage },
    ],
    links: noindex ? [] : [{ rel: "canonical", href: canonicalUrl }],
  };
}

export function buildLocalBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "HomeAndConstructionBusiness"],
    "@id": ORG_ID,
    name: BUSINESS_NAME,
    alternateName: BUSINESS_SHORT_NAME,
    description:
      "Family-owned lawn care, commercial groundskeeping, landscaping, tree and brush removal, gravel driveway repair, and commercial/residential cleaning headquartered in Horn Lake, MS and serving DeSoto County, Memphis, Germantown, Collierville, and surrounding communities.",
    image: DEFAULT_OG_IMAGE,
    logo: `${SITE_URL}/android-chrome-512x512.png`,
    url: `${SITE_URL}/`,
    telephone: BUSINESS_PHONE_E164,
    email: BUSINESS_EMAIL,
    priceRange: "$$",
    founder: {
      "@type": "Person",
      name: "Roy Lee Brown",
    },
    address: REAL_POSTAL_ADDRESS,
    sameAs: [BBB_PROFILE_URL],
    areaServed: VERIFIED_SERVICE_AREAS.map((area) => ({
      "@type": "City",
      name: area.name,
    })),
    knowsLanguage: ["English", "Spanish"],
    openingHoursSpecification: OPENING_HOURS_SPEC,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Lawn Care, Landscaping & Cleaning Services",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Lawn Mowing & Maintenance",
            url: `${SITE_URL}/services/lawn-mowing`,
            description:
              "Weekly and bi-weekly residential lawn mowing, edging, string trimming, striping, and commercial grounds maintenance in Horn Lake, MS and the Memphis metro area.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Landscaping & Design",
            url: `${SITE_URL}/services/landscaping`,
            description:
              "Landscape design, dark hardwood mulch installation, flower bed edging, weed barrier installation, and shrub trimming.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Tree & Brush Removal",
            url: `${SITE_URL}/services/tree-brush-removal`,
            description:
              "Safe tree cutting, small tree trimming, overgrown brush clearing, land clearing, and storm damage debris removal.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Gravel & Dirt Work",
            url: `${SITE_URL}/services/gravel-dirt-work`,
            description:
              "Gravel driveway installation and repair, regrading, topsoil and fill dirt delivery, and drainage trenching.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Office & Commercial Cleaning",
            url: `${SITE_URL}/services/office-commercial-cleaning`,
            description:
              "Scheduled commercial janitorial services, office cleaning, medical clinic sanitization, floor care, and carpet extraction.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Residential & Warehouse Cleaning",
            url: `${SITE_URL}/services/residential-wire-house-cleaning`,
            description:
              "Residential deep cleaning, move-in/move-out cleaning, and industrial warehouse & barn pressure washing.",
          },
        },
      ],
    },
  };
}

export function buildWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: BUSINESS_NAME,
    alternateName: BUSINESS_SHORT_NAME,
    url: `${SITE_URL}/`,
    publisher: { "@id": ORG_ID },
  };
}

export function buildBreadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: buildCanonicalUrl(item.path),
    })),
  };
}

export function buildServiceSchema({
  name,
  serviceType,
  description,
  path,
  areaServed = VERIFIED_SERVICE_AREAS.map((a) => a.name),
}: {
  name: string;
  serviceType: string;
  description: string;
  path: string;
  areaServed?: string[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    serviceType,
    url: buildCanonicalUrl(path),
    description,
    provider: {
      "@type": "HomeAndConstructionBusiness",
      "@id": ORG_ID,
      name: BUSINESS_NAME,
      telephone: BUSINESS_PHONE_E164,
      email: BUSINESS_EMAIL,
      url: `${SITE_URL}/`,
      address: REAL_POSTAL_ADDRESS,
    },
    areaServed: areaServed.map((city) => ({
      "@type": "City",
      name: city,
    })),
  };
}

export function buildCityServiceSchema({
  cityName,
  stateCode,
  countyName,
  zipCodes,
  path,
  description,
  isHQ = false,
}: {
  cityName: string;
  stateCode: string;
  countyName: string;
  zipCodes: string[];
  path: string;
  description: string;
  isHQ?: boolean;
}) {
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `Lawn Care, Landscaping & Cleaning Services in ${cityName}, ${stateCode}`,
    serviceType: "Lawn Care, Landscaping, Tree Removal & Cleaning",
    url: buildCanonicalUrl(path),
    description,
    provider: {
      "@type": "HomeAndConstructionBusiness",
      "@id": ORG_ID,
      name: BUSINESS_NAME,
      telephone: BUSINESS_PHONE_E164,
      email: BUSINESS_EMAIL,
      url: `${SITE_URL}/`,
      address: REAL_POSTAL_ADDRESS,
      sameAs: [BBB_PROFILE_URL],
    },
    areaServed: [
      {
        "@type": "City",
        name: `${cityName}, ${stateCode}`,
      },
      {
        "@type": "AdministrativeArea",
        name: `${countyName}, ${stateCode}`,
      },
      ...zipCodes.map((postalCode) => ({
        "@type": "PostalAddress",
        addressLocality: cityName,
        addressRegion: stateCode,
        postalCode,
        addressCountry: "US",
      })),
    ],
  };

  if (isHQ) {
    return [buildLocalBusinessSchema(), serviceSchema];
  }

  return [serviceSchema];
}

export function buildFaqSchema(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.a,
      },
    })),
  };
}
