import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";
import { POSTS } from "@/lib/posts";
import { LOCALITIES } from "@/lib/localities-content";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE.url;
  const now = new Date("2026-12-06");

  const staticPages: MetadataRoute.Sitemap = [
    { url: base, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/paket`, lastModified: now, changeFrequency: "weekly", priority: 0.95 },
    { url: `${base}/paket/fiber`, lastModified: now, changeFrequency: "weekly", priority: 0.95 },
    { url: `${base}/paket/lite`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/paket/biz`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/coverage`, lastModified: now, changeFrequency: "monthly", priority: 0.95 },
    { url: `${base}/rumah`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/bisnis`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/cara-berlangganan`, lastModified: now, changeFrequency: "monthly", priority: 0.85 },
    { url: `${base}/faq`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/tentang`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/kontak`, lastModified: now, changeFrequency: "monthly", priority: 0.75 },
    { url: `${base}/artikel`, lastModified: now, changeFrequency: "weekly", priority: 0.85 },
    { url: `${base}/internet-rumah-garut`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/kebijakan-privasi`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
  ];

  const articles: MetadataRoute.Sitemap = POSTS.map((p) => ({
    url: `${base}/artikel/${p.slug}`,
    lastModified: new Date(p.date),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const localities: MetadataRoute.Sitemap = LOCALITIES.map((l) => ({
    url: `${base}/internet-rumah-${l.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  return [...staticPages, ...articles, ...localities];
}
