import { getListingId, getListingSlug } from "@/data/listingSlugs.mjs";

export async function generateMetadata({ params }) {
  const { id: param } = await params;
  const id = getListingId("services", param);
  return {
    alternates: {
      canonical: `https://www.unlockstartup.com/services/${getListingSlug("services", id) || id}`,
    },
  };
}

export default function Layout({ children }) {
  return children;
}
