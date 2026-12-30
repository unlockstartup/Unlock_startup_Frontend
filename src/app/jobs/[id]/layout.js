import { getListingId, getListingSlug } from "@/data/listingSlugs.mjs";

export async function generateMetadata({ params }) {
  const { id: param } = await params;
  const id = getListingId("jobs", param);
  return {
    alternates: {
      canonical: `https://www.unlockstartup.com/jobs/${getListingSlug("jobs", id) || id}`,
    },
  };
}

export default function Layout({ children }) {
  return children;
}
