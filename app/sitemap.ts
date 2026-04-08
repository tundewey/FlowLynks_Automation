import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/site";

const paths = [
  "/",
  "/services",
  "/process",
  "/work",
  "/about",
  "/faq",
  "/contact",
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return paths.map((path) => ({
    url: absoluteUrl(path),
    lastModified: now,
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : 0.75,
  }));
}
