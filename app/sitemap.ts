import type { MetadataRoute } from "next";
import { getArtefacts, getCollections, getExhibitions, getStories } from "@/lib/content";
import { site } from "@/lib/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const url = (path: string) => `${site.url}${path}`;
  const staticRoutes = ["", "/discover", "/exhibitions", "/collections", "/stories", "/about", "/visit"].map(
    (path) => ({
      url: url(path || "/"),
      changeFrequency: "weekly" as const,
      priority: path === "" ? 1 : 0.8,
    }),
  );

  return [
    ...staticRoutes,
    ...getExhibitions().map((e) => ({
      url: url(`/exhibitions/${e.slug}`),
      changeFrequency: "monthly" as const,
      priority: e.status === "past" ? 0.4 : 0.7,
    })),
    ...getCollections().map((c) => ({
      url: url(`/collections/${c.slug}`),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...getArtefacts().map((a) => ({
      url: url(`/artefacts/${a.slug}`),
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
    ...getStories().map((s) => ({
      url: url(`/stories/${s.slug}`),
      lastModified: s.date,
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
  ];
}
