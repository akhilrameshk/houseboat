import type { Metadata } from "next";
import { Box, Button, Container, Stack, Typography } from "@mui/material";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import { connectDB } from "@/lib/db";
import Boat from "@/models/Boat";
import ContactForm from "@/components/ContactForm";
import Hero from "@/components/Hero";
import { getSettings } from "@/lib/settings";
import { telLink, waLink } from "@/lib/whatsapp";
import { BASE_KEYWORDS, buildMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildMetadata({
  title: "Contact Alleppey Mermaid Houseboats | WhatsApp Enquiry",
  description:
    "Contact Alleppey Mermaid Houseboats in Punnamada, Alappuzha on WhatsApp or phone for houseboat packages, shikara, kayaking, speed boat & village tours.",
  path: "/contact-us",
  keywords: [
    ...BASE_KEYWORDS,
    "contact alleppey houseboat",
    "alleppey houseboat whatsapp",
    "alappuzha houseboat enquiry",
    "punnamada houseboat alleppey",
  ],
});

const card = {
  bgcolor: "#fff",
  border: "1px solid #EAEAEA",
  borderRadius: 3,
  p: 3,
  transition: "all 0.2s ease",
  "&:hover": {
    borderColor: "#006C9C",
    boxShadow: "0 8px 24px rgba(0,0,0,0.06)",
  },
};

const EXACT_PLACE_URL =
  "https://www.google.com/maps/place/ALLEPPEY+MERMAID+HOUSEBOATS/@9.501035,76.3471699,17z/data=!4m10!1m2!2m1!1sALLEPPEY+MERMAID+HOUSEBOATS+Punnamada+Alappuzha!3m6!1s0x3b08859b113c1307:0x2db69df26dbd3458!8m2!3d9.5010356!4d76.3519348!15sCi9BTExFUFBFWSBNRVJNQUlEIEhPVVNFQk9BVFMgUHVubmFtYWRhIEFsYXBwdXpoYVoxIi9hbGxlcHBleSBtZXJtYWlkIGhvdXNlYm9hdHMgcHVubmFtYWRhIGFsYXBwdXpoYZIBEGJvYXRfdG91cl9hZ2VuY3ngAQA!16s%2Fg%2F11p2sgkcvr?entry=ttu&g_ep=EgoyMDI2MTEzMC4wIKXMDSoASAFQAw%3D%3D";

const EXACT_EMBED_URL =
  "https://maps.google.com/maps?q=9.5010356,76.3519348+(ALLEPPEY+MERMAID+HOUSEBOATS)&z=21&t=m&hl=en&output=embed";

function resolveEmbedMapUrl(raw?: string): {
  embedSrc: string;
  externalHref: string;
} {
  const trimmed = (raw || "").trim();
  if (!trimmed) {
    return { embedSrc: EXACT_EMBED_URL, externalHref: EXACT_PLACE_URL };
  }

  const iframeSrcMatch = trimmed.match(/src=["']([^"']+)["']/i);
  const url = iframeSrcMatch ? iframeSrcMatch[1].trim() : trimmed;

  const isEmbedUrl =
    url.includes("/maps/embed") || url.includes("output=embed");

  // Ensure "Open in Google Maps" always opens a real Google Maps place/share link, never an embed URL
  const externalHref = !url.startsWith("http")
    ? EXACT_PLACE_URL
    : isEmbedUrl
      ? EXACT_PLACE_URL
      : url;

  // Extract exact !3dLAT!4dLNG pin coordinates and zoom closely (z=21) onto the pin
  const pinMatch = url.match(/!3d(-?\d+\.\d+)!4d(-?\d+\.\d+)/);
  if (pinMatch) {
    const [, lat, lng] = pinMatch;
    return {
      embedSrc: `https://maps.google.com/maps?q=${lat},${lng}+(ALLEPPEY+MERMAID+HOUSEBOATS)&z=21&t=m&hl=en&output=embed`,
      externalHref,
    };
  }

  if (url.includes("/maps/embed?pb=")) {
    return {
      embedSrc: url,
      externalHref,
    };
  }

  return {
    embedSrc: EXACT_EMBED_URL,
    externalHref,
  };
}

export default async function ContactPage() {
  const settings = await getSettings();
  let boats: string[] = [];

  try {
    await connectDB();
    const docs = (await Boat.find({ active: true })
      .select("name")
      .sort({ name: 1 })
      .lean()) as unknown as { name: string }[];
    boats = docs.map((b) => b.name);
  } catch (error) {
    console.warn("Failed to load boats on contact page:", error);
  }

  const phone = settings.callNumber || settings.whatsappNumber;
  const { embedSrc, externalHref } = resolveEmbedMapUrl(settings.googleMapsUrl);

  return (
    <Box sx={{ bgcolor: "#F8F9FA", color: "#2B3A42", pb: 10 }}>
      {/* Reusable Hero Component */}
      <Hero
        eyebrow="✨ ALLEPPEY MERMAID HOUSEBOATS"
        title="Get in Touch & Enquire"
        subtitle="Connect with us directly on WhatsApp or submit your requirements for houseboat packages, shikara, kayaking, speed boat and village tours in Alleppey."
      />

      <Container maxWidth="lg" sx={{ pt: { xs: 4, md: 6 } }}>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "1fr 1.2fr" },
            gap: 4,
            alignItems: "flex-start",
          }}
        >
          {/* Left Column: Quick Contact Info */}
          <Stack spacing={2.5}>
            <Box
              sx={{
                ...card,
                bgcolor: "#00A859",
                borderColor: "#00A859",
                color: "#fff",
                "&:hover": { bgcolor: "#008F4C" },
              }}
            >
              <Typography fontWeight={700} fontSize={18} sx={{ mb: 0.5 }}>
                Instant WhatsApp Support
              </Typography>
              <Typography
                sx={{ mb: 2, color: "rgba(255,255,255,0.9)", fontSize: 14 }}
              >
                {settings.whatsappNumber
                  ? `+${settings.whatsappNumber}`
                  : "Add the number in Admin → Settings"}
              </Typography>
              <Button
                component="a"
                href={waLink(
                  settings.whatsappNumber,
                  "Hello, I would like to make an enquiry."
                )}
                target="_blank"
                rel="noopener noreferrer"
                variant="contained"
                startIcon={<WhatsAppIcon />}
                sx={{
                  bgcolor: "#fff",
                  color: "#00A859",
                  fontWeight: 700,
                  textTransform: "none",
                  borderRadius: 2,
                  px: 3,
                  py: 1,
                  "&:hover": { bgcolor: "#F0F0F0" },
                }}
              >
                Chat on WhatsApp
              </Button>
            </Box>

            {phone && (
              <Box sx={card}>
                <Typography fontWeight={700} color="#042842" sx={{ mb: 0.5 }}>
                  Phone Helpline
                </Typography>
                <Typography
                  component="a"
                  href={telLink(phone)}
                  sx={{
                    color: "#006C9C",
                    textDecoration: "none",
                    fontWeight: 600,
                    fontSize: 16,
                    "&:hover": { textDecoration: "underline" },
                  }}
                >
                  +{phone}
                </Typography>
              </Box>
            )}

            {settings.email && (
              <Box sx={card}>
                <Typography fontWeight={700} color="#042842" sx={{ mb: 0.5 }}>
                  Email Address
                </Typography>
                <Typography color="text.secondary" fontSize={15}>
                  {settings.email}
                </Typography>
              </Box>
            )}

            {settings.address && (
              <Box sx={card}>
                <Typography fontWeight={700} color="#042842" sx={{ mb: 0.5 }}>
                  Boarding Jetty Address
                </Typography>
                <Typography
                  color="text.secondary"
                  fontSize={15}
                  sx={{ lineHeight: 1.6 }}
                >
                  {settings.address}
                </Typography>
              </Box>
            )}
          </Stack>

          {/* Right Column: Contact Form */}
          <Box
            sx={{
              bgcolor: "#fff",
              border: "1px solid #EAEAEA",
              borderRadius: 3,
              p: { xs: 3, md: 4 },
              boxShadow: "0 4px 16px rgba(0,0,0,0.03)",
            }}
          >
            <ContactForm whatsapp={settings.whatsappNumber} boats={boats} />
          </Box>
        </Box>

        {/* Embedded Google Map */}
        <Box sx={{ mt: 6 }}>
          <Stack
            direction="row"
            justifyContent="space-between"
            alignItems="center"
            flexWrap="wrap"
            gap={1.5}
            sx={{ mb: 2 }}
          >
            <Typography variant="h5" fontWeight={700} color="#042842">
              Our Location in Alleppey
            </Typography>
            <Button
              component="a"
              href={externalHref}
              target="_blank"
              rel="noopener noreferrer"
              size="small"
              variant="outlined"
              endIcon={<OpenInNewIcon fontSize="small" />}
              sx={{
                textTransform: "none",
                fontWeight: 600,
                borderRadius: 2,
                color: "#006C9C",
                borderColor: "#006C9C",
              }}
            >
              Open in Google Maps
            </Button>
          </Stack>
          <Box
            component="iframe"
            src={embedSrc}
            title="Map of Alleppey Mermaid Houseboats"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
            sx={{
              width: "100%",
              height: 360,
              border: 0,
              borderRadius: 3,
              bgcolor: "#EAEAEA",
              boxShadow: "0 4px 16px rgba(0,0,0,0.05)",
            }}
          />
        </Box>
      </Container>
    </Box>
  );
}