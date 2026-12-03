import type { Metadata } from "next";
import { Box, Container } from "@mui/material";
import { connectDB } from "@/lib/db";
import GalleryItem from "@/models/GalleryItem";
import Hero from "@/components/Hero";
import AutoRotatingGalleryGrid from "@/components/AutoRotatingGalleryGrid";
import { plain } from "@/lib/serialize";
import { BASE_KEYWORDS, buildMetadata } from "@/lib/seo";
import type { GalleryItemDTO } from "@/types";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildMetadata({
  title: "Alleppey Houseboat Photo Gallery | Kerala Backwaters",
  description:
    "Photos of luxury, premium, deluxe & normal houseboats (1 to 14 rooms), shikara, kayaking, speed boat & village tours in Alleppey.",
  path: "/gallery",
  keywords: [
    ...BASE_KEYWORDS,
    "alleppey houseboat photos",
    "kerala backwaters pictures",
    "alappuzha houseboat gallery",
    "alleppey kayaking photos",
    "shikara boat ride alleppey photos",
  ],
});

export default async function GalleryPage() {
  let items: GalleryItemDTO[] = [];

  try {
    await connectDB();
    items = plain<GalleryItemDTO[]>(
      await GalleryItem.find().sort({ createdAt: -1 }).limit(200).lean()
    );
  } catch (error) {
    console.warn("Failed to load gallery items:", error);
  }

  return (
    <Box sx={{ bgcolor: "#F8F9FA", color: "#2B3A42", pb: 10 }}>
      {/* Reusable Hero Component */}
      <Hero
        eyebrow="✨ ALLEPPEY MERMAID HOUSEBOATS"
        title="Backwater Photo Gallery"
        subtitle="Explore photos of our luxury, premium, deluxe & normal houseboats (1 to 14 rooms), shikara rides, kayaking, speed boat & village tours in Alleppey."
      />

      <Container maxWidth="xl" component="section" sx={{ pt: { xs: 4, md: 6 } }}>
        <AutoRotatingGalleryGrid items={items} />
      </Container>
    </Box>
  );
}