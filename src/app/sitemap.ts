import type { MetadataRoute } from "next";
import { getPublishedPosts } from "@/lib/posts";
import { SITE_URL, projects } from "@/lib/site";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = (await getPublishedPosts()) ?? [];
  return [
    { url: SITE_URL, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE_URL}/blogs`, changeFrequency: "weekly", priority: 0.8 },
    ...["services", "about", "pricing"].map((path) => ({ url: `${SITE_URL}/${path}`, changeFrequency: "monthly" as const, priority: 0.7 })),
    ...projects.map((project) => ({ url: `${SITE_URL}/work/${project.slug}`, changeFrequency: "monthly" as const, priority: 0.7 })),
    ...posts.map((post) => ({ url: `${SITE_URL}/blogs/${post.slug}`, lastModified: post.created_at ?? undefined, changeFrequency: "monthly" as const, priority: 0.6 })),
  ];
}
