import type { MetadataRoute } from "next";
import { PRODUCTS } from "@/data/products";
import { SITE_CONFIG } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/terms",
    "/privacy",
    "/shipping-returns",
    "/skincare-disclaimer",
  ].map((route) => ({
    url: `${SITE_CONFIG.url}${route}`,
    lastModified: new Date("2026-12-14"),
    changeFrequency: route === "" ? ("weekly" as const) : ("monthly" as const),
    priority: route === "" ? 1.0 : 0.5,
  }));

  const productRoutes = PRODUCTS.map((product) => ({
    url: `${SITE_CONFIG.url}/products/${product.slug}`,
    lastModified: new Date("2026-12-14"),
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  return [...staticRoutes, ...productRoutes];
}
