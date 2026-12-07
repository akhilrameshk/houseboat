import type { Metadata } from "next";
import Link from "next/link";
import { Box, Button, Container, Stack, Typography } from "@mui/material";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import DirectionsBoatIcon from "@mui/icons-material/DirectionsBoat";
import RowingIcon from "@mui/icons-material/Rowing";
import SailingIcon from "@mui/icons-material/Sailing";
import SpeedIcon from "@mui/icons-material/Speed";

import Hero from "@/components/Hero";
import JsonLd from "@/components/JsonLd";
import { SEO_PAGES } from "@/lib/seo-pages";
import { getSettings } from "@/lib/settings";
import { BASE_KEYWORDS, buildMetadata } from "@/lib/seo";
import { waLink } from "@/lib/whatsapp";
import type { SettingsDTO } from "@/types";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildMetadata({
  title:
    "Backwater Cruise Services & Packages in Alleppey (Alappuzha) | Kerala",
  description:
    "Best luxury, premium, deluxe & normal houseboats (1 to 14 rooms), shikara boat rides, kayaking, speed boat & Kuttanad village tours in Alleppey. Enquire on WhatsApp.",
  path: "/services",
  keywords: [
    ...BASE_KEYWORDS,
    "alleppey houseboat packages",
    "best houseboat in alleppey",
    "luxury houseboat in alleppey",
    "premium houseboat alleppey",
    "deluxe houseboat alleppey",
    "budget houseboat alleppey",
    "normal houseboat alleppey",
    "alleppey houseboat day cruise",
    "overnight houseboat stay in alleppey",
    "alleppey honeymoon houseboat",
    "family houseboat alleppey",
    "1 to 14 bedroom houseboat alleppey",
    "ac houseboat alleppey",
    "kayaking in alleppey backwaters",
    "shikara boat ride in alleppey",
    "speed boat alleppey",
    "village tour alleppey",
    "kuttanad backwater cruise",
    "vembanad lake houseboat alleppey",
  ],
});

const MAIN_SERVICES = [
  {
    icon: DirectionsBoatIcon,
    name: "Houseboat Cruises & Stay (Luxury, Premium, Deluxe & Normal)",
    badge: "1 to 14 Rooms",
    desc: "Day cruises and overnight stays across luxury, premium, deluxe, budget and normal houseboats with AC & non-AC options and traditional Kerala meals onboard.",
    features: [
      "Luxury, Premium, Deluxe & Normal options",
      "1 to 14 rooms for couples, families & large groups",
      "Kuttanad paddy fields & Vembanad Lake routes",
    ],
    link: "/houseboats?type=houseboat",
  },
  {
    icon: SailingIcon,
    name: "Shikara Boat Rides & Village Tours",
    badge: "Scenic & Village Tour",
    desc: "Peaceful shikara boat rides and Kuttanad village tours through narrow canals, coconut groves, and countryside routes in Alleppey.",
    features: [
      "Village tour & canal sightseeing",
      "Morning & sunset ride timings",
      "Suitable for couples, families & small groups",
    ],
    link: "/houseboats?type=shikara",
  },
  {
    icon: RowingIcon,
    name: "Kayaking Expeditions",
    badge: "Guided Paddling",
    desc: "Paddle through quiet backwater canals and scenic village waterways at sunrise or sunset with guided support.",
    features: [
      "Guided paddling in Alleppey backwaters",
      "Life jackets & safety instructions included",
      "Sunrise & sunset slots available",
    ],
    link: "/houseboats?type=kayaking",
  },
  {
    icon: SpeedIcon,
    name: "Speedboat Rides",
    badge: "Express Lake Ride",
    desc: "Energetic speedboat rides across Alleppey backwater stretches for guests looking for an exciting water excursion.",
    features: [
      "Backwater & lake thrill rides",
      "Safety equipment provided",
      "Easy booking enquiry on WhatsApp",
    ],
    link: "/houseboats?type=speedboat",
  },
];

export default async function ServicesPage() {
  let settings: Partial<SettingsDTO> = {};
  try {
    settings = (await getSettings()) || {};
  } catch (err) {
    console.warn("Services page settings warning:", err);
  }

  const whatsapp = settings.whatsappNumber || "919846507716";

  const servicesSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "Alleppey Houseboat & Backwater Cruise Packages",
    provider: {
      "@type": "TouristAttraction",
      name: "Alleppey Mermaid Houseboats",
      url: "https://alleppeymermaidhouseboats.com",
    },
    areaServed: {
      "@type": "Place",
      name: "Alleppey (Alappuzha), Kerala, India",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Alleppey Backwater Experiences",
      itemListElement: MAIN_SERVICES.map((srv, idx) => ({
        "@type": "Offer",
        position: idx + 1,
        itemOffered: {
          "@type": "Service",
          name: srv.name,
          description: srv.desc,
        },
      })),
    },
  };

  return (
    <Box sx={{ bgcolor: "#F8F9FA", color: "#2B3A42", pb: 10 }}>
      <JsonLd data={servicesSchema} />

      <Hero
        eyebrow="✨ ALLEPPEY MERMAID HOUSEBOATS"
        title="Alleppey Backwater Services & Packages"
        subtitle="Luxury, premium, deluxe and normal houseboats (1 to 14 rooms), shikara rides, kayaking, speed boat and village tours in Alappuzha."
      />

      <Container maxWidth="lg" sx={{ pt: { xs: 4, md: 6 } }}>
        <Typography
          component="h2"
          variant="h2"
          sx={{
            fontFamily: "serif",
            fontSize: { xs: 26, md: 34 },
            fontWeight: 700,
            color: "#042842",
            mb: 1,
          }}
        >
          Our Core Cruise Experiences
        </Typography>
        <Typography color="text.secondary" sx={{ mb: 4, fontSize: 15 }}>
          Select a category to view boats or enquire directly on WhatsApp.
        </Typography>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "repeat(2,1fr)" },
            gap: 4,
            mb: 8,
          }}
        >
          {MAIN_SERVICES.map((s) => {
            const Icon = s.icon;
            return (
              <Stack
                key={s.name}
                sx={{
                  bgcolor: "#fff",
                  border: "1px solid #EAEAEA",
                  borderRadius: 4,
                  p: { xs: 3, md: 4 },
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  transition: "all 0.2s ease-in-out",
                  "&:hover": {
                    borderColor: "#006C9C",
                    boxShadow: "0 12px 28px rgba(0,0,0,0.06)",
                    transform: "translateY(-3px)",
                  },
                }}
              >
                <Box>
                  <Stack
                    direction="row"
                    justifyContent="space-between"
                    alignItems="center"
                    sx={{ mb: 2 }}
                  >
                    <Box
                      sx={{
                        width: 52,
                        height: 52,
                        borderRadius: 3,
                        bgcolor: "#EEF6FA",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <Icon sx={{ color: "#006C9C", fontSize: 30 }} />
                    </Box>
                    <Typography
                      sx={{
                        fontSize: 12,
                        fontWeight: 700,
                        bgcolor: "#042842",
                        color: "#fff",
                        px: 1.5,
                        py: 0.5,
                        borderRadius: 10,
                      }}
                    >
                      {s.badge}
                    </Typography>
                  </Stack>

                  <Typography
                    component="h3"
                    variant="h3"
                    sx={{
                      fontFamily: "serif",
                      fontSize: 22,
                      fontWeight: 700,
                      color: "#042842",
                      mb: 1,
                    }}
                  >
                    {s.name}
                  </Typography>
                  <Typography
                    color="text.secondary"
                    sx={{ fontSize: 14.5, lineHeight: 1.7, mb: 2.5 }}
                  >
                    {s.desc}
                  </Typography>

                  <Stack spacing={1} sx={{ mb: 3 }}>
                    {s.features.map((f) => (
                      <Typography
                        key={f}
                        variant="body2"
                        sx={{
                          color: "#2B3A42",
                          fontWeight: 500,
                          display: "flex",
                          alignItems: "center",
                          gap: 1,
                        }}
                      >
                        <span style={{ color: "#006C9C", fontWeight: "bold" }}>
                          ✓
                        </span>{" "}
                        {f}
                      </Typography>
                    ))}
                  </Stack>
                </Box>

                <Stack direction="row" spacing={2} sx={{ mt: 2 }}>
                  <Link
                    href={s.link}
                    style={{
                      flex: 1,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      border: "1px solid #006C9C",
                      color: "#006C9C",
                      borderRadius: 8,
                      fontWeight: 600,
                      fontSize: 14,
                      padding: "8px 14px",
                      textDecoration: "none",
                    }}
                  >
                    View Boats →
                  </Link>
                  <Button
                    component="a"
                    href={waLink(
                      whatsapp,
                      `Hello, I am interested in booking ${s.name}.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="contained"
                    color="success"
                    startIcon={<WhatsAppIcon />}
                    sx={{
                      bgcolor: "#00A859",
                      textTransform: "none",
                      borderRadius: 2,
                      fontWeight: 600,
                      flex: 1,
                      "&:hover": { bgcolor: "#008F4C" },
                    }}
                  >
                    Enquire
                  </Button>
                </Stack>
              </Stack>
            );
          })}
        </Box>

        <Box
          sx={{
            bgcolor: "#fff",
            border: "1px solid #EAEAEA",
            borderRadius: 4,
            p: { xs: 3, md: 5 },
            boxShadow: "0 2px 12px rgba(0,0,0,0.03)",
          }}
        >
          <Typography
            component="h2"
            variant="h2"
            sx={{
              fontFamily: "serif",
              fontSize: { xs: 24, md: 30 },
              fontWeight: 700,
              color: "#042842",
              mb: 1,
            }}
          >
            All Alleppey Backwater Services &amp; Packages
          </Typography>
          <Typography color="text.secondary" sx={{ mb: 3, fontSize: 14.5 }}>
            We offer specialized tours designed for couples, families, and private groups:
          </Typography>

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                sm: "repeat(2, 1fr)",
                md: "repeat(3, 1fr)",
              },
              gap: 2,
            }}
          >
            {SEO_PAGES.map((page) => (
              <Stack
                key={page.slug}
                sx={{
                  bgcolor: "#F8F9FA",
                  border: "1px solid #EAEAEA",
                  borderRadius: 2.5,
                  p: 2.5,
                  justifyContent: "space-between",
                  transition: "all 0.2s ease",
                  "&:hover": {
                    borderColor: "#006C9C",
                    bgcolor: "#EEF6FA",
                  },
                }}
              >
                <Box>
                  <Typography
                    fontWeight={700}
                    fontSize={15}
                    color="#042842"
                    sx={{ mb: 0.5 }}
                  >
                    {page.h1}
                  </Typography>
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ fontSize: 13, mb: 1.5 }}
                  >
                    {page.description}
                  </Typography>
                </Box>

                <Stack direction="row" spacing={2} alignItems="center">
                  <Link
                    href={`/${page.slug}`}
                    style={{
                      color: "#006C9C",
                      fontWeight: 600,
                      fontSize: 13,
                      textDecoration: "none",
                    }}
                  >
                    View guide →
                  </Link>
                  <Button
                    component="a"
                    href={waLink(
                      whatsapp,
                      `Hello, I would like details and pricing for ${page.h1}.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    size="small"
                    startIcon={<WhatsAppIcon sx={{ fontSize: "16px !important" }} />}
                    sx={{
                      color: "#00A859",
                      textTransform: "none",
                      fontWeight: 600,
                      p: 0,
                      minWidth: "auto",
                      "&:hover": { bgcolor: "transparent", textDecoration: "underline" },
                    }}
                  >
                    Enquire
                  </Button>
                </Stack>
              </Stack>
            ))}
          </Box>
        </Box>
      </Container>
    </Box>
  );
}