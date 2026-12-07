import type { Metadata } from "next";
import { Box, Button, Container, Stack, Typography } from "@mui/material";
import type { SvgIconComponent } from "@mui/icons-material";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import DirectionsBoatIcon from "@mui/icons-material/DirectionsBoat";
import RestaurantIcon from "@mui/icons-material/Restaurant";
import AcUnitIcon from "@mui/icons-material/AcUnit";
import VerifiedUserIcon from "@mui/icons-material/VerifiedUser";
import TuneIcon from "@mui/icons-material/Tune";
import HotelIcon from "@mui/icons-material/Hotel";
import StarIcon from "@mui/icons-material/Star";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";

import { connectDB } from "@/lib/db";
import Boat from "@/models/Boat";
import BoatType from "@/models/BoatType";
import FaqSection from "@/components/FaqSection";
import JsonLd from "@/components/JsonLd";
import Hero from "@/components/Hero";
import HeroActions from "@/components/HeroActions";
import CategoryRowRotator, {
  type CategoryRowItem,
} from "@/components/CategoryRowRotator";
import { getSettings } from "@/lib/settings";
import { waLink } from "@/lib/whatsapp";
import { cdn } from "@/lib/cdn";
import { plain } from "@/lib/serialize";
import { BASE_KEYWORDS, buildMetadata } from "@/lib/seo";
import { HOME_FAQS } from "@/lib/faq";
import { itemListLd } from "@/lib/jsonld";
import type { BoatDTO, BoatTypeDTO } from "@/types";

export const dynamic = "force-dynamic";

const HERO_IMAGE_FILE = "/hero.webp";

export async function generateMetadata(): Promise<Metadata> {
  const s = await getSettings();
  return buildMetadata({
    title: "Best Houseboats in Alleppey | Alleppey Mermaid Houseboats",
    description:
      "Book the best houseboats in Alleppey (Alappuzha): luxury, premium, deluxe & normal houseboats (1 to 14 rooms), shikara, kayaking, speed boat & village tours.",
    path: "/",
    image: s.heroImage ? cdn(s.heroImage, 1200) : HERO_IMAGE_FILE,
    keywords: [
      ...BASE_KEYWORDS,
      "best houseboat in alleppey",
      "best houseboats in alleppey",
      "best houseboat in alappuzha",
      "alappuzha backwater houseboat",
      "alleppey houseboat booking",
      "luxury houseboat tours alleppey",
      "shikara boat ride alleppey",
      "kayaking in alleppey",
      "speed boat alleppey",
      "village tour alleppey",
    ],
  });
}

const FEATURES: [SvgIconComponent, string][] = [
  [DirectionsBoatIcon, "Luxury, Premium & Deluxe Boats"],
  [RestaurantIcon, "Delicious Kerala Cuisine"],
  [AcUnitIcon, "AC & Non-AC Options"],
  [VerifiedUserIcon, "Safe & Reliable Service"],
  [TuneIcon, "Custom Packages Available"],
  [HotelIcon, "1 to 14 rooms available"],
];

const SAMPLE_IMAGES: Record<string, string[]> = {
  luxury: [HERO_IMAGE_FILE],
  premium: [HERO_IMAGE_FILE],
  deluxe: [HERO_IMAGE_FILE],
  houseboat: [HERO_IMAGE_FILE],
  shikara: [HERO_IMAGE_FILE],
  kayaking: [HERO_IMAGE_FILE],
  speedboat: [HERO_IMAGE_FILE],
  "village-tour": [HERO_IMAGE_FILE],
};

const CATEGORY_CONTENT: Record<
  string,
  {
    subtitleTag: string;
    description: string;
    moreHref: string;
  }
> = {
  luxury: {
    subtitleTag: "Luxury Backwater Suites",
    description:
      "Experience comfort and elegance aboard our luxury houseboats featuring spacious lounges, decks, and attentive onboard hospitality in Alleppey.",
    moreHref: "/boats?type=luxury",
  },
  premium: {
    subtitleTag: "Signature Premium Collection",
    description:
      "Indulge in our premium houseboats crafted with panoramic lounges, upper decks, AC comfort, and dedicated crew for a memorable Alappuzha backwater stay.",
    moreHref: "/boats?type=premium",
  },
  deluxe: {
    subtitleTag: "Comfort & Scenic Value",
    description:
      "Enjoy a relaxing backwater cruise aboard well-appointed deluxe houseboats with cozy rooms, open decks, and freshly prepared traditional Kerala meals.",
    moreHref: "/boats?type=deluxe",
  },
  houseboat: {
    subtitleTag: "Classic & Normal Backwater Cruises",
    description:
      "Drift serenely along palm-fringed canals and Vembanad waters aboard houseboats in 1 to 14 room options—suited for couples, families, and groups.",
    moreHref: "/boats?type=houseboat",
  },
  shikara: {
    subtitleTag: "Scenic Backwater & Canal Rides",
    description:
      "Cruise peacefully through narrow canals, coconut groves, and quiet backwater stretches aboard a Shikara boat—ideal for couples, families, and day or sunset rides.",
    moreHref: "/boats?type=shikara",
  },
  kayaking: {
    subtitleTag: "Guided Eco-Paddle Trails",
    description:
      "Glide silently through narrow emerald canals and quiet village waterways at sunrise or sunset with guided kayaking in Alleppey.",
    moreHref: "/boats?type=kayaking",
  },
  speedboat: {
    subtitleTag: "High-Speed Lake Thrills",
    description:
      "Experience an exciting speed boat ride across Alleppey backwater stretches with safety gear and experienced operators.",
    moreHref: "/boats?type=speedboat",
  },
  "village-tour": {
    subtitleTag: "Authentic Kuttanad Heritage",
    description:
      "Explore Alleppey and Kuttanad village life—passing lush paddy fields, backwater canals, and traditional countryside routes.",
    moreHref: "/boats?type=village-tour",
  },
};

const REQUIRED_ORDER = [
  { key: "luxury", defaultTitle: "Luxury" },
  { key: "premium", defaultTitle: "Premium" },
  { key: "deluxe", defaultTitle: "Deluxe" },
  { key: "houseboat", defaultTitle: "Houseboat" },
  { key: "shikara", defaultTitle: "Shikara" },
  { key: "kayaking", defaultTitle: "Kayaking" },
  { key: "speedboat", defaultTitle: "Speedboat" },
  { key: "village-tour", defaultTitle: "Village Tour" },
];

function normalizeTypeKey(raw?: string): string {
  const clean = (raw || "").trim().toLowerCase().replace(/\s+/g, "-");
  if (clean === "delux") return "deluxe";
  if (clean === "lexury" || clean === "luxry") return "luxury";
  if (clean === "house-boat" || clean === "houseboats") return "houseboat";
  if (
    clean === "shikara-boat" ||
    clean === "shikkara" ||
    clean === "shikkara-boat" ||
    clean === "shikaras"
  ) {
    return "shikara";
  }
  if (clean === "kayak") return "kayaking";
  if (clean === "speed-boat" || clean === "speedboats") return "speedboat";
  if (
    clean === "village" ||
    clean === "villagetour" ||
    clean === "village-tours"
  ) {
    return "village-tour";
  }
  return clean || "houseboat";
}

function resolveImageUrl(url: string): string {
  if (!url) return HERO_IMAGE_FILE;
  return url.startsWith("http") || url.startsWith("/") ? url : cdn(url, 1000);
}

export default async function HomePage() {
  const settings = await getSettings();

  let types: BoatTypeDTO[] = [];
  let boats: BoatDTO[] = [];

  try {
    await connectDB();
    const [fetchedTypes, fetchedBoats] = await Promise.all([
      BoatType.find()
        .sort({ name: 1 })
        .lean()
        .then((r) => plain<BoatTypeDTO[]>(r)),
      Boat.find({ active: true })
        .sort({ featured: -1, sortOrder: 1, createdAt: -1 })
        .limit(50)
        .lean()
        .then((r) => plain<BoatDTO[]>(r)),
    ]);
    types = fetchedTypes;
    boats = fetchedBoats;
  } catch (error) {
    console.warn(
      "Database fetch skipped or empty, using fallback images.",
      error
    );
  }

  const typeNameMap = Object.fromEntries(
    types.map((t) => [normalizeTypeKey(t.slug), t.name])
  );

  const dbImagesByType = boats.reduce<Record<string, string[]>>((acc, boat) => {
    const key = normalizeTypeKey(boat.type);
    const urls = (boat.images || [])
      .map((img) => img?.url)
      .filter((u): u is string => Boolean(u))
      .map(resolveImageUrl);
    if (urls.length > 0) {
      if (!acc[key]) acc[key] = [];
      acc[key].push(...urls);
    }
    return acc;
  }, {});

  const rows: CategoryRowItem[] = REQUIRED_ORDER.map(({ key, defaultTitle }) => {
    const title = typeNameMap[key] || defaultTitle;
    const realImgs = Array.from(new Set(dbImagesByType[key] || []));
    const fallbackImgs = SAMPLE_IMAGES[key] || SAMPLE_IMAGES.houseboat;
    const images = realImgs.length > 0 ? realImgs : fallbackImgs;
    const content = CATEGORY_CONTENT[key] || {
      subtitleTag: "Curated Backwater Experience",
      description: `Explore ${title} experiences in Alleppey with friendly service and easy booking.`,
      moreHref: `/boats?type=${key}`,
    };

    return {
      key,
      title,
      subtitleTag: content.subtitleTag,
      description: content.description,
      showFoodMenu:
        key === "luxury" ||
        key === "premium" ||
        key === "deluxe" ||
        key === "houseboat",
      moreHref: content.moreHref,
      images,
      waMessage: `Hello Alleppey Mermaid Houseboats! I would like to enquire about ${title}.`,
    };
  });

  const whatsapp = settings.whatsappNumber || "919846507716";
  const defaultWa = waLink(whatsapp, "Hello, I would like to make an enquiry.");
  const heroImageSrc = settings.heroImage
    ? resolveImageUrl(settings.heroImage)
    : HERO_IMAGE_FILE;

  return (
    <Box
      sx={{
        bgcolor: "#FAF7F2",
        color: "#162623",
        minHeight: "100vh",
        width: "100%",
        overflowX: "clip",
      }}
    >
      {boats.length > 0 && <JsonLd data={itemListLd(boats)} />}

      {/* Hero Section */}
      <Box
        sx={{
          position: "relative",
          width: "100%",
          overflow: "hidden",
          backgroundImage: `url("${heroImageSrc}")`,
          backgroundSize: "cover",
          backgroundPosition: { xs: "72% center", sm: "65% center", md: "center" },
          backgroundRepeat: "no-repeat",
          "& > *": {
            backgroundImage: "none !important",
            backgroundColor: "transparent !important",
          },
        }}
      >
        <Hero
          size="large"
          eyebrow="✨ ALLEPPEY MERMAID HOUSEBOATS"
          title="Best Houseboats & Backwater Tours in Alleppey"
          subtitle="Luxury, premium, deluxe and normal houseboats (1 to 14 rooms), shikara rides, kayaking, speed boats and Kuttanad village tours in Alappuzha."
        >
          <HeroActions waLink={defaultWa} />
        </Hero>
      </Box>

      {/* Feature Strip */}
      <Box
        sx={{
          bgcolor: "#F2ECE1",
          borderTop: "1px solid rgba(198, 151, 73, 0.35)",
          borderBottom: "1px solid rgba(198, 151, 73, 0.35)",
          py: 2.75,
        }}
      >
        <Container maxWidth="lg">
          <Stack
            direction="row"
            sx={{
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: 2,
            }}
          >
            {FEATURES.map(([Icon, label]) => (
              <Stack
                key={label}
                direction="row"
                spacing={1.2}
                sx={{ alignItems: "center" }}
              >
                <Icon sx={{ color: "#B48334", fontSize: 20 }} />
                <Typography
                  variant="body2"
                  sx={{ fontWeight: 700, color: "#162623" }}
                >
                  {label}
                </Typography>
              </Stack>
            ))}
          </Stack>
        </Container>
      </Box>

      {/* Backwater Collection */}
      <Container maxWidth="lg" component="section" sx={{ py: { xs: 5.5, md: 7.5 } }}>
        <Box
          sx={{
            textAlign: "center",
            maxWidth: 700,
            mx: "auto",
            mb: { xs: 4, md: 5.5 },
          }}
        >
          <Stack
            direction="row"
            spacing={0.75}
            alignItems="center"
            justifyContent="center"
            sx={{ mb: 1 }}
          >
            <AutoAwesomeIcon sx={{ fontSize: 15, color: "#B48334" }} />
            <Typography
              sx={{
                fontSize: 12,
                fontWeight: 800,
                letterSpacing: 2,
                textTransform: "uppercase",
                color: "#B48334",
              }}
            >
              Curated Fleet &amp; Experiences
            </Typography>
          </Stack>

          <Typography
            variant="h2"
            sx={{
              fontFamily: "serif",
              fontSize: { xs: 29, md: 40 },
              fontWeight: 700,
              color: "#162623",
              lineHeight: 1.18,
              mb: 1.25,
            }}
          >
            Explore Our Alleppey Backwater Collection
          </Typography>
          <Typography sx={{ fontSize: 15.5, color: "#4A5855", lineHeight: 1.65 }}>
            Discover the best houseboats in Alleppey across luxury, premium, deluxe and normal categories (1 to 14 rooms), plus shikara boat rides, backwater kayaking, speed boats and village tours in Alappuzha.
          </Typography>
        </Box>

        <CategoryRowRotator rows={rows} whatsapp={whatsapp} />
      </Container>

      {/* Google Review Section */}
      <Container maxWidth="lg" component="section" sx={{ pt: 2, pb: 4.5 }}>
        <Box
          sx={{
            bgcolor: "#FFFFFF",
            border: "1px solid rgba(198, 151, 73, 0.4)",
            borderRadius: 4,
            p: { xs: 3.5, md: 4.5 },
            display: "flex",
            flexWrap: "wrap",
            gap: 2.5,
            alignItems: "center",
            justifyContent: "space-between",
            boxShadow: "0 12px 32px rgba(22, 38, 35, 0.06)",
          }}
        >
          <Box>
            <Stack direction="row" spacing={0.5} sx={{ color: "#C69749", mb: 1 }}>
              {[0, 1, 2, 3, 4].map((i) => (
                <StarIcon key={i} sx={{ fontSize: 22 }} />
              ))}
            </Stack>
            <Typography
              variant="h2"
              sx={{
                fontFamily: "serif",
                fontSize: { xs: 24, md: 28 },
                fontWeight: 700,
                color: "#162623",
                mb: 0.5,
              }}
            >
              Enjoyed your trip? Leave us a Google review
            </Typography>
            <Typography sx={{ fontSize: 14.5, color: "#4A5855" }}>
              Your feedback helps fellow travellers discover Alleppey Mermaid Houseboats.
            </Typography>
          </Box>
          <Button
            component="a"
            href={settings.googleReviewUrl || "https://google.com"}
            target="_blank"
            rel="noopener noreferrer"
            variant="contained"
            sx={{
              bgcolor: "#162623",
              color: "#F6E2B3",
              border: "1px solid rgba(198, 151, 73, 0.5)",
              textTransform: "none",
              px: 3.5,
              py: 1.2,
              borderRadius: 2.5,
              fontWeight: 700,
              "&:hover": { bgcolor: "#233B36", color: "#FFFFFF" },
            }}
          >
            Review us on Google
          </Button>
        </Box>
      </Container>

      {/* FAQ Section */}
      <Container maxWidth="md" component="section" sx={{ pt: 2, pb: 4.5 }}>
        <Box
          sx={{
            bgcolor: "#FFFFFF",
            border: "1px solid rgba(22, 38, 35, 0.1)",
            borderRadius: 4,
            p: { xs: 2.5, sm: 4 },
            boxShadow: "0 10px 28px rgba(22, 38, 35, 0.05)",
          }}
        >
          <FaqSection faqs={HOME_FAQS} title="Alleppey houseboat FAQs" />
        </Box>
      </Container>

      {/* Luxury Enquiry Banner */}
      <Container maxWidth="lg" component="section" sx={{ pt: 2, pb: 9 }}>
        <Box
          sx={{
            background: "linear-gradient(135deg, #F6EFE2 0%, #EADBC0 100%)",
            border: "1.5px solid rgba(180, 131, 52, 0.55)",
            borderRadius: 4.5,
            p: { xs: 4, md: 5.5 },
            display: "flex",
            flexWrap: "wrap",
            gap: 3,
            alignItems: "center",
            justifyContent: "space-between",
            color: "#162623",
            boxShadow: "0 16px 40px rgba(22, 38, 35, 0.08)",
          }}
        >
          <Box sx={{ maxWidth: 640 }}>
            <Typography
              sx={{
                fontSize: 11.5,
                fontWeight: 800,
                letterSpacing: 1.8,
                textTransform: "uppercase",
                color: "#9E6F24",
                mb: 0.75,
              }}
            >
              Personalized Concierge
            </Typography>
            <Typography
              variant="h2"
              sx={{
                fontFamily: "serif",
                fontSize: { xs: 26, md: 33 },
                fontWeight: 700,
                color: "#162623",
                mb: 1,
              }}
            >
              Planning your Alleppey trip?
            </Typography>
            <Typography sx={{ color: "#3F4E4B", fontSize: 15.5, lineHeight: 1.6 }}>
              Share your travel dates and group size. Our team will craft the best package on WhatsApp.
            </Typography>
          </Box>
          <Button
            component="a"
            href={defaultWa}
            target="_blank"
            rel="noopener noreferrer"
            variant="contained"
            color="success"
            className="tempting-whatsapp"
            startIcon={<WhatsAppIcon />}
            sx={{
              background: "linear-gradient(135deg, #00A859 0%, #008547 100%)",
              color: "#fff",
              textTransform: "none",
              px: 3.75,
              py: 1.35,
              borderRadius: 2.5,
              fontWeight: 700,
              fontSize: 15,
              boxShadow: "0 8px 22px rgba(0, 168, 89, 0.3)",
              "&:hover": {
                background: "linear-gradient(135deg, #008F4C 0%, #006E3A 100%)",
              },
            }}
          >
            Chat on WhatsApp
          </Button>
        </Box>
      </Container>
    </Box>
  );
}