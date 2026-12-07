import type { Metadata } from "next";

export const SITE_NAME = "Alleppey Mermaid Houseboats";
export const DEFAULT_SITE_URL = "https://alleppeymermaidhouseboats.com";
export const DEFAULT_OG = "/og-image.jpg";

export const CORE_SERVICES: string[] = [
  "Luxury Houseboat",
  "Premium Houseboat",
  "Deluxe Houseboat",
  "Normal Houseboat",
  "Shikara",
  "Kayaking",
  "Speed Boat",
  "Village Tour",
];

export const ROOM_COUNTS: number[] = [
  1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14,
];

const LOCATIONS = [
  "alleppey",
  "alappuzha",
  "kerala",
  "kuttanad",
  "vembanad",
  "vembanad lake",
  "punnamada",
  "kumarakom",
];

const HOUSEBOAT_NOUNS = [
  "houseboat",
  "houseboats",
  "house boat",
  "house boats",
  "boat house",
  "boat houses",
  "boathouse",
  "boathouses",
  "backwater houseboat",
  "backwater houseboats",
  "kettuvallam",
  "kettuvallam houseboat",
];

const HOUSEBOAT_MODIFIERS = [
  "",
  "best",
  "top",
  "top 10",
  "luxury",
  "premium",
  "deluxe",
  "normal",
  "standard",
  "budget",
  "cheap",
  "affordable",
  "ac",
  "non ac",
  "private",
  "day cruise",
  "overnight",
  "night stay",
  "1 night 2 days",
  "2 days 1 night",
  "honeymoon",
  "family",
  "couple",
  "group",
  "corporate",
  "wedding",
  "big",
  "large",
  "super luxury",
  "ultra luxury",
  "traditional",
  "wooden",
  "upper deck",
  "glass covered",
];

const BOOKING_INTENT_SUFFIXES = [
  "",
  "booking",
  "online booking",
  "packages",
  "package",
  "tariff",
  "price",
  "prices",
  "rate",
  "rates",
  "cost",
  "charges",
  "rent",
  "rental",
  "hire",
  "stay",
  "cruise",
  "tour",
  "trip",
  "contact number",
  "phone number",
  "whatsapp booking",
  "offers",
  "deals",
  "near me",
];

// 1. Massive Houseboat Keyword Matrix (Modifier + Noun + Location + Intent)
const HOUSEBOAT_MATRIX: string[] = HOUSEBOAT_MODIFIERS.flatMap((mod) =>
  HOUSEBOAT_NOUNS.slice(0, 7).flatMap((noun) => {
    const base = mod ? `${mod} ${noun}` : noun;
    return [
      `${base} alleppey`,
      `${base} in alleppey`,
      `${base} alappuzha`,
      `${base} in alappuzha`,
      `${base} kerala`,
      `${base} in kerala`,
      `${base} kuttanad`,
      `${base} punnamada`,
      `${base} vembanad lake`,
      ...BOOKING_INTENT_SUFFIXES.filter(Boolean).flatMap((suf) => [
        `${base} ${suf} alleppey`,
        `${base} ${suf} alappuzha`,
        `${base} ${suf} kerala`,
      ]),
    ];
  })
);

// 2. All 1 to 14 Room / BHK / Bedroom Variants
const ROOM_VARIANTS: string[] = ROOM_COUNTS.flatMap((n) => [
  `${n} room houseboat alleppey`,
  `${n} room houseboat alappuzha`,
  `${n} room houseboat in alleppey`,
  `${n} room houseboat in alappuzha`,
  `${n} room boat house alleppey`,
  `${n} room boat house alappuzha`,
  `${n} bhk houseboat alleppey`,
  `${n} bhk houseboat alappuzha`,
  `${n} bhk boat house alleppey`,
  `${n} bedroom houseboat alleppey`,
  `${n} bedroom houseboat alappuzha`,
  `${n} boat houseboat alleppey`,
  `${n} boat alleppey`,
  `${n} room houseboat booking alleppey`,
  `${n} room houseboat packages alleppey`,
  `${n} room houseboat price alleppey`,
  `${n} room houseboat tariff alleppey`,
  `best ${n} room houseboat alleppey`,
  `best ${n} bhk houseboat alleppey`,
  `luxury ${n} room houseboat alleppey`,
  `luxury ${n} bhk houseboat alleppey`,
  `premium ${n} room houseboat alleppey`,
  `deluxe ${n} room houseboat alleppey`,
  `ac ${n} room houseboat alleppey`,
]);

// 3. Shikara, Kayaking, Speed Boat & Village Tour Full Matrix
const ACTIVITY_GROUPS = [
  {
    nouns: [
      "shikara",
      "shikara boat",
      "shikara ride",
      "shikara boat ride",
      "shikara boating",
      "shikara cruise",
      "shikkara",
      "shikkara boat",
      "shikkara ride",
    ],
    modifiers: ["", "best", "luxury", "private", "sunrise", "sunset", "morning", "evening", "2 hour", "3 hour", "half day", "couple", "family"],
  },
  {
    nouns: [
      "kayaking",
      "kayak",
      "kayak ride",
      "kayak tour",
      "kayaking tour",
      "backwater kayaking",
      "canal kayaking",
      "guided kayaking",
    ],
    modifiers: ["", "best", "sunrise", "sunset", "morning", "evening", "beginner", "couple", "group", "guided"],
  },
  {
    nouns: [
      "speed boat",
      "speedboat",
      "speed boat ride",
      "speedboat ride",
      "speed boating",
      "motor boat",
      "motor boat ride",
    ],
    modifiers: ["", "best", "fast", "private", "family", "group", "backwater", "lake"],
  },
  {
    nouns: [
      "village tour",
      "backwater village tour",
      "canoe tour",
      "canoe ride",
      "country boat ride",
      "country boat tour",
      "kuttanad tour",
      "paddy field tour",
      "backwater tour",
      "boating",
      "boat ride",
      "boat tour",
      "padagu ride",
      "thoni ride",
    ],
    modifiers: ["", "best", "traditional", "authentic", "morning", "sunset", "half day", "full day", "family", "kerala"],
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
        `${phrase} kerala`,
        `${phrase} kuttanad`,
        `${phrase} booking alleppey`,
        `${phrase} packages alleppey`,
        `${phrase} price alleppey`,
        `${phrase} rate alappuzha`,
      ];
    })
  )
);

// 4. Brand & Direct High-Intent Queries
const BRAND_KEYWORDS: string[] = [
  "alleppey mermaid houseboats",
  "alleppey mermaid houseboat",
  "alappuzha mermaid houseboats",
  "mermaid houseboats alleppey",
  "mermaid houseboat alappuzha",
  "alleppey mermaid boat house",
  "alleppey mermaid houseboats booking",
  "alleppey mermaid houseboats packages",
  "alleppey mermaid houseboats price",
  "alleppey mermaid houseboats tariff",
  "alleppey mermaid houseboats contact",
  "alleppey mermaid houseboats whatsapp",
  "alleppey mermaid houseboats reviews",
  "alleppey mermaid houseboats punnamada",
  "alleppey mermaid shikara",
  "alleppey mermaid kayaking",
  "alleppey mermaid speed boat",
  "alleppey mermaid village tour",
];

// 5. Multilingual Keywords (Malayalam, Tamil, Hindi, Telugu, Kannada)
const MULTILANG_KEYWORDS: string[] = [
  // Malayalam & Manglish
  "ആലപ്പുഴ ഹൗസ് ബോട്ട്",
  "ആലപ്പുഴ ഹൗസ്ബോട്ട്",
  "ആലപ്പുഴ ബോട്ട് ഹൗസ്",
  "ഹൗസ് ബോട്ട് ആലപ്പുഴ",
  "ഹൗസ്ബോട്ട് ആലപ്പുഴ",
  "ബെസ്റ്റ് ഹൗസ് ബോട്ട് ആലപ്പുഴ",
  "ബെസ്റ്റ് ഹൗസ് ബോട്ട്സ് ഇൻ ആലപ്പുഴ",
  "ഏറ്റവും നല്ല ഹൗസ് ബോട്ട് ആലപ്പുഴ",
  "ആലപ്പുഴ ബാക്ക് വാട്ടർ",
  "ആലപ്പുഴ ബാക്ക് വാട്ടർ ഹൗസ് ബോട്ട്",
  "ആലപ്പുഴ കായൽ യാത്ര",
  "ഹൗസ് ബോട്ട് ബുക്കിംഗ് ആലപ്പുഴ",
  "ഹൗസ് ബോട്ട് നിരക്കുകൾ ആലപ്പുഴ",
  "ഹൗസ് ബോട്ട് വാടക ആലപ്പുഴ",
  "ആലപ്പുഴ ലക്ഷ്വറി ഹൗസ് ബോട്ട്",
  "ലക്ഷ്വറി ഹൗസ് ബോട്ട് ആലപ്പുഴ",
  "ലക്ഷ്വറി ഹൗസ് ബോട്ട്സ് ഇൻ ആലപ്പുഴ",
  "പ്രീമിയം ഹൗസ് ബോട്ട് ആലപ്പുഴ",
  "പ്രീമിയം ഹൗസ് ബോട്ട്സ് ഇൻ ആലപ്പുഴ",
  "ഡീലക്സ് ഹൗസ് ബോട്ട് ആലപ്പുഴ",
  "ഡീലക്സ് ഹൗസ് ബോട്ട്സ് ഇൻ ആലപ്പുഴ",
  "നോർമൽ ഹൗസ് ബോട്ട് ആലപ്പുഴ",
  "സാധാരണ ഹൗസ് ബോട്ട് ആലപ്പുഴ",
  "ബജറ്റ് ഹൗസ് ബോട്ട് ആലപ്പുഴ",
  "കുറഞ്ഞ നിരക്കിൽ ഹൗസ് ബോട്ട് ആലപ്പുഴ",
  "ശിങ്കാര",
  "ശിക്കാര",
  "ആലപ്പുഴ ശിങ്കാര ബോട്ട്",
  "ശിക്കാര ബോട്ട് യാത്ര ആലപ്പുഴ",
  "ശിങ്കാര ബോട്ട് ബുക്കിംഗ് ആലപ്പുഴ",
  "കയാക്കിംഗ്",
  "കയാക്കിംഗ് ആലപ്പുഴ",
  "ആലപ്പുഴ കയാക്കിംഗ്",
  "കയാക്കിംഗ് ബുക്കിംഗ് ആലപ്പുഴ",
  "സ്പീഡ് ബോട്ട്",
  "സ്പീഡ് ബോട്ട് ആലപ്പുഴ",
  "ആലപ്പുഴ സ്പീഡ് ബോട്ട്",
  "സ്പീഡ് ബോട്ട് യാത്ര ആലപ്പുഴ",
  "ടൂർ വില്ലേജ്",
  "ടൂർ വില്ലേജ് ആലപ്പുഴ",
  "വില്ലേജ് ടൂർ ആലപ്പുഴ",
  "ആലപ്പുഴ വില്ലേജ് ടൂർ",
  "കുട്ടനാട് വില്ലേജ് ടൂർ",
  "ആലപ്പുഴ ബോട്ടിംഗ്",
  "ബോട്ടിംഗ് ആലപ്പുഴ",
  "ആലപ്പുഴ ബോട്ട് യാത്ര",
  "ആലപ്പുഴ ടൂർ",
  "ആലപ്പുഴ ടൂർ പാക്കേജ്",
  "ഡേ ക്രൂയിസ് ആലപ്പുഴ",
  "ഓവർനൈറ്റ് ഹൗസ് ബോട്ട് ആലപ്പുഴ",
  "ഫാമിലി ഹൗസ് ബോട്ട് ആലപ്പുഴ",
  "ഹണിമൂൺ ഹൗസ് ബോട്ട് ആലപ്പുഴ",
  "കപ്പിൾ ഹൗസ് ബോട്ട് ആലപ്പുഴ",
  "ഗ്രൂപ്പ് ഹൗസ് ബോട്ട് ആലപ്പുഴ",
  "വേമ്പനാട് കായൽ യാത്ര",
  "പുന്നമട ഹൗസ് ബോട്ട്",
  "കെട്ടുവള്ളം ആലപ്പുഴ",
  "വള്ളം യാത്ര ആലപ്പുഴ",
  "alleppey houseboat malayalam",
  "best houseboat in alleppey malayalam",
  "luxury houseboat alleppey malayalam",
  "premium houseboat alleppey malayalam",
  "deluxe houseboat alleppey malayalam",
  "shikara ride alleppey malayalam",
  "kayaking alleppey malayalam",
  "speed boat alleppey malayalam",
  "village tour alleppey malayalam",

  // Tamil & Tanglish
  "ஆலப்புழா போட் ஹவுஸ்",
  "ஆலப்புழா ஹவுஸ் போட்",
  "போட் ஹவுஸ் ஆலப்புழா",
  "பெஸ்ட் போட் ஹவுஸ் ஆலப்புழா",
  "போட் ஹவுஸ் புக்கிங் ஆலப்புழா",
  "போட் ஹவுஸ் கட்டணம் ஆலப்புழா",
  "லக்சரி போட் ஹவுஸ் ஆலப்புழா",
  "பிரீமியம் போட் ஹவுஸ் ஆலப்புழா",
  "டீலக்ஸ் போட் ஹவுஸ் ஆலப்புழா",
  "நார்மல் போட் ஹவுஸ் ஆலப்புழா",
  "பட்ஜெட் போட் ஹவுஸ் ஆலப்புழா",
  "ஷிகாரா போட் சவாரி ஆலப்புழா",
  "கயாக்கிங் ஆலப்புழா",
  "ஸ்பீட் போட் ஆலப்புழா",
  "வில்லேஜ் டூர் ஆலப்புழா",
  "டே க்ரூஸ் ஆலப்புழா",
  "படகு பயணம் ஆலப்புழா",
  "கெட்டுவல்லம் ஆலப்புழா",
  "alleppey boat house tamil",
  "best houseboat in alleppey tamil",
  "luxury houseboat alleppey tamil",
  "premium houseboat alleppey tamil",
  "deluxe houseboat alleppey tamil",
  "shikara ride alleppey tamil",
  "kayaking alleppey tamil",
  "speed boat alleppey tamil",
  "village tour alleppey tamil",

  // Hindi & Hinglish
  "अलेप्पी हाउसबोट",
  "अलेप्पी बोट हाउस",
  "हाउसबोट अलेप्पी",
  "बेस्ट हाउसबोट इन अलेप्पी",
  "हाउसबोट बुकिंग अलेप्पी",
  "हाउसबोट किराया अलेप्पी",
  "लक्ज़री हाउसबोट अलेप्पी",
  "प्रीमियम हाउसबोट अलेप्पी",
  "डीलक्स हाउसबोट अलेप्पी",
  "नॉर्मल हाउसबोट अलेप्पी",
  "बजट हाउसबोट अलेप्पी",
  "शिकारा राइड अलेप्पी",
  "कयाकिंग अलेप्पी",
  "स्पीड बोट अलेप्पी",
  "विलेज टूर अलेप्पी",
  "केरल बैकवाटर्स टूर",
  "alleppey houseboat hindi",
  "best houseboat in alleppey hindi",
  "luxury houseboat alleppey hindi",
  "shikara ride alleppey hindi",
  "kayaking alleppey hindi",
  "speed boat alleppey hindi",
  "village tour alleppey hindi",

  // Telugu & Tenglish
  "అలెప్పీ హౌస్ బోట్",
  "అలెప్పీ బోట్ హౌస్",
  "బెస్ట్ హౌస్ బోట్ ఇన్ అలెప్పీ",
  "హౌస్ బోట్ బుకింగ్ అలెప్పీ",
  "లగ్జరీ హౌస్ బోట్ అలెప్పీ",
  "ప్రీమియం హౌస్ బోట్ అలెప్పీ",
  "డీలక్స్ హౌస్ బోట్ అలెప్పీ",
  "షికారా బోట్ రైడ్ అలెప్పీ",
  "కయాకింగ్ అలెప్పీ",
  "స్పీడ్ బోట్ అలెప్పీ",
  "విలేజ్ టూర్ అలెప్పీ",
  "alleppey houseboat telugu",
  "best houseboat in alleppey telugu",

  // Kannada & Kanglish
  "ಅಲೆಪ್ಪಿ ಹೌಸ್ ಬೋಟ್",
  "ಅಲೆಪ್ಪಿ ಬೋಟ್ ಹೌಸ್",
  "ಬೆಸ್ಟ್ ಹೌಸ್ ಬೋಟ್ ಇನ್ ಅಲೆಪ್ಪಿ",
  "ಹೌಸ್ ಬೋಟ್ ಬುಕಿಂಗ್ ಅಲೆಪ್ಪಿ",
  "ಲಕ್ಸುರಿ ಹೌಸ್ ಬೋಟ್ ಅಲೆಪ್ಪಿ",
  "ಪ್ರೀಮಿಯಂ ಹೌಸ್ ಬೋಟ್ ಅಲೆಪ್ಪಿ",
  "ಡಿಲಕ್ಸ್ ಹೌಸ್ ಬೋಟ್ ಅಲೆಪ್ಪಿ",
  "ಶಿಕಾರಾ ಬೋಟ್ ರೈಡ್ ಅಲೆಪ್ಪಿ",
  "ಕಯಾಕಿಂಗ್ ಅಲೆಪ್ಪಿ",
  "ಸ್ಪೀಡ್ ಬೋಟ್ ಅಲೆಪ್ಪಿ",
  "ವಿಲೇಜ್ ಟೂರ್ ಅಲೆಪ್ಪಿ",
  "alleppey houseboat kannada",
  "best houseboat in alleppey kannada",
];

export const BASE_KEYWORDS: string[] = Array.from(
  new Set([
    ...BRAND_KEYWORDS,
    ...HOUSEBOAT_MATRIX,
    ...ROOM_VARIANTS,
    ...ACTIVITY_MATRIX,
    ...MULTILANG_KEYWORDS,
  ])
);

export const AREAS_SERVED: string[] = [
  "Alleppey",
  "Alappuzha",
  "Punnamada",
  "Vembanad Lake",
  "Kuttanad",
  "Kumarakom",
  "Kerala",
];

export const siteUrl = (): string =>
  (process.env.NEXT_PUBLIC_SITE_URL || DEFAULT_SITE_URL).replace(/\/$/, "");

export const absoluteUrl = (path: string = "/"): string =>
  `${siteUrl()}${path.startsWith("/") ? path : `/${path}`}`;

export function mergeKeywords(
  ...lists: Array<string[] | string | undefined>
): string[] {
  const out = new Set<string>();
  for (const l of lists) {
    const items = typeof l === "string" ? l.split(",") : l ?? [];
    for (const k of items) {
      const t = k.trim().toLowerCase();
      if (t) out.add(t);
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
    keywords: mergeKeywords(keywords, BASE_KEYWORDS),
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