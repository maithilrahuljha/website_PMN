import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

const routes: Array<{ path: string; priority: number; changeFrequency: "daily" | "weekly" | "monthly" }> = [
  { path: "", priority: 1, changeFrequency: "weekly" },
  { path: "/courses", priority: 0.9, changeFrequency: "weekly" },
  { path: "/contact", priority: 0.8, changeFrequency: "monthly" },
  { path: "/about", priority: 0.7, changeFrequency: "monthly" },
  { path: "/eligibility", priority: 0.7, changeFrequency: "monthly" },
  { path: "/updates", priority: 0.6, changeFrequency: "weekly" },
  { path: "/blogs", priority: 0.6, changeFrequency: "weekly" },
  { path: "/privacy", priority: 0.3, changeFrequency: "yearly" as never },
  { path: "/terms", priority: 0.3, changeFrequency: "yearly" as never },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return routes.map((r) => ({
    url: `${SITE_URL}${r.path}`,
    lastModified,
    changeFrequency: r.changeFrequency,
    priority: r.priority,
    alternates: { languages: { en: `${SITE_URL}${r.path}` } },
  }));
}
