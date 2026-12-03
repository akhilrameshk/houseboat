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

export const ROOM_COUNTS: number[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14];

const ROOM_VARIANTS: string[] = ROOM_COUNTS.flatMap((n) => [
  `${n} room houseboat alleppey`,
  `${n} room houseboat alappuzha`,
  `${n} room boat house alleppey`,
  `${n} bhk houseboat alleppey`,
  `${n} bhk houseboat alappuzha`,
  `${n} bhk boat house alleppey`,
  `${n} bedroom houseboat alleppey`,
  `${n} bedroom houseboat alappuzha`,
  `${n} boat houseboat alleppey`,
  `${n} boat alleppey`,
  `${n} room houseboat booking alleppey`,
  `${n} room houseboat packages alleppey`,
  `luxury ${n} bhk houseboat alleppey`,
  `${n} room luxury houseboat alleppey`,
]);

const MULTILANG_KEYWORDS: string[] = [
  // Malayalam
  "ആലപ്പുഴ ഹൗസ് ബോട്ട്", "ആലപ്പുഴ ബോട്ട് ഹൗസ്", "ഹൗസ് ബോട്ട് ബുക്കിംഗ് ആലപ്പുഴ",
  "ഹൗസ് ബോട്ട് നിരക്കുകൾ ആലപ്പുഴ", "ലക്ഷ്വറി ഹൗസ് ബോട്ട് ആലപ്പുഴ", "പ്രീമിയം ഹൗസ് ബോട്ട് ആലപ്പുഴ",
  "ഡീലക്സ് ഹൗസ് ബോട്ട് ആലപ്പുഴ", "നോർമൽ ഹൗസ് ബോട്ട് ആലപ്പുഴ", "സാധാരണ ഹൗസ് ബോട്ട് ആലപ്പുഴ",
  "ബജറ്റ് ഹൗസ് ബോട്ട് ആലപ്പുഴ", "ശിക്കാര ബോട്ട് യാത്ര ആലപ്പുഴ", "കയാക്കിംഗ് ആലപ്പുഴ",
  "സ്പീഡ് ബോട്ട് ആലപ്പുഴ", "വില്ലേജ് ടൂർ ആലപ്പുഴ", "കുട്ടനാട് വില്ലേജ് ടൂർ",
  "ഡേ ക്രൂയിസ് ആലപ്പുഴ", "ഓവർനൈറ്റ് ഹൗസ് ബോട്ട് ആലപ്പുഴ", "ഫാമിലി ഹൗസ് ബോട്ട് ആലപ്പുഴ",
  "ഹണിമൂൺ ഹൗസ് ബോട്ട് ആലപ്പുഴ", "കപ്പിൾ ഹൗസ് ബോട്ട് ആലപ്പുഴ", "ഗ്രൂപ്പ് ഹൗസ് ബോട്ട് ആലപ്പുഴ",
  "1 റൂം ഹൗസ് ബോട്ട് ആലപ്പുഴ", "2 റൂം ഹൗസ് ബോട്ട് ആലപ്പുഴ", "3 റൂം ഹൗസ് ബോട്ട് ആലപ്പുഴ",
  "4 റൂം ഹൗസ് ബോട്ട് ആലപ്പുഴ", "5 റൂം ഹൗസ് ബോട്ട് ആലപ്പുഴ", "വലിയ ഹൗസ് ബോട്ട് ആലപ്പുഴ",
  "വേമ്പനാട് കായൽ യാത്ര", "പുന്നമട ഹൗസ് ബോട്ട്", "കുട്ടനാട് കായൽ യാത്ര",
  "നാടൻ തോണി യാത്ര ആലപ്പുഴ", "കാനോ യാത്ര ആലപ്പുഴ",
  "alleppey houseboat malayalam", "alappuzha boat house booking malayalam",
  "luxury houseboat alleppey malayalam", "premium houseboat alleppey malayalam",
  "deluxe houseboat alleppey malayalam", "normal houseboat alleppey malayalam",
  "shikara ride alleppey malayalam", "kayaking alleppey malayalam",
  "speed boat alleppey malayalam", "village tour alleppey malayalam",
  "1 bhk houseboat alleppey malayalam", "2 bhk houseboat alleppey malayalam",
  "3 bhk houseboat alleppey malayalam", "4 bhk houseboat alleppey malayalam",
  "family houseboat alleppey malayalam", "group houseboat alleppey malayalam",
  "kerala backwaters malayalam", "alleppey mermaid houseboats malayalam",

  // Tamil
  "ஆலப்புழா போட் ஹவுஸ்", "ஆலப்புழா ஹவுஸ் போட்", "போட் ஹவுஸ் புக்கிங் ஆலப்புழா",
  "போட் ஹவுஸ் கட்டணம் ஆலப்புழா", "லக்சரி போட் ஹவுஸ் ஆலப்புழா", "பிரீமியம் ஹவுஸ் போட் ஆலப்புழா",
  "டீலக்ஸ் போட் ஹவுஸ் ஆலப்புழா", "நார்மல் ஹவுஸ் போட் ஆலப்புழா", "பட்ஜெட் போட் ஹவுஸ் ஆலப்புழா",
  "ஷிகாரா போட் சவாரி ஆலப்புழா", "கயாக்கிங் ஆலப்புழா", "ஸ்பீட் போட் ஆலப்புழா",
  "வில்லேஜ் டூர் ஆலப்புழா", "டே க்ரூஸ் ஆலப்புழா", "ஓவர்நைட் ஹவுஸ் போட் ஆலப்புழா",
  "ஃபேமிலி போட் ஹவுஸ் ஆலப்புழா", "ஹனிமூன் ஹவுஸ் போட் ஆலப்புழா", "குரூப் ஹவுஸ் போட் ஆலப்புழா",
  "படகு பயணம் ஆலப்புழா", "கெட்டுவல்லம் ஆலப்புழா", "வேம்பநாடு ஏரி பயணம்",
  "குட்டநாடு டூர்", "கேரளா போட் ஹவுஸ்",
  "1 ரூம் போட் ஹவுஸ் ஆலப்புழா", "2 ரூம் போட் ஹவுஸ் ஆலப்புழா", "3 ரூம் போட் ஹவுஸ் ஆலப்புழா",
  "4 ரூம் போட் ஹவுஸ் ஆலப்புழா", "5 ரூம் போட் ஹவுஸ் ஆலப்புழா",
  "alleppey boat house tamil", "alleppey houseboat tamil", "boat house booking alleppey tamil",
  "luxury houseboat alleppey tamil", "premium houseboat alleppey tamil",
  "deluxe houseboat alleppey tamil", "normal houseboat alleppey tamil",
  "shikara ride alleppey tamil", "kayaking alleppey tamil", "speed boat alleppey tamil",
  "village tour alleppey tamil", "1 bhk houseboat alleppey tamil",
  "2 bhk houseboat alleppey tamil", "3 bhk houseboat alleppey tamil",
  "4 bhk houseboat alleppey tamil", "family houseboat alleppey tamil",
  "group houseboat alleppey tamil", "day cruise alleppey tamil",
  "kerala houseboat tamil", "boat ride alleppey tamil",
  "padagu alleppey tamil", "alleppey mermaid houseboats tamil",

  // Hindi
  "अलेप्पी हाउसबोट", "अलेप्पी बोट हाउस", "हाउसबोट बुकिंग अलेप्पी",
  "हाउसबोट किराया अलेप्पी", "लक्ज़री हाउसबोट अलेप्पी", "प्रीमियम हाउसबोट अलेप्पी",
  "डीलक्स हाउसबोट अलेप्पी", "नॉर्मल हाउसबोट अलेप्पी", "बजट हाउसबोट अलेप्पी",
  "शिकारा राइड अलेप्पी", "कयाकिंग अलेप्पी", "स्पीड बोट अलेप्पी",
  "विलेज टूर अलेप्पी", "डे क्रूज अलेप्पी", "ओवरनाइट हाउसबोट अलेप्पी",
  "फैमिली हाउसबोट अलेप्पी", "हनीमून हाउसबोट अलेप्पी", "ग्रुप हाउसबोट अलेप्पी",
  "केरल बैकवाटर्स टूर", "केरल हाउसबोट बुकिंग", "बोटिंग अलेप्पी",
  "alleppey houseboat hindi", "alleppey boat house hindi", "houseboat booking alleppey hindi",
  "luxury houseboat alleppey hindi", "premium houseboat alleppey hindi",
  "deluxe houseboat alleppey hindi", "normal houseboat alleppey hindi",
  "shikara ride alleppey hindi", "kayaking alleppey hindi", "speed boat alleppey hindi",
  "village tour alleppey hindi", "family houseboat alleppey hindi",
  "group houseboat alleppey hindi", "alleppey mermaid houseboats hindi",

  // Telugu
  "అలెప్పీ హౌస్ బోట్", "అలెప్పీ బోట్ హౌస్", "హౌస్ బోట్ బుకింగ్ అలెప్పీ",
  "లగ్జరీ హౌస్ బోట్ అలెప్పీ", "ప్రీమియం హౌస్ బోట్ అలెప్పీ", "డీలక్స్ హౌస్ బోట్ అలెప్పీ",
  "నార్మల్ హౌస్ బోట్ అలెప్పీ", "బడ్జెట్ హౌస్ బోట్ అలెప్పీ", "షికారా బోట్ రైడ్ అలెప్పీ",
  "కయాకింగ్ అలెప్పీ", "స్పీడ్ బోట్ అలెప్పీ", "విలేజ్ టూర్ అలెప్పీ",
  "డే క్రూజ్ అలెప్పీ", "ఫ్యామిలీ హౌస్ బోట్ అలెప్పీ", "హనీమూన్ హౌస్ బోట్ అలెప్పీ",
  "గ్రూప్ హౌస్ బోట్ అలెప్పీ", "కేరళ బ్యాక్ వాటర్స్ టూర్", "కేరళ హౌస్ బోట్ బుకింగ్",
  "బోటింగ్ అలెప్పీ",
  "alleppey houseboat telugu", "alleppey boat house telugu", "houseboat booking alleppey telugu",
  "luxury houseboat alleppey telugu", "premium houseboat alleppey telugu",
  "deluxe houseboat alleppey telugu", "normal houseboat alleppey telugu",
  "shikara ride alleppey telugu", "kayaking alleppey telugu", "speed boat alleppey telugu",
  "village tour alleppey telugu", "family houseboat alleppey telugu",
  "group houseboat alleppey telugu", "alleppey mermaid houseboats telugu",

  // Kannada
  "ಅಲೆಪ್ಪಿ ಹೌಸ್ ಬೋಟ್", "ಅಲೆಪ್ಪಿ ಬೋಟ್ ಹೌಸ್", "ಹೌಸ್ ಬೋಟ್ ಬುಕಿಂಗ್ ಅಲೆಪ್ಪಿ",
  "ಲಕ್ಸುರಿ ಹೌಸ್ ಬೋಟ್ ಅಲೆಪ್ಪಿ", "ಪ್ರೀಮಿಯಂ ಹೌಸ್ ಬೋಟ್ ಅಲೆಪ್ಪಿ", "ಡಿಲಕ್ಸ್ ಹೌಸ್ ಬೋಟ್ ಅಲೆಪ್ಪಿ",
  "ನಾರ್ಮಲ್ ಹೌಸ್ ಬೋಟ್ ಅಲೆಪ್ಪಿ", "ಬಜೆಟ್ ಹೌಸ್ ಬೋಟ್ ಅಲೆಪ್ಪಿ", "ಶಿಕಾರಾ ಬೋಟ್ ರೈಡ್ ಅಲೆಪ್ಪಿ",
  "ಕಯಾಕಿಂಗ್ ಅಲೆಪ್ಪಿ", "ಸ್ಪೀಡ್ ಬೋಟ್ ಅಲೆಪ್ಪಿ", "ವಿಲೇಜ್ ಟೂರ್ ಅಲೆಪ್ಪಿ",
  "ಡೇ ಕ್ರೂಸ್ ಅಲೆಪ್ಪಿ", "ಫ್ಯಾಮಿಲಿ ಹೌಸ್ ಬೋಟ್ ಅಲೆಪ್ಪಿ", "ಹನಿಮೂನ್ ಹೌಸ್ ಬೋಟ್ ಅಲೆಪ್ಪಿ",
  "ಗ್ರೂಪ್ ಹೌಸ್ ಬೋಟ್ ಅಲೆಪ್ಪಿ", "ಕೇರಳ ಬ್ಯಾಕ್ ವಾಟರ್ಸ್ ಟೂರ್", "ಕೇರಳ ಹೌಸ್ ಬೋಟ್ ಬುಕಿಂಗ್",
  "ಬೋಟಿಂಗ್ ಅಲೆಪ್ಪಿ",
  "alleppey houseboat kannada", "alleppey boat house kannada", "houseboat booking alleppey kannada",
  "luxury houseboat alleppey kannada", "premium houseboat alleppey kannada",
  "deluxe houseboat alleppey kannada", "normal houseboat alleppey kannada",
  "shikara ride alleppey kannada", "kayaking alleppey kannada", "speed boat alleppey kannada",
  "village tour alleppey kannada", "family houseboat alleppey kannada",
  "alleppey mermaid houseboats kannada",
];

const CORE_ENGLISH_KEYWORDS: string[] = [
  "luxury houseboat alleppey", "luxury houseboat alappuzha", "luxury houseboat booking alleppey",
  "luxury houseboat packages alleppey", "luxury houseboat tariff alleppey",
  "premium houseboat alleppey", "premium houseboat alappuzha", "premium houseboat booking alleppey",
  "premium houseboat packages alleppey", "premium houseboat tariff alleppey",
  "deluxe houseboat alleppey", "deluxe houseboat alappuzha", "deluxe houseboat booking alleppey",
  "deluxe houseboat packages alleppey", "deluxe houseboat tariff alleppey",
  "normal houseboat alleppey", "normal houseboat alappuzha", "standard houseboat alleppey",
  "standard houseboat alappuzha", "budget houseboat alleppey", "affordable houseboat alleppey",
  "normal houseboat booking alleppey",
  "shikara boat ride alleppey", "shikara ride alleppey", "shikara ride alappuzha",
  "shikara boat booking alleppey", "shikara boat packages alleppey",
  "sunset shikara ride alleppey", "morning shikara ride alleppey",
  "kayaking in alleppey", "alleppey kayaking", "alappuzha kayaking",
  "kayaking alleppey booking", "kayaking packages alleppey",
  "sunrise kayaking alleppey", "sunset kayaking alleppey", "backwater kayaking alleppey",
  "kayaking tour alleppey",
  "speed boat alleppey", "speed boat ride alleppey", "speed boat alappuzha",
  "speed boat booking alleppey", "speed boat ride alappuzha booking",
  "village tour alleppey", "alleppey village tour", "alappuzha village tour",
  "kuttanad village tour", "backwater village tour alleppey", "village tour packages alleppey",
  "canoe village tour alleppey", "paddy field village tour alleppey",
  "alleppey houseboat", "alappuzha houseboat", "alleppey houseboat booking",
  "alleppey houseboat packages", "alleppey day cruise", "day cruise houseboat alleppey",
  "overnight houseboat alleppey", "overnight cruise alleppey",
  "honeymoon houseboat alleppey", "family houseboat alleppey", "couple houseboat alleppey",
  "ac houseboat alleppey", "boat house alleppey", "boat house alappuzha",
  "boat house booking alleppey", "boat house packages alappuzha",
  "luxury boat house alleppey", "premium boat house alleppey", "deluxe boat house alleppey",
  "normal boat house alleppey", "kettuvallam alleppey", "kettuvallam alappuzha",
  "kettuvallam boat house kerala", "padagu ride alleppey", "padagu boat alappuzha",
  "punnamada houseboat alleppey", "punnamada backwaters alleppey",
  "vembanad lake houseboat alleppey", "vembanad lake cruise alleppey",
  "kuttanad backwaters", "kuttanad backwater tour", "kumarakom houseboat tour",
  "kerala houseboat", "kerala houseboat booking", "kerala houseboat packages",
  "kerala backwaters", "kerala backwater tour", "houseboat in alleppey kerala",
  "boat ride in alleppey", "boating in alleppey", "canoe ride alleppey",
  "country boat ride alleppey", "motor boat ride alleppey", "paddle boat alleppey",
  "large group houseboat alleppey", "multi bedroom houseboat alleppey",
  "alleppey mermaid houseboats", "alleppey mermaid houseboats booking",
  "alleppey mermaid houseboats packages", "alleppey mermaid houseboats contact",
  "alleppey mermaid boat house", "alleppey houseboat price", "alleppey houseboat tariff",
  "alappuzha houseboat rate", "houseboat stay kerala",
];

export const BASE_KEYWORDS: string[] = [
  ...ROOM_VARIANTS,
  ...CORE_ENGLISH_KEYWORDS,
  ...MULTILANG_KEYWORDS,
];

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