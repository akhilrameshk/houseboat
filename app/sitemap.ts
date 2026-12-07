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
  const now = new Date();

  const staticPages: MetadataRoute.Sitemap = [
    {
      url: absoluteUrl("/"),
      lastModified: now,
      changeFrequency: "daily",
      priority: 1,
    },
    {
      url: absoluteUrl("/houseboats"),
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: absoluteUrl("/services"),
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    ...SEO_PAGES.map((p) => {
      const cleanSlug = p.slug.replace(/^\/+/, "");
      return {
        url: absoluteUrl(`/${cleanSlug}`),
        lastModified: now,
        changeFrequency: "weekly" as const,
        priority: 0.8,
      };
    }),
    {
      url: absoluteUrl("/gallery"),
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.6,
    },
    {
      url: absoluteUrl("/about-us"),
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: absoluteUrl("/contact-us"),
      lastModified: now,
      changeFrequency: "monthly",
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
        lastModified: b.updatedAt ? new Date(b.updatedAt) : now,
        changeFrequency: "weekly" as const,
        priority: 0.7,
      }));

    return [...staticPages, ...boatPages];
  } catch {
    return staticPages;
  }
}