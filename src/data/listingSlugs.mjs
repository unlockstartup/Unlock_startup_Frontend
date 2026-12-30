// SEO-friendly URLs requested by the client: listing _id -> URL slug.
// Listings that are not in this map keep their _id in the URL.
export const listingSlugs = {
  jobs: {
    "6a986d221001c671806d78b9": "digital-marketing",
    "6ad37e0400660733ca01f0ba": "seo-developers",
  },
  services: {
    "6a9ba14c00660733ca017c33": "professional-and-legal-advisor-services",
    "6acf624c00660733ca01ccf1": "digital-marketing",
    "6ad3794a00660733ca01ef21": "mlm-software-development",
    "6ad37af800660733ca01efb1": "website-development-services",
    "6ae0577c00660733ca020db1": "custom-software-development",
    "6aec806c0a5b42029b940209": "software-development",
    "6b0eaaab33ba17d6f8e85231": "digital-marketing-service",
    "6af6f6a423739c3269d17971": "professional-website-designing",
  },
  events: {
    "6b1ce2e62741c1f11c1956d2": "jimex-2027",
  },
};

// _id -> slug (undefined when the listing has no custom URL)
export const getListingSlug = (type, id) => listingSlugs[type]?.[id];

// URL param (slug or _id) -> _id
export const getListingId = (type, param) =>
  Object.keys(listingSlugs[type] || {}).find(
    (id) => listingSlugs[type][id] === param
  ) || param;
