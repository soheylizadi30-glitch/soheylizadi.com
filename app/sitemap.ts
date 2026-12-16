import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";

const baseUrl = "https://soheylizadi.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/a-propos", "/projets", "/experience", "/contact"].map(
    (path) => ({
      url: `${baseUrl}${path}`,
      lastModified: new Date(),
    })
  );

  const projectPages = projects.map((p) => ({
    url: `${baseUrl}/projets/${p.slug}`,
    lastModified: new Date(),
  }));

  return [...pages, ...projectPages];
}