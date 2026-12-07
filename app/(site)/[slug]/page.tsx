import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  Box,
  Button,
  Container,
  Grid,
  Stack,
  Typography,
} from "@mui/material";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";

import { connectDB } from "@/lib/db";
import Boat from "@/models/Boat";
import FaqSection from "@/components/FaqSection";
import JsonLd from "@/components/JsonLd";
import { getSettings } from "@/lib/settings";
import { waLink } from "@/lib/whatsapp";
import { plain } from "@/lib/serialize";
import { buildMetadata } from "@/lib/seo";
import { SEO_PAGE_MAP, SEO_PAGES } from "@/lib/seo-pages";
import type { BoatDTO } from "@/types";

export const dynamic = "force-dynamic";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return SEO_PAGES.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = SEO_PAGE_MAP[slug];

  if (!page) {
    return {
      title: "Page Not Found",
    };
  }

  return buildMetadata({
    title: page.title,
    description: page.description,
    path: `/${page.slug}`,
    keywords: page.keywords,
  });
}

export default async function SeoSlugPage({ params }: PageProps) {
  const { slug } = await params;
  const page = SEO_PAGE_MAP[slug];

  if (!page) {
    notFound();
  }

  const settings = await getSettings();
  let matchingBoats: BoatDTO[] = [];

  if (page.boatType) {
    try {
      await connectDB();
      const rawType = page.boatType.trim().toLowerCase();
      matchingBoats = await Boat.find({
        active: true,
        type: { $regex: new RegExp(`^${rawType}$`, "i") },
      })
        .sort({ featured: -1, sortOrder: 1, createdAt: -1 })
        .limit(12)
        .lean()
        .then((r) => plain<BoatDTO[]>(r));
    } catch (err) {
      console.warn("Failed to load boats for SEO page:", err);
    }
  }

  const whatsapp = settings.whatsappNumber || "919846507716";
  const ctaWaLink = waLink(
    whatsapp,
    `Hello Alleppey Mermaid Houseboats! ${page.cta} (${page.h1}).`
  );

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: page.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.a,
      },
    })),
  };

  return (
    <Box sx={{ bgcolor: "#FAF7F2", color: "#162623", py: { xs: 5, md: 8 } }}>
      <JsonLd data={faqSchema} />

      <Container maxWidth="lg">
        {/* Header & Intro */}
        <Box sx={{ maxWidth: 820, mb: 5 }}>
          <Typography
            component="h1"
            sx={{
              fontFamily: "serif",
              fontSize: { xs: 30, md: 44 },
              fontWeight: 700,
              lineHeight: 1.18,
              mb: 2,
              color: "#162623",
            }}
          >
            {page.h1}
          </Typography>
          <Typography sx={{ fontSize: 16.5, lineHeight: 1.75, color: "#3F4E4B" }}>
            {page.intro}
          </Typography>
        </Box>

        {/* Sections & Highlights */}
        <Grid container spacing={4} sx={{ mb: 6 }}>
          <Grid size={{ xs: 12, md: 8 }}>
            <Stack spacing={3.5}>
              {page.sections.map((sec) => (
                <Box
                  key={sec.h}
                  sx={{
                    bgcolor: "#FFFFFF",
                    border: "1px solid rgba(22, 38, 35, 0.09)",
                    borderRadius: 3.5,
                    p: { xs: 3, md: 3.5 },
                  }}
                >
                  <Typography
                    component="h2"
                    sx={{
                      fontFamily: "serif",
                      fontSize: { xs: 21, md: 25 },
                      fontWeight: 700,
                      mb: 1.25,
                      color: "#162623",
                    }}
                  >
                    {sec.h}
                  </Typography>
                  <Typography sx={{ fontSize: 15.5, lineHeight: 1.7, color: "#4A5855" }}>
                    {sec.p}
                  </Typography>
                </Box>
              ))}
            </Stack>
          </Grid>

          <Grid size={{ xs: 12, md: 4 }}>
            <Box
              sx={{
                bgcolor: "#F2ECE1",
                border: "1px solid rgba(180, 131, 52, 0.4)",
                borderRadius: 3.5,
                p: 3,
              }}
            >
              <Typography
                component="h2"
                sx={{
                  fontFamily: "serif",
                  fontSize: 21,
                  fontWeight: 700,
                  mb: 2,
                  color: "#162623",
                }}
              >
                Key Highlights
              </Typography>
              <Stack spacing={1.5} sx={{ mb: 3 }}>
                {page.points.map((pt) => (
                  <Stack key={pt} direction="row" spacing={1.2} alignItems="flex-start">
                    <CheckCircleOutlineIcon
                      sx={{ color: "#B48334", fontSize: 20, mt: 0.25, flexShrink: 0 }}
                    />
                    <Typography sx={{ fontSize: 14.5, color: "#162623", fontWeight: 500 }}>
                      {pt}
                    </Typography>
                  </Stack>
                ))}
              </Stack>

              <Button
                component="a"
                href={ctaWaLink}
                target="_blank"
                rel="noopener noreferrer"
                fullWidth
                variant="contained"
                startIcon={<WhatsAppIcon />}
                sx={{
                  bgcolor: "#009950",
                  color: "#fff",
                  textTransform: "none",
                  py: 1.3,
                  borderRadius: 2.5,
                  fontWeight: 700,
                  "&:hover": { bgcolor: "#007D41" },
                }}
              >
                {page.cta}
              </Button>
            </Box>
          </Grid>
        </Grid>

        {/* Matching Boats (if boatType is set) */}
        {matchingBoats.length > 0 && (
          <Box sx={{ mb: 6 }}>
            <Typography
              component="h2"
              sx={{
                fontFamily: "serif",
                fontSize: { xs: 24, md: 30 },
                fontWeight: 700,
                mb: 2.5,
                color: "#162623",
              }}
            >
              Available {page.h1} Options
            </Typography>
            <Grid container spacing={2.5}>
              {matchingBoats.map((b) => (
                <Grid key={String(b._id)} size={{ xs: 12, sm: 6, md: 4 }}>
                  <Box
                    sx={{
                      bgcolor: "#FFFFFF",
                      border: "1px solid rgba(22, 38, 35, 0.1)",
                      borderRadius: 3,
                      p: 2.5,
                      height: "100%",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      gap: 1.5,
                    }}
                  >
                    <Box>
                      <Typography sx={{ fontWeight: 700, fontSize: 17, mb: 0.5 }}>
                        {b.name}
                      </Typography>
                      {b.description && (
                        <Typography
                          sx={{
                            fontSize: 14,
                            color: "#4A5855",
                            display: "-webkit-box",
                            WebkitLineClamp: 3,
                            WebkitBoxOrient: "vertical",
                            overflow: "hidden",
                          }}
                        >
                          {b.description}
                        </Typography>
                      )}
                    </Box>
                    <Button
                      component="a"
                      href={waLink(
                        whatsapp,
                        `Hello, I would like to enquire about ${b.name}.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="outlined"
                      size="small"
                      sx={{
                        alignSelf: "flex-start",
                        textTransform: "none",
                        fontWeight: 700,
                        borderColor: "#162623",
                        color: "#162623",
                      }}
                    >
                      Enquire on WhatsApp
                    </Button>
                  </Box>
                </Grid>
              ))}
            </Grid>
          </Box>
        )}

        {/* FAQs */}
        <Box
          sx={{
            bgcolor: "#FFFFFF",
            border: "1px solid rgba(22, 38, 35, 0.1)",
            borderRadius: 4,
            p: { xs: 2.5, sm: 4 },
          }}
        >
          <FaqSection faqs={page.faqs} title={`${page.h1} — FAQs`} />
        </Box>
      </Container>
    </Box>
  );
}