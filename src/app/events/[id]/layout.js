import { getListingId, getListingSlug } from "@/data/listingSlugs.mjs";

export async function generateMetadata({ params }) {
  const { id: param } = await params;
  const id = getListingId("events", param);
  return {
    alternates: {
      canonical: `https://www.unlockstartup.com/events/${getListingSlug("events", id) || id}`,
    },
  };
}

export default function Layout({ children }) {
  return children;
}
