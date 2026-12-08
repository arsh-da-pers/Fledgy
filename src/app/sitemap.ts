import type { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/blog";
import { cvFormats } from "@/content/cvFormats";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://fledgy.guide";

  const staticEntries = [
    "",
    "/essay",
    "/cv",
    "/cv-builder",
    "/careers",
    "/journey/start",
    "/mentors",
    "/personal-statement-checker",
    "/cv-checker",
    "/sop-checker",
    "/cv-maker-for-students",
    "/career-test",
    "/cv-format",
    ...cvFormats.map((c) => `/cv-format/${c.slug}`),
    "/blog",
  ].map(
    (route) => ({
      url: `${base}${route}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: route === "" ? 1 : 0.8,
    })
  );

  const postEntries = getAllPosts().map((post) => ({
    url: `${base}/blog/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...staticEntries, ...postEntries];
}
