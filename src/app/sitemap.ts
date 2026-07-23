import type { MetadataRoute } from "next";
import { agents, neighbourhoods, properties } from "@/data/fixtures";
import { siteConfig } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/buy",
    "/rent",
    "/properties",
    "/agents",
    "/neighbourhoods",
    "/mortgage",
    "/about",
    "/contact",
  ];
  return [
    ...paths.map((path) => ({
      url: `${siteConfig.url}${path}`,
      lastModified: new Date(),
    })),
    ...properties.map((property) => ({
      url: `${siteConfig.url}/properties/${property.slug}`,
      lastModified: new Date(),
    })),
    ...agents.map((agent) => ({
      url: `${siteConfig.url}/agents/${agent.slug}`,
      lastModified: new Date(),
    })),
    ...neighbourhoods.map((item) => ({
      url: `${siteConfig.url}/neighbourhoods/${item.slug}`,
      lastModified: new Date(),
    })),
  ];
}
