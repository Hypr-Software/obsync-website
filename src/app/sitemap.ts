import type { MetadataRoute } from "next";

import { posts } from "@/features/blog/posts";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = ["", "/blog", "/contact", "/terms", "/privacy"];
  return [
    ...staticPaths.map(path => ({ url: `${site.url}${path}` })),
    ...posts.map(post => ({
      url: `${site.url}/blog/${post.slug}`,
      lastModified: post.publishedAt,
    })),
  ];
}
