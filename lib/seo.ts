import type { Metadata } from "next";

export const SITE_NAME = "Alleppey Mermaid Houseboats";
export const DEFAULT_SITE_URL = "https://alleppeymermaidhouseboats.com";
export const DEFAULT_OG = "/og-image.jpg";

export const CORE_SERVICES: string[] = [
  "Luxury Houseboat",
  "Premium Houseboat",
  "Deluxe Houseboat",
  "Normal Houseboat",
  "Backwater Cruise",
  "Shikara",
  "Kayaking",
  "Speed Boat",
  "Village Tour",
];

export const ROOM_COUNTS: number[] = [
  1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14,
];

export const LOCATIONS: string[] = [
  "alleppey",
  "alappuzha",
  "punnamada",
  "kumarakom",
  "kuttanad",
  "vembanad lake",
  "kerala",
];

const PRIMARY_LOCATIONS = [
  "alleppey",
  "alappuzha",
  "punnamada",
  "kumarakom",
  "kerala",
];

const HOUSEBOAT_NOUNS = [
  "houseboat",
  "houseboats",
  "house boat",
  "boat house",
  "boathouse",
  "cruise",
  "backwater cruise",
  "kettuvallam",
];

const HOUSEBOAT_MODIFIERS = [
  "",
  "best",
  "top",
  "luxury",
  "premium",
  "deluxe",
  "normal",
  "budget",
  "ac",
  "private",
  "day cruise",
  "overnight",
  "honeymoon",
  "family",
  "group",
];

const BOOKING_INTENT_SUFFIXES = [
  "booking",
  "packages",
  "price",
  "tariff",
  "stay",
  "tour",
  "whatsapp booking",
];

// 1. Clean Houseboat & Cruise Matrix across Alleppey, Alappuzha, Punnamada & Kumarakom
const HOUSEBOAT_MATRIX: string[] = HOUSEBOAT_MODIFIERS.flatMap((mod) =>
  HOUSEBOAT_NOUNS.flatMap((noun) => {
    const base = mod ? `${mod} ${noun}` : noun;
    return PRIMARY_LOCATIONS.flatMap((loc) => [
      `${base} ${loc}`,
      `${base} in ${loc}`,
    ]);
  })
);

const INTENT_MATRIX: string[] = [
  "houseboat",
  "luxury houseboat",
  "premium houseboat",
  "deluxe houseboat",
  "backwater cruise",
  "shikara boat",
  "kayaking",
  "village tour",
].flatMap((service) =>
  BOOKING_INTENT_SUFFIXES.flatMap((suf) => [
    `${service} ${suf} alleppey`,
    `${service} ${suf} alappuzha`,
    `${service} ${suf} kumarakom`,
  ])
);

// 2. All 1 to 14 Bedroom / Room / BHK Variants (Alleppey, Alappuzha & Kumarakom)
const ROOM_VARIANTS: string[] = ROOM_COUNTS.flatMap((n) => [
  `${n} bedroom houseboat alleppey`,
  `${n} bedroom houseboat alappuzha`,
  `${n} bedroom houseboat kumarakom`,
  `${n} room houseboat alleppey`,
  `${n} room houseboat alappuzha`,
  `${n} room houseboat punnamada`,
  `${n} bhk houseboat alleppey`,
  `best ${n} bedroom houseboat alappuzha`,
  `luxury ${n} bedroom houseboat alleppey`,
]);

// 3. Shikara, Kayaking, Speed Boat, Cruise & Village Tour Matrix
const ACTIVITY_GROUPS = [
  {
    nouns: [
      "shikara",
      "shikara boat",
      "shikara ride",
      "shikara boat ride",
      "shikkara boat",
    ],
    modifiers: ["", "best", "luxury", "private", "sunrise", "sunset", "couple", "family"],
  },
  {
    nouns: [
      "kayaking",
      "kayak ride",
      "backwater kayaking",
      "canal kayaking",
      "guided kayaking",
    ],
    modifiers: ["", "best", "sunrise", "sunset", "morning", "evening", "guided"],
  },
  {
    nouns: [
      "speed boat",
      "speedboat",
      "speed boat ride",
      "motor boat ride",
    ],
    modifiers: ["", "best", "private", "family", "backwater"],
  },
  {
    nouns: [
      "village tour",
      "backwater village tour",
      "canoe tour",
      "kuttanad village tour",
      "backwater cruise",
      "cruise",
    ],
    modifiers: ["", "best", "traditional", "authentic", "morning", "sunset", "family"],
  },
];

const ACTIVITY_MATRIX: string[] = ACTIVITY_GROUPS.flatMap(({ nouns, modifiers }) =>
  nouns.flatMap((noun) =>
    modifiers.flatMap((mod) => {
      const phrase = mod ? `${mod} ${noun}` : noun;
      return [
        `${phrase} alleppey`,
        `${phrase} in alleppey`,
        `${phrase} alappuzha`,
        `${phrase} in alappuzha`,
        `${phrase} punnamada`,
        `${phrase} kumarakom`,
        `${phrase} in kumarakom`,
      ];
    })
  )
);

// 4. Brand, Pickup/Drop & Direct High-Intent Queries
const BRAND_KEYWORDS: string[] = [
  "alleppey mermaid houseboats",
  "alleppey mermaid houseboat",
  "alappuzha mermaid houseboats",
  "kumarakom mermaid houseboats",
  "mermaid houseboats alleppey",
  "mermaid houseboats alappuzha",
  "mermaid houseboats punnamada",
  "mermaid houseboats kumarakom",
  "alleppey mermaid cruise",
  "alleppey mermaid shikara",
  "alleppey mermaid kayaking",
  "alleppey mermaid speed boat",
  "alleppey mermaid village tour",
  "houseboat with pickup and drop alleppey",
  "houseboat pickup and drop facility alappuzha",
  "houseboat pickup and drop kumarakom",
];

// 5. Multilingual Keywords (Malayalam, Tamil, Hindi, Telugu, Kannada)
const MULTILANG_KEYWORDS: string[] = [
  // Malayalam & Manglish
  "ആലപ്പുഴ ഹൗസ് ബോട്ട്",
  "ആലപ്പുഴ ഹൗസ്ബോട്ട്",
  "ആലപ്പുഴ ബോട്ട് ഹൗസ്",
  "ബെസ്റ്റ് ഹൗസ് ബോട്ട്സ് ഇൻ ആലപ്പുഴ",
  "ബെസ്റ്റ് ക്രൂസ് ഇൻ ആലപ്പുഴ",
  "പുന്നമട ഹൗസ് ബോട്ട്",
  "കുമരകം ഹൗസ് ബോട്ട്",
  "ആലപ്പുഴ കായൽ യാത്ര",
  "ലക്ഷ്വറി ഹൗസ് ബോട്ട് ആലപ്പുഴ",
  "പ്രീമിയം ഹൗസ് ബോട്ട് ആലപ്പുഴ",
  "ഡീലക്സ് ഹൗസ് ബോട്ട് ആലപ്പുഴ",
  "നോർമൽ ഹൗസ് ബോട്ട് ആലപ്പുഴ",
  "ശിക്കാര ബോട്ട് ആലപ്പുഴ",
  "കയാക്കിംഗ് ആലപ്പുഴ",
  "സ്പീഡ് ബോട്ട് ആലപ്പുഴ",
  "വില്ലേജ് ടൂർ ആലപ്പുഴ",
  "കുട്ടനാട് വില്ലേജ് ടൂർ",
  "കെട്ടുവള്ളം ആലപ്പുഴ",
  "alleppey houseboat malayalam",
  "alappuzha houseboat malayalam",
  "kumarakom houseboat malayalam",

  // Tamil
  "ஆலப்புழா போட் ஹவுஸ்",
  "ஆலப்புழா ஹவுஸ் போட்",
  "குமரகம் போட் ஹவுஸ்",
  "பெஸ்ட் போட் ஹவுஸ் ஆலப்புழா",
  "ஷிகாரா போட் சவாரி ஆலப்புழா",
  "கயாக்கிங் ஆலப்புழா",
  "வில்லேஜ் டூர் ஆலப்புழா",
  "alleppey boat house tamil",

  // Hindi
  "अलेप्पी हाउसबोट",
  "अलाप्पुझा हाउसबोट",
  "कुमारकोम हाउसबोट",
  "बेस्ट हाउसबोट इन अलेप्पी",
  "शिकारा राइड अलेप्पी",
  "कयाकिंग अलेप्पी",
  "विलेज टूर अलेप्पी",
  "alleppey houseboat hindi",

  // Telugu & Kannada
  "అలెప్పీ హౌస్ బోట్",
  "కుమరకోమ్ హౌస్ బోట్",
  "ಅಲೆಪ್ಪಿ ಹೌಸ್ ಬೋಟ್",
  "ಕುಮರಕೋಮ್ ಹೌಸ್ ಬೋಟ್",
];

// Curated high-impact core list used in <meta name="keywords"> (avoids repetition bloat)
export const CORE_META_KEYWORDS: string[] = [
  "alleppey mermaid houseboats",
  "best houseboats in alleppey",
  "best houseboats in alappuzha",
  "best houseboats in kumarakom",
  "best cruise in alleppey",
  "best cruise in alappuzha",
  "best cruise in kumarakom",
  "houseboats in alleppey",
  "houseboats in alappuzha",
  "punnamada houseboat alleppey",
  "kumarakom houseboat booking",
  "1 to 14 bedroom houseboat alleppey",
  "1 bedroom houseboat alappuzha",
  "2 bedroom houseboat alappuzha",
  "3 bedroom houseboat alappuzha",
  "luxury houseboat alleppey",
  "premium houseboat alappuzha",
  "deluxe houseboat alleppey",
  "normal houseboat alappuzha",
  "best shikara boat in alleppey",
  "shikara boat ride alappuzha",
  "shikara boat kumarakom",
  "best kayaking in alleppey",
  "kayaking in alappuzha",
  "kayaking in kumarakom",
  "best village tour in alleppey",
  "village tour alappuzha",
  "kuttanad village tour",
  "speed boat ride alleppey",
  "houseboat pickup and drop facility alleppey",
  "ആലപ്പുഴ ഹൗസ് ബോട്ട്",
  "പുന്നമട ഹൗസ് ബോട്ട്",
  "കുമരകം ഹൗസ് ബോട്ട്",
  "അलेप्पी हाउसबोट",
  "ஆலப்புழா போட் ஹவுஸ்",
];

export const BASE_KEYWORDS: string[] = Array.from(
  new Set([
    ...BRAND_KEYWORDS,
    ...HOUSEBOAT_MATRIX,
    ...INTENT_MATRIX,
    ...ROOM_VARIANTS,
    ...ACTIVITY_MATRIX,
    ...MULTILANG_KEYWORDS,
  ])
);

export const AREAS_SERVED: string[] = [
  "Alleppey",
  "Alappuzha",
  "Punnamada",
  "Finishing Point",
  "Vembanad Lake",
  "Kuttanad",
  "Kumarakom",
  "Kerala",
];

export const siteUrl = (): string =>
  (process.env.NEXT_PUBLIC_SITE_URL || DEFAULT_SITE_URL).replace(/\/$/, "");

export const absoluteUrl = (path: string = "/"): string =>
  `${siteUrl()}${path.startsWith("/") ? path : `/${path}`}`;

const MAX_META_KEYWORDS = 65;

export function mergeKeywords(
  ...lists: Array<string[] | string | undefined>
): string[] {
  const out = new Set<string>();
  for (const l of lists) {
    const items = typeof l === "string" ? l.split(",") : l ?? [];
    for (const k of items) {
      const t = k.trim().toLowerCase();
      if (t) {
        out.add(t);
        if (out.size >= MAX_META_KEYWORDS) {
          return [...out];
        }
      }
    }
  }
  return [...out];
}

interface MetaOptions {
  title: string;
  description: string;
  path: string;
  image?: string;
  keywords?: string[];
  noindex?: boolean;
}

export function buildMetadata({
  title,
  description,
  path,
  image,
  keywords,
  noindex,
}: MetaOptions): Metadata {
  const img = absoluteUrl(image || DEFAULT_OG);
  const canonicalUrl = absoluteUrl(path);

  return {
    metadataBase: new URL(siteUrl()),
    title: { absolute: title },
    description,
    keywords: mergeKeywords(keywords, CORE_META_KEYWORDS, BASE_KEYWORDS),
    alternates: { canonical: canonicalUrl },
    robots: noindex ? { index: false, follow: false } : undefined,
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      locale: "en_IN",
      title,
      description,
      url: canonicalUrl,
      images: [{ url: img, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [img],
    },
  };
}