import type { MetadataRoute } from "next";
import { connectDB } from "@/lib/db";
import Boat from "@/models/Boat";
import { SEO_PAGES } from "@/lib/seo-pages";
import { absoluteUrl } from "@/lib/seo";

export const dynamic = "force-dynamic";

interface BoatStub {
  slug: string;
  updatedAt?: Date | string;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const fallbackDate = new Date("2026-12-03T00:00:00.000Z");

  const staticPages: MetadataRoute.Sitemap = [
    {
      url: absoluteUrl("/"),
      lastModified: fallbackDate,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: absoluteUrl("/houseboats"),
      lastModified: fallbackDate,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    ...SEO_PAGES.map((p) => {
      const cleanSlug = p.slug.replace(/^\/+/, "");
      return {
        url: absoluteUrl(`/${cleanSlug}`),
        lastModified: fallbackDate,
        changeFrequency: "monthly" as const,
        priority: 0.8,
      };
    }),
    {
      url: absoluteUrl("/gallery"),
      lastModified: fallbackDate,
      changeFrequency: "weekly",
      priority: 0.6,
    },
    {
      url: absoluteUrl("/about-us"),
      lastModified: fallbackDate,
      changeFrequency: "yearly",
      priority: 0.5,
    },
    {
      url: absoluteUrl("/contact-us"),
      lastModified: fallbackDate,
      changeFrequency: "yearly",
      priority: 0.6,
    },
  ];

  try {
    await connectDB();
    const boats = (await Boat.find({ active: true })
      .select("slug updatedAt")
      .lean()) as unknown as BoatStub[];

    const boatPages: MetadataRoute.Sitemap = boats
      .filter((b) => Boolean(b.slug))
      .map((b) => ({
        url: absoluteUrl(`/houseboats/${b.slug.replace(/^\/+/, "")}`),
        lastModified: b.updatedAt ? new Date(b.updatedAt) : fallbackDate,
        changeFrequency: "monthly" as const,
        priority: 0.7,
      }));

    return [...staticPages, ...boatPages];
  } catch {
    return staticPages;
  }
}