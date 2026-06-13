import type { MetadataRoute } from "next";
import { getBlogPosts, getServices } from "@/lib/db";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://dinginzihin.vercel.app";
  const now = new Date();

  const staticPages = [
    "",
    "/hakkimda",
    "/hizmetler",
    "/randevu",
    "/blog",
    "/sss",
    "/iletisim",
    "/gizlilik",
    "/kvkk",
  ].map((p) => ({
    url: `${base}${p}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: p === "" ? 1 : 0.8,
  }));

  const services = getServices().map((s) => ({
    url: `${base}/hizmetler#${s.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const posts = getBlogPosts().map((p) => ({
    url: `${base}/blog/${p.slug}`,
    lastModified: new Date(p.published_at),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...staticPages, ...services, ...posts];
}
