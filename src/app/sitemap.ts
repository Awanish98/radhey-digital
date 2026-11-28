import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://radheydigital.com";
  const now = new Date();

  const routes = [
    { path: "", priority: 1.0, freq: "daily" as const },
    { path: "/services/google-business-profile", priority: 0.95, freq: "weekly" as const },
    { path: "/services", priority: 0.9, freq: "weekly" as const },
    { path: "/services/website-development", priority: 0.85, freq: "weekly" as const },
    { path: "/services/whatsapp-automation", priority: 0.85, freq: "weekly" as const },
    { path: "/local-seo", priority: 0.85, freq: "weekly" as const },
    { path: "/pricing", priority: 0.8, freq: "weekly" as const },
    { path: "/portfolio", priority: 0.8, freq: "weekly" as const },
    { path: "/about", priority: 0.75, freq: "monthly" as const },
    { path: "/blog", priority: 0.8, freq: "weekly" as const },
    { path: "/contact", priority: 0.9, freq: "monthly" as const },
  ];

  return routes.map((r) => ({
    url: `${baseUrl}${r.path}`,
    lastModified: now,
    changeFrequency: r.freq,
    priority: r.priority,
  }));
}
