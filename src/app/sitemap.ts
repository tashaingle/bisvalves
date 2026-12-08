import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { categories, products } from "@/lib/products";
import { posts } from "@/lib/posts";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticRoutes = [
    "",
    "/products",
    "/capabilities",
    "/about",
    "/technical-resources",
    "/quality",
    "/news",
    "/contact",
  ].map((path) => ({
    url: `${site.url}${path}`,
    lastModified: now,
  }));

  return [
    ...staticRoutes,
    ...categories.map((c) => ({
      url: `${site.url}/products/${c.slug}`,
      lastModified: now,
    })),
    ...products.map((p) => ({
      url: `${site.url}/products/${p.category}/${p.slug}`,
      lastModified: now,
    })),
    ...posts.map((p) => ({
      url: `${site.url}/news/${p.slug}`,
      lastModified: new Date(p.date),
    })),
  ];
}
