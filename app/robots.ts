import type { MetadataRoute } from "next";

// TODO: Update this to your deployed domain
const BASE_URL = "https://ameghts.dev"; // TODO: update once deployed

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${BASE_URL}/sitemap.xml`,
  };
}
