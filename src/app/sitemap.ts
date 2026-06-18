import type { MetadataRoute } from "next";

const BASE_URL = "https://thinzar-aung-win.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    { path: "/", priority: 1.0, changeFrequency: "monthly" as const },
    { path: "/about", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/research", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/projects", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/teaching", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/journey", priority: 0.7, changeFrequency: "monthly" as const },
    { path: "/skills", priority: 0.7, changeFrequency: "monthly" as const },
    { path: "/awards", priority: 0.7, changeFrequency: "monthly" as const },
    { path: "/contact", priority: 0.8, changeFrequency: "yearly" as const },
  ];

  return routes.map((route) => ({
    url: `${BASE_URL}${route.path}`,
    lastModified: new Date(),
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
