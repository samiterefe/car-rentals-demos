import type { MetadataRoute } from "next";
import { siteUrl } from "@/config/brand";
import { mainNav } from "@/data/navigation";
import { sortedVehicles } from "@/lib/fleet";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = mainNav.map((item) => ({
    url: `${siteUrl}${item.href === "/" ? "" : item.href}`,
    changeFrequency: "monthly" as const,
    priority: item.href === "/" ? 1 : 0.8,
  }));
  const vehicles = sortedVehicles.map((v) => ({
    url: `${siteUrl}/fleet/${v.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));
  return [...pages, ...vehicles];
}
