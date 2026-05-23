import type { MetadataRoute } from "next";

// TODO: Update this to your deployed domain
const BASE_URL = "https://ameghts.dev"; // TODO: update once deployed

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: BASE_URL,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
