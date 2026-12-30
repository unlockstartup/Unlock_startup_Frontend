import { listingSlugs } from "./src/data/listingSlugs.mjs";

/** @type {import('next').NextConfig} */
const nextConfig = {
 images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**', 
      },
],
  },
  // Old /jobs/<_id>, /services/<_id> and /events/<_id> URLs -> new slug URLs
  async redirects() {
    return Object.entries(listingSlugs).flatMap(([type, slugs]) =>
      Object.entries(slugs).map(([id, slug]) => ({
        source: `/${type}/${id}`,
        destination: `/${type}/${slug}`,
        permanent: true,
      }))
    );
  },
};

export default nextConfig;
