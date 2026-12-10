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
import DirectionsCarIcon from "@mui/icons-material/DirectionsCar";
import SailingIcon from "@mui/icons-material/Sailing";
import KayakingIcon from "@mui/icons-material/Kayaking";
import GroupsIcon from "@mui/icons-material/Groups";
import StarIcon from "@mui/icons-material/Star";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import AnchorIcon from "@mui/icons-material/Anchor";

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
import type { BoatDTO, BoatTypeDTO, SettingsDTO } from "@/types";

export const dynamic = "force-dynamic";

const HERO_IMAGE_FILE = "/hero.webp";
const SITE_URL = "https://alleppeymermaidhouseboats.com";

const TEAK_DARK = "#3B2414";
const TEAK_MID = "#5C3A21";
const BRASS_GOLD = "#C69749";
const BRASS_LIGHT = "#F6E2B3";
const CABIN_CREAM = "#FAF6EE";
const CABIN_DECK = "#F2E9D8";
const INK_DARK = "#162623";

export async function generateMetadata(): Promise<Metadata> {
  let s: Partial<SettingsDTO> = {};
  try {
    s = (await getSettings()) || {};
  } catch (err) {
    console.warn("Home metadata settings warning:", err);
  }

  return buildMetadata({
    title:
      "Best Houseboats & Cruises in Alleppey & Kumarakom | Alleppey Mermaid Houseboats",
    description:
      "Book the best houseboats & cruises in Alleppey (Alappuzha) and Kumarakom: luxury, premium, deluxe & normal houseboats (1 to 14 rooms), shikara, kayaking, speed boat & village tours with pickup & drop service.",
    path: "/",
    image: s.heroImage ? cdn(s.heroImage, 1200) : HERO_IMAGE_FILE,
    keywords: [
      ...BASE_KEYWORDS,
      "best houseboat in alleppey",
      "best houseboats in alleppey",
      "best houseboat in alappuzha",
      "best houseboat in kumarakom",
      "best houseboats in kumarakom",
      "best cruise in alleppey",
      "best cruise in alappuzha",
      "best cruise in kumarakom",
      "alleppey mermaid",
      "houseboats in alleppey",
      "houseboats in kumarakom",
      "kumarakom backwater houseboat",
      "alappuzha backwater houseboat",
      "1 bedroom houseboat alleppey",
      "2 bedroom houseboat alleppey",
      "3 bedroom houseboat alleppey",
      "1 to 14 bedroom houseboat alleppey",
      "luxury houseboat alleppey kumarakom",
      "premium houseboat alleppey",
      "deluxe houseboat alleppey",
      "shikara boat ride alleppey kumarakom",
      "best kayaking in alleppey",
      "kayaking in kumarakom",
      "speed boat alleppey",
      "best village tour in alleppey",
      "village tour alleppey kumarakom",
      "houseboat with pickup and drop service alleppey",
    ],
  });
}

// 5 on top row, 5 on bottom row (5 + 5 = 10)
const TOP_FEATURES: [SvgIconComponent, string][] = [
  [DirectionsBoatIcon, "Alleppey & Kumarakom Fleet"],
  [HotelIcon, "1 to 14 Bedrooms Available"],
  [RestaurantIcon, "Authentic Kerala Cuisine"],
  [AcUnitIcon, "AC & Non-AC Options"],
  [VerifiedUserIcon, "Safe & Trusted Service"],
];

const BOTTOM_FEATURES: [SvgIconComponent, string][] = [
  [TuneIcon, "Custom Cruise Packages"],
  [SailingIcon, "Day & Overnight Cruises"],
  [KayakingIcon, "Shikara & Kayaking Rides"],
  [GroupsIcon, "Honeymoon & Group Tours"],
  [DirectionsCarIcon, "Pickup and Drop Service Available"],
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
    subtitleTag: "Luxury Suites • Alleppey & Kumarakom",
    description:
      "Experience royal backwater comfort aboard our luxury houseboats operating in Alleppey (Alappuzha) and Kumarakom—spacious teakwood lounges, sun decks, and personalized hospitality.",
    moreHref: "/houseboats?type=luxury",
  },
  premium: {
    subtitleTag: "Premium Collection • Alleppey & Kumarakom",
    description:
      "Enjoy our signature premium houseboats in Alleppey and Kumarakom featuring upper decks, panoramic views, AC comfort, and dedicated crew across 1 to 14 room options.",
    moreHref: "/houseboats?type=premium",
  },
  deluxe: {
    subtitleTag: "Deluxe Cruises • Alleppey & Kumarakom",
    description:
      "Cruise smoothly across Vembanad Lake and backwater canals in Alleppey and Kumarakom aboard well-maintained deluxe houseboats with freshly cooked Kerala meals.",
    moreHref: "/houseboats?type=deluxe",
  },
  houseboat: {
    subtitleTag: "1 to 14 Rooms • Alleppey & Kumarakom",
    description:
      "Choose from luxury, premium, deluxe, and normal houseboats (1 to 14 bedrooms) in Alleppey (Alappuzha) and Kumarakom for couples, families, and group cruises.",
    moreHref: "/houseboats?type=houseboat",
  },
  shikara: {
    subtitleTag: "Shikara Rides • Alleppey & Kumarakom",
    description:
      "Glide peacefully through narrow canals, coconut groves, and backwater trails in Alleppey and Kumarakom aboard scenic shikara boats for morning, day, or sunset rides.",
    moreHref: "/houseboats?type=shikara",
  },
  kayaking: {
    subtitleTag: "Kayaking Trails • Alleppey & Kumarakom",
    description:
      "Paddle through serene backwater canals and quiet village waterways in Alleppey and Kumarakom with guided support and safety gear at sunrise or sunset.",
    moreHref: "/houseboats?type=kayaking",
  },
  speedboat: {
    subtitleTag: "Speedboat Rides • Alleppey & Kumarakom",
    description:
      "Enjoy thrilling speedboat rides across Alleppey and Kumarakom backwater stretches with life jackets and experienced boat operators.",
    moreHref: "/houseboats?type=speedboat",
  },
  "village-tour": {
    subtitleTag: "Village Tours • Alleppey & Kumarakom",
    description:
      "Discover authentic Kuttanad and Kumarakom village life—lush paddy fields, country canals, local traditions, and scenic backwater routes in Alappuzha and Kumarakom.",
    moreHref: "/houseboats?type=village-tour",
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
  let settings: Partial<SettingsDTO> = {};
  try {
    settings = (await getSettings()) || {};
  } catch (err) {
    console.warn("Home page settings warning:", err);
  }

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
      subtitleTag: "Alleppey & Kumarakom Experience",
      description: `Explore ${title} in Alleppey (Alappuzha) and Kumarakom with safe service and easy WhatsApp booking.`,
      moreHref: `/houseboats?type=${key}`,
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
      waMessage: `Hello Alleppey Mermaid Houseboats! I would like to enquire about ${title} in Alleppey / Kumarakom.`,
    };
  });

  const whatsapp = settings.whatsappNumber || "919846507716";
  const defaultWa = waLink(
    whatsapp,
    "Hello Alleppey Mermaid Houseboats! I would like to enquire about houseboats & cruises in Alleppey / Kumarakom."
  );
  const heroImageSrc = settings.heroImage
    ? resolveImageUrl(settings.heroImage)
    : HERO_IMAGE_FILE;

  const businessSchema = {
    "@context": "https://schema.org",
    "@type": "TouristAttraction",
    name: "Alleppey Mermaid Houseboats",
    url: SITE_URL,
    image: heroImageSrc.startsWith("http")
      ? heroImageSrc
      : `${SITE_URL}${heroImageSrc}`,
    telephone: `+${whatsapp.replace(/^\+/, "")}`,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Punnamada, Finishing Point",
      addressLocality: "Alappuzha",
      postalCode: "688006",
      addressRegion: "Kerala",
      addressCountry: "IN",
    },
    areaServed: [
      "Alleppey",
      "Alappuzha",
      "Kumarakom",
      "Kuttanad",
      "Vembanad Lake",
      "Kerala",
    ],
  };

  return (
    <Box
      sx={{
        bgcolor: CABIN_CREAM,
        color: INK_DARK,
        minHeight: "100vh",
        width: "100%",
        overflowX: "clip",
      }}
    >
      <JsonLd data={businessSchema} />
      {boats.length > 0 && <JsonLd data={itemListLd(boats)} />}

      {/* Houseboat Deck / Cabin Hero Frame */}
      <Box
        sx={{
          position: "relative",
          width: "100%",
          overflow: "hidden",
          pt: { xs: 9, md: 10 },
          borderBottom: `4px solid ${BRASS_GOLD}`,
          boxShadow: `0 12px 32px rgba(59, 36, 20, 0.22)`,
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
          eyebrow="⚓ ALLEPPEY MERMAID HOUSEBOATS • ALLEPPY & KUMARAKOM"
          title="Best Houseboats & Cruises in Alleppey & Kumarakom"
          subtitle="Step aboard luxury, premium, deluxe & normal houseboats (1 to 14 rooms), shikara rides, kayaking, speed boats & village tours across Alappuzha and Kumarakom."
        >
          <HeroActions waLink={defaultWa} />
        </Hero>
      </Box>

      {/* Teakwood Cabin Strip: 5 on top row, 5 on bottom row */}
      <Box
        sx={{
          background: `linear-gradient(90deg, ${TEAK_DARK} 0%, ${TEAK_MID} 50%, ${TEAK_DARK} 100%)`,
          borderTop: `1px solid ${BRASS_GOLD}`,
          borderBottom: `2px solid ${BRASS_GOLD}`,
          py: 2.75,
        }}
      >
        <Container maxWidth="lg">
          <Stack spacing={2}>
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: {
                  xs: "1fr",
                  sm: "repeat(2, 1fr)",
                  md: "repeat(5, 1fr)",
                },
                gap: 2,
                alignItems: "center",
              }}
            >
              {TOP_FEATURES.map(([Icon, label]) => (
                <Stack
                  key={label}
                  direction="row"
                  spacing={1.2}
                  sx={{ alignItems: "center" }}
                >
                  <Icon sx={{ color: BRASS_GOLD, fontSize: 20, flexShrink: 0 }} />
                  <Typography
                    variant="body2"
                    sx={{ fontWeight: 700, color: BRASS_LIGHT }}
                  >
                    {label}
                  </Typography>
                </Stack>
              ))}
            </Box>

            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: {
                  xs: "1fr",
                  sm: "repeat(2, 1fr)",
                  md: "repeat(5, 1fr)",
                },
                gap: 2,
                alignItems: "center",
              }}
            >
              {BOTTOM_FEATURES.map(([Icon, label]) => (
                <Stack
                  key={label}
                  direction="row"
                  spacing={1.2}
                  sx={{ alignItems: "center" }}
                >
                  <Icon sx={{ color: BRASS_GOLD, fontSize: 20, flexShrink: 0 }} />
                  <Typography
                    variant="body2"
                    sx={{ fontWeight: 700, color: BRASS_LIGHT }}
                  >
                    {label}
                  </Typography>
                </Stack>
              ))}
            </Box>
          </Stack>
        </Container>
      </Box>

      {/* Inside the Houseboat Collection */}
      <Container maxWidth="lg" component="section" sx={{ py: { xs: 5.5, md: 7.5 } }}>
        <Box
          sx={{
            background: `linear-gradient(180deg, #FFFFFF 0%, ${CABIN_DECK} 100%)`,
            border: `2px solid ${TEAK_MID}`,
            outline: `2px solid rgba(198, 151, 73, 0.45)`,
            outlineOffset: "-7px",
            borderRadius: 5,
            p: { xs: 3, md: 5 },
            boxShadow: `0 18px 40px rgba(59, 36, 20, 0.12)`,
          }}
        >
          <Box
            sx={{
              textAlign: "center",
              maxWidth: 740,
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
              <AnchorIcon sx={{ fontSize: 16, color: TEAK_MID }} />
              <Typography
                sx={{
                  fontSize: 12,
                  fontWeight: 800,
                  letterSpacing: 2,
                  textTransform: "uppercase",
                  color: TEAK_MID,
                }}
              >
                Aboard Our Fleet • Alleppey &amp; Kumarakom
              </Typography>
              <AutoAwesomeIcon sx={{ fontSize: 15, color: BRASS_GOLD }} />
            </Stack>

            <Typography
              component="h2"
              variant="h2"
              sx={{
                fontFamily: "serif",
                fontSize: { xs: 28, md: 38 },
                fontWeight: 700,
                color: TEAK_DARK,
                lineHeight: 1.18,
                mb: 1.25,
              }}
            >
              Explore Our Alleppey &amp; Kumarakom Backwater Collection
            </Typography>
            <Typography sx={{ fontSize: 15.5, color: "#3E342C", lineHeight: 1.65 }}>
              Experience the best houseboats and cruises in Alleppey (Alappuzha) and Kumarakom across luxury, premium, deluxe and normal categories (1 to 14 rooms), plus shikara boat rides, kayaking, speed boats and village tours.
            </Typography>
          </Box>

          <CategoryRowRotator rows={rows} whatsapp={whatsapp} />
        </Box>
      </Container>

      {/* Google Review Section */}
      <Container maxWidth="lg" component="section" sx={{ pt: 1, pb: 4.5 }}>
        <Box
          sx={{
            bgcolor: "#FFFFFF",
            border: `1.5px solid ${BRASS_GOLD}`,
            borderRadius: 4,
            p: { xs: 3.5, md: 4.5 },
            display: "flex",
            flexWrap: "wrap",
            gap: 2.5,
            alignItems: "center",
            justifyContent: "space-between",
            boxShadow: `0 12px 32px rgba(59, 36, 20, 0.08)`,
          }}
        >
          <Box>
            <Stack direction="row" spacing={0.5} sx={{ color: BRASS_GOLD, mb: 1 }}>
              {[0, 1, 2, 3, 4].map((i) => (
                <StarIcon key={i} sx={{ fontSize: 22 }} />
              ))}
            </Stack>
            <Typography
              component="h2"
              variant="h2"
              sx={{
                fontFamily: "serif",
                fontSize: { xs: 24, md: 28 },
                fontWeight: 700,
                color: TEAK_DARK,
                mb: 0.5,
              }}
            >
              Enjoyed your Alleppey or Kumarakom trip? Leave a Google review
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
              bgcolor: TEAK_DARK,
              color: BRASS_LIGHT,
              border: `1px solid ${BRASS_GOLD}`,
              textTransform: "none",
              px: 3.5,
              py: 1.2,
              borderRadius: 2.5,
              fontWeight: 700,
              "&:hover": { bgcolor: TEAK_MID, color: "#FFFFFF" },
            }}
          >
            Review us on Google
          </Button>
        </Box>
      </Container>

      {/* FAQ Section */}
      <Container maxWidth="md" component="section" sx={{ pt: 1, pb: 4.5 }}>
        <Box
          sx={{
            bgcolor: "#FFFFFF",
            border: `1.5px solid rgba(92, 58, 33, 0.25)`,
            borderRadius: 4,
            p: { xs: 2.5, sm: 4 },
            boxShadow: `0 10px 28px rgba(59, 36, 20, 0.06)`,
          }}
        >
          <FaqSection
            faqs={HOME_FAQS}
            title="Alleppey & Kumarakom houseboat FAQs"
          />
        </Box>
      </Container>

      {/* Teak & Brass Cabin Enquiry Banner */}
      <Container maxWidth="lg" component="section" sx={{ pt: 1, pb: 9 }}>
        <Box
          sx={{
            background: `linear-gradient(135deg, ${TEAK_DARK} 0%, ${TEAK_MID} 100%)`,
            border: `2px solid ${BRASS_GOLD}`,
            borderRadius: 4.5,
            p: { xs: 4, md: 5.5 },
            display: "flex",
            flexWrap: "wrap",
            gap: 3,
            alignItems: "center",
            justifyContent: "space-between",
            color: "#FFFFFF",
            boxShadow: `0 18px 40px rgba(59, 36, 20, 0.2)`,
          }}
        >
          <Box sx={{ maxWidth: 660 }}>
            <Typography
              sx={{
                fontSize: 11.5,
                fontWeight: 800,
                letterSpacing: 1.8,
                textTransform: "uppercase",
                color: BRASS_GOLD,
                mb: 0.75,
              }}
            >
              Captain’s Desk • Alleppey &amp; Kumarakom
            </Typography>
            <Typography
              component="h2"
              variant="h2"
              sx={{
                fontFamily: "serif",
                fontSize: { xs: 26, md: 33 },
                fontWeight: 700,
                color: BRASS_LIGHT,
                mb: 1,
              }}
            >
              Planning your Alleppey or Kumarakom cruise?
            </Typography>
            <Typography sx={{ color: "#EFE6D5", fontSize: 15.5, lineHeight: 1.6 }}>
              Share your dates, preferred location (Alleppey or Kumarakom), and group size (1 to 14 rooms). Our team will arrange the best houseboat or boat ride on WhatsApp.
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
              border: `1px solid ${BRASS_LIGHT}`,
              textTransform: "none",
              px: 3.75,
              py: 1.35,
              borderRadius: 2.5,
              fontWeight: 700,
              fontSize: 15,
              boxShadow: "0 8px 22px rgba(0, 168, 89, 0.35)",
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