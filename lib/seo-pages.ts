import type { FaqItem } from "@/types";

export interface SeoSection {
  h: string;
  p: string;
}

export interface SeoPage {
  slug: string;
  title: string; // <title>, max ~60 characters
  description: string; // meta description, max ~155 characters
  h1: string;
  keywords: string[];
  intro: string;
  sections: SeoSection[];
  points: string[];
  faqs: FaqItem[];
  boatType?: string; // shows boats of this type (slug of the boat type created in the admin panel)
  cta: string;
}

export const SEO_PAGES: SeoPage[] = [
  {
    slug: "best-houseboat-in-alleppey",
    title: "Best Houseboat in Alleppey | Top Alappuzha Boats",
    description:
      "Book the best houseboat in Alleppey (Alappuzha): luxury, premium, deluxe & normal boats (1 to 14 rooms), shikara, kayaking & speed boat.",
    h1: "Best Houseboats in Alleppey (Alappuzha)",
    keywords: [
      "best houseboat in alleppey",
      "best houseboats in alleppey",
      "best houseboat in alappuzha",
      "best houseboats in alappuzha",
      "best boat house in alleppey",
      "best backwater houseboat in alleppey",
      "best luxury houseboat in alleppey",
      "best premium houseboat in alleppey",
      "best deluxe houseboat in alleppey",
      "best budget houseboat alleppey",
      "top houseboats in alleppey",
      "ബെസ്റ്റ് ഹൗസ് ബോട്ട് ആലപ്പുഴ",
      "ബെസ്റ്റ് ഹൗസ് ബോട്ട്സ് ഇൻ ആലപ്പുഴ",
      "ആലപ്പുഴ ബാക്ക് വാട്ടർ ഹൗസ് ബോട്ട്",
    ],
    intro:
      "Looking for the best houseboat in Alleppey? Alleppey Mermaid Houseboats in Punnamada, Alappuzha offers luxury, premium, deluxe, and normal houseboats from 1 room up to 14 rooms, along with Kerala meals, shikara rides, kayaking, speed boats, and Kuttanad village tours.",
    sections: [
      {
        h: "How to pick the best houseboat in Alappuzha",
        p: "Choose based on group size, comfort tier, and trip duration. Couples and honeymooners often pick 1-bedroom luxury or premium AC houseboats, while families and large groups book 2 to 14 room houseboats for day cruises or overnight stays.",
      },
      {
        h: "Houseboats, Shikara, Kayaking, Speed Boat & Village Tours",
        p: "In addition to houseboats, we arrange peaceful shikara boat rides, guided canal kayaking, speed boat rides, and Kuttanad village tours across Alleppey and Vembanad Lake.",
      },
    ],
    points: [
      "Luxury, premium, deluxe & normal houseboats (1 to 14 rooms)",
      "Day cruise (4–6 hours) & 1 night / 2 days overnight stays",
      "Shikara boat ride, kayaking, speed boat & village tour options",
      "Quick enquiry & booking confirmation via WhatsApp",
    ],
    faqs: [
      {
        q: "How do I choose the best houseboat in Alleppey?",
        a: "Share your travel dates, number of guests, and preferred comfort (luxury, premium, deluxe, or normal) on WhatsApp and we will recommend the best available boat.",
      },
      {
        q: "Do you offer 1 to 14 room houseboats and water activities?",
        a: "Yes. We offer 1 to 14 room houseboats along with shikara rides, kayaking, speed boat rides, and village tours in Alappuzha.",
      },
    ],
    boatType: "houseboat",
    cta: "Enquire for the best houseboat in Alleppey",
  },
  {
    slug: "alleppey-houseboat-packages",
    title: "Alleppey Houseboat Packages | Alappuzha Booking",
    description:
      "Alleppey houseboat packages on Kerala backwaters: day cruise, overnight stay & 1 to 14 room boats. Enquire on WhatsApp.",
    h1: "Alleppey Houseboat Packages",
    keywords: [
      "alleppey houseboat packages",
      "alappuzha houseboat booking",
      "kerala houseboat packages",
      "houseboat in alleppey",
      "boat house alleppey",
      "alleppey houseboat price",
      "ആലപ്പുഴ ഹൗസ് ബോട്ട്",
      "ஆலப்புழா போட் ஹவுஸ்",
      "अलेप्पी हाउसबोट बुकिंग",
      "అలెప్పీ హౌస్ బోట్",
      "ಅಲೆಪ್ಪಿ ಹೌಸ್ ಬೋಟ್",
    ],
    intro:
      "A houseboat is the classic way to see the Kerala backwaters. Alleppey, also known as Alappuzha, has quiet canals, coconut-lined banks and the wide Vembanad Lake. Our Alleppey houseboat packages cover luxury, premium, deluxe and normal houseboats from 1 room up to 14 rooms.",
    sections: [
      {
        h: "Choose your houseboat package in Alappuzha",
        p: "Pick a day cruise of about 4 to 6 hours, an overnight stay of 1 night and 2 days, or a 2 days and 1 night extended backwater experience. Luxury, premium, deluxe and normal houseboats are available across 1 to 14 rooms so you can match your group size and budget.",
      },
      {
        h: "How to book an Alleppey houseboat",
        p: "Open a boat page and tap Enquire on WhatsApp. Your message already carries the boat name; just add your dates and number of guests. We reply on WhatsApp with availability and package details.",
      },
    ],
    points: [
      "Day cruise, overnight and 2 days / 1 night options",
      "Luxury, premium, deluxe and normal houseboats",
      "Options from 1 room to 14 rooms for couples, families & groups",
      "Simple enquiry on WhatsApp",
    ],
    faqs: [
      {
        q: "What is included in an Alleppey houseboat package?",
        a: "Inclusions depend on the package and the boat. Ask us on WhatsApp and we will confirm meals, cruise timing and facilities for your dates.",
      },
      {
        q: "Do you have 1 room to 14 room houseboats in Alleppey?",
        a: "Yes. We help guests find suitable boats ranging from compact rooms for couples and small families up to larger multi-room boats for groups.",
      },
      {
        q: "How far in advance should I enquire?",
        a: "Send your enquiry as early as you can, especially for weekends, holidays and peak travel months.",
      },
    ],
    cta: "Enquire about houseboat packages",
  },
  {
    slug: "luxury-houseboat-alleppey",
    title: "Luxury Houseboat in Alleppey | Premium Kerala Boats",
    description:
      "Stay on a luxury houseboat in Alleppey: AC comfort, scenic backwater cruise & Kerala food. Enquire on WhatsApp.",
    h1: "Luxury Houseboat in Alleppey",
    keywords: [
      "luxury houseboat alleppey",
      "luxury boat house alappuzha",
      "premium houseboat alappuzha",
      "deluxe houseboat kerala",
      "ലക്ഷ്വറി ഹൗസ് ബോട്ട് ആലപ്പുഴ",
      "லக்சரி போட் ஹவுஸ் ஆலப்புழா",
      "लक्ज़री हाउसबोट अलेप्पी",
    ],
    intro:
      "If you want comfort as well as scenery, a luxury houseboat in Alleppey is the way to cruise the Kerala backwaters. Expect a private deck, a crew, freshly prepared Kerala food and slow, quiet cruising past paddy fields and village life.",
    sections: [
      {
        h: "Luxury & premium comfort on the water",
        p: "Our luxury houseboats are set up for a relaxed stay, with comfortable rooms, AC options and a deck to watch the backwaters go by. Ask us about the facilities of each boat when you enquire.",
      },
      {
        h: "Ideal for special occasions & groups",
        p: "A luxury houseboat suits honeymoons, anniversaries, family reunions and celebrations. Tell us your group size and occasion on WhatsApp and we will suggest a suitable boat.",
      },
    ],
    points: [
      "Luxury and premium AC options",
      "Freshly prepared Kerala cuisine",
      "Deck for relaxed backwater views",
      "Suitable for couples, families and groups",
    ],
    faqs: [
      {
        q: "Are luxury houseboats in Alleppey air-conditioned?",
        a: "AC options are available. Please say that you prefer AC when you enquire so we can match you with the right boat.",
      },
      {
        q: "Can a luxury houseboat be booked for an overnight stay?",
        a: "Yes. Luxury houseboats are available for overnight stays as well as day cruises. Confirm availability for your dates on WhatsApp.",
      },
    ],
    boatType: "luxury",
    cta: "Enquire about a luxury houseboat",
  },
  {
    slug: "premium-deluxe-normal-houseboat-alleppey",
    title: "Premium, Deluxe & Normal Houseboats | Alleppey",
    description:
      "Compare premium, deluxe and normal houseboats in Alleppey for every budget and group size. Enquire on WhatsApp.",
    h1: "Premium, Deluxe and Normal Houseboats in Alleppey",
    keywords: [
      "premium houseboat alleppey",
      "deluxe houseboat alleppey",
      "normal houseboat alleppey",
      "standard houseboat alleppey",
      "budget houseboat alleppey",
      "പ്രീമിയം ഹൗസ് ബോട്ട് ആലപ്പുഴ",
      "ഡീലക്സ് ഹൗസ് ബോട്ട് ആലപ്പുഴ",
      "സാധാരണ ഹൗസ് ബോട്ട് ആലപ്പുഴ",
    ],
    intro:
      "Every traveller has a different budget and comfort preference. In Alleppey, you can choose between premium, deluxe and normal houseboats to enjoy backwater cruising at the right fit for your trip.",
    sections: [
      {
        h: "Choosing between premium, deluxe and normal boats",
        p: "Premium and deluxe houseboats offer upgraded interiors and extra comfort features, while normal houseboats are practical options for guests looking for value backwater cruising.",
      },
      {
        h: "Day cruise or overnight stay",
        p: "Whether you want a shorter day trip or an overnight backwater stay, share your budget, dates and guest count on WhatsApp for tailored options.",
      },
    ],
    points: [
      "Premium, deluxe and normal houseboat tiers",
      "Options for couples, families and groups",
      "Day cruise and overnight availability",
      "Direct WhatsApp assistance",
    ],
    faqs: [
      {
        q: "What is the difference between luxury, premium, deluxe and normal houseboats?",
        a: "Differences generally relate to room finish, AC timing, deck space and overall boat amenities. Ask us on WhatsApp for details on specific boats.",
      },
      {
        q: "Can I get a budget-friendly normal houseboat in Alleppey?",
        a: "Yes. Share your dates and group size on WhatsApp and we will check available options that fit your budget.",
      },
    ],
    boatType: "houseboat",
    cta: "Enquire about houseboat categories",
  },
  {
    slug: "1-to-14-room-houseboats-alleppey",
    title: "1 to 14 Room Houseboats in Alleppey | Group Boats",
    description:
      "1 room, 2 room, 3 room, 4 room up to 14 room houseboats in Alleppey for couples, families & large groups.",
    h1: "1 to 14 Room Houseboats in Alleppey",
    keywords: [
      "1 room houseboat alleppey",
      "2 room houseboat alleppey",
      "3 room houseboat alleppey",
      "4 room houseboat alleppey",
      "5 room houseboat alleppey",
      "6 to 14 room houseboat alleppey",
      "large group houseboat alleppey",
      "1 bhk houseboat alleppey",
      "2 bhk houseboat alleppey",
      "3 bhk houseboat alleppey",
      "4 bhk houseboat alleppey",
    ],
    intro:
      "Travelling as a couple, a small family, or a big group? Alleppey offers boats across different room counts—from 1 room, 2 room, 3 room and 4 room boats up to larger multi-room boats (5 to 14 rooms).",
    sections: [
      {
        h: "Small room counts (1 to 4 rooms)",
        p: "Ideal for couples, small families and close friends looking for a cosy backwater cruise or overnight stay.",
      },
      {
        h: "Larger group boats (5 to 14 rooms)",
        p: "Great for extended families, reunions, friends trips and group outings. Tell us how many rooms or guests you need and we will suggest suitable options.",
      },
    ],
    points: [
      "Options spanning 1 room to 14 rooms",
      "Suitable for couples, families and group trips",
      "Day cruise and overnight plans available",
      "Easy booking enquiry via WhatsApp",
    ],
    faqs: [
      {
        q: "How do I pick the right room count for my group?",
        a: "Tell us the number of adults and children travelling on WhatsApp, and we will suggest an appropriate room count and boat.",
      },
      {
        q: "Are multi-room boats available for both day and overnight trips?",
        a: "Availability depends on the boat and dates. Message us with your travel dates to check.",
      },
    ],
    boatType: "houseboat",
    cta: "Enquire by room or group size",
  },
  {
    slug: "day-cruise-alleppey",
    title: "Alleppey Houseboat Day Cruise | Backwater Day Trip",
    description:
      "Take an Alleppey houseboat day cruise of about 4 to 6 hours through quiet backwater canals. Enquire on WhatsApp.",
    h1: "Alleppey Houseboat Day Cruise",
    keywords: [
      "alleppey day cruise",
      "alleppey houseboat day trip",
      "alappuzha backwater day cruise",
      "day houseboat alleppey",
      "ഡേ ക്രൂയിസ് ആലപ്പുഴ",
      "டே க்ரூஸ் ஆலப்புழா",
      "डे क्रूज अलेप्पी",
    ],
    intro:
      "Short on time? An Alleppey houseboat day cruise gives you the backwater experience in about 4 to 6 hours. Cruise through narrow canals, watch village life from the water and enjoy a Kerala meal on board.",
    sections: [
      {
        h: "What to expect on a backwater day cruise",
        p: "Your day cruise glides through the Alappuzha backwaters at an easy pace, with time to sit back, take photographs and enjoy the green surroundings. The route depends on the boat, so check the boat page or ask us.",
      },
      {
        h: "Good for families and groups",
        p: "Day cruises are popular with families, friends travelling together and visitors with a tight itinerary. Tell us your group size and we will suggest a boat with enough space.",
      },
    ],
    points: [
      "About 4 to 6 hours on the backwaters",
      "Ideal for families and groups",
      "Kerala food on board (confirm when you enquire)",
      "Easy to add to a Kerala itinerary",
    ],
    faqs: [
      {
        q: "How long is the Alleppey houseboat day cruise?",
        a: "A typical day cruise is about 4 to 6 hours. Exact timings depend on the boat and the day, so confirm with us on WhatsApp.",
      },
      {
        q: "Can I do a day cruise instead of an overnight stay?",
        a: "Yes. A day cruise is a good option if you cannot stay overnight but want to experience the backwaters.",
      },
    ],
    boatType: "houseboat",
    cta: "Enquire about a day cruise",
  },
  {
    slug: "overnight-houseboat-stay-alleppey",
    title: "Overnight Houseboat Stay in Alleppey | 1 Night 2 Days",
    description:
      "Overnight houseboat stay in Alleppey: 1 night / 2 days on Kerala backwaters with Kerala cuisine. Enquire on WhatsApp.",
    h1: "Overnight Houseboat Stay in Alleppey",
    keywords: [
      "overnight houseboat alleppey",
      "alleppey houseboat 1 night 2 days",
      "houseboat stay alappuzha",
      "night stay houseboat kerala",
      "2 days 1 night houseboat alleppey",
      "ഓവർനൈറ്റ് ഹൗസ് ബോട്ട് ആലപ്പുഴ",
    ],
    intro:
      "Sleeping on a houseboat is the highlight of many Kerala trips. An overnight houseboat stay in Alleppey gives you sunset on the water, a quiet night and a calm morning on the backwaters.",
    sections: [
      {
        h: "1 night and 2 days on the backwaters",
        p: "Our overnight package is planned as 1 night and 2 days, with cruising during the day and the boat moored for the night. A 2 days and 1 night extended backwater experience is also available for guests who want a longer cruise.",
      },
      {
        h: "Rooms, food and comfort",
        p: "Choose AC or non-AC rooms, depending on the boat. Kerala meals are prepared on board. Share your group size and preferences on WhatsApp and we will recommend a suitable houseboat.",
      },
    ],
    points: [
      "1 night / 2 days overnight package",
      "AC and non-AC rooms",
      "Couple and family packages",
      "Sunset and sunrise on the water",
    ],
    faqs: [
      {
        q: "Is an overnight houseboat stay in Alleppey safe?",
        a: "Houseboats are crewed and moored for the night. Ask us about the details of your boat when you enquire.",
      },
      {
        q: "Can couples and families book an overnight stay?",
        a: "Yes. Overnight stays are suitable for couples, families and small groups. Tell us who is travelling so we can suggest the right boat.",
      },
    ],
    boatType: "houseboat",
    cta: "Enquire about an overnight stay",
  },
  {
    slug: "alleppey-honeymoon-houseboat",
    title: "Alleppey Honeymoon Houseboat | Romantic Backwater Stay",
    description:
      "Plan a honeymoon on a houseboat in Alleppey. Private backwater cruises with comfortable AC rooms. Enquire on WhatsApp.",
    h1: "Alleppey Honeymoon Houseboat",
    keywords: [
      "alleppey honeymoon houseboat",
      "honeymoon houseboat kerala",
      "romantic houseboat alleppey",
      "couple houseboat alappuzha",
      "ഹണിമൂൺ ഹൗസ് ബോട്ട് ആലപ്പുഴ",
    ],
    intro:
      "Few places feel as private and peaceful as a houseboat on the Kerala backwaters. An Alleppey honeymoon houseboat gives couples quiet time together, with gentle cruising, sunset views and a quiet evening on deck.",
    sections: [
      {
        h: "A private backwater stay for couples",
        p: "Choose a houseboat with a comfortable AC room and a deck for the views. Our crew looks after the cruising and the cooking, so you can simply relax.",
      },
      {
        h: "Plan your honeymoon houseboat trip",
        p: "Tell us your dates and that it is a honeymoon trip on WhatsApp. We will suggest a suitable boat, route and package, whether you prefer an overnight stay or an extended 2 days and 1 night cruise.",
      },
    ],
    points: [
      "Private and peaceful backwater cruising",
      "AC rooms available",
      "Overnight and extended packages",
      "Kerala food prepared on board",
    ],
    faqs: [
      {
        q: "Which houseboat is best for a honeymoon in Alleppey?",
        a: "A luxury or premium AC houseboat is a popular choice. Share your budget and dates on WhatsApp and we will recommend a boat.",
      },
      {
        q: "Can we arrange special touches for a honeymoon?",
        a: "Tell us what you have in mind when you enquire and we will let you know what we can arrange.",
      },
    ],
    boatType: "houseboat",
    cta: "Enquire about a honeymoon houseboat",
  },
  {
    slug: "family-houseboat-alleppey",
    title: "Family & Group Houseboat in Alleppey | Alappuzha Trips",
    description:
      "Family and group houseboat packages in Alleppey with spacious boats, Kerala food & backwater cruising. Enquire now.",
    h1: "Family and Group Houseboat in Alleppey",
    keywords: [
      "family houseboat alleppey",
      "group houseboat alappuzha",
      "houseboat for large group kerala",
      "alleppey houseboat for family",
      "ഫാമിലി ഹൗസ് ബോട്ട് ആലപ്പുഴ",
    ],
    intro:
      "A houseboat is a comfortable way for families and groups to travel together in Kerala. You share the deck, the meals and the view, while the crew takes care of the cruise.",
    sections: [
      {
        h: "Spacious boats for family and friends",
        p: "Houseboats come with different numbers of rooms and capacities, so there is a boat for a small family or a larger group. Each boat page shows its capacity.",
      },
      {
        h: "Day cruise or overnight for groups",
        p: "Groups can choose a day cruise or an overnight stay. Send us your group size, ages of children and preferred dates on WhatsApp, and we will suggest the right boat and package.",
      },
    ],
    points: [
      "Family and group packages",
      "Capacity listed on every boat",
      "Day cruise or overnight stay",
      "AC and non-AC options",
    ],
    faqs: [
      {
        q: "How many people can stay on an Alleppey houseboat?",
        a: "It depends on the boat. The capacity is shown on each boat page; for large groups, message us and we will advise.",
      },
      {
        q: "Are houseboat trips suitable for children?",
        a: "Houseboat cruises are popular with families. Tell us the ages of the children when you enquire so we can plan accordingly.",
      },
    ],
    boatType: "houseboat",
    cta: "Enquire for family or group",
  },
  {
    slug: "ac-houseboat-alleppey",
    title: "AC & Non-AC Houseboats in Alleppey | Alappuzha",
    description:
      "Compare AC and non-AC houseboats in Alleppey for day cruises and overnight stays on Kerala backwaters.",
    h1: "AC and Non-AC Houseboats in Alleppey",
    keywords: [
      "ac houseboat alleppey",
      "non ac houseboat alleppey",
      "deluxe houseboat alappuzha",
      "budget houseboat alleppey",
      "houseboat with ac kerala",
    ],
    intro:
      "Houseboats in Alleppey come in AC and non-AC options so that you can pick what suits your comfort and your budget. Both let you enjoy the same backwaters, the same food and the same easy cruising pace.",
    sections: [
      {
        h: "Which is right for you: AC or non-AC?",
        p: "AC houseboats are popular for overnight stays and for travellers who prefer a cool room, especially in the warmer months. Non-AC houseboats are a good choice for day cruises and for guests who like the open air of the backwaters.",
      },
      {
        h: "Ask us for the right option",
        p: "Tell us your dates, group size and whether you prefer AC or non-AC. We will suggest suitable boats and confirm availability on WhatsApp.",
      },
    ],
    points: [
      "AC and non-AC houseboats",
      "Options for different budgets",
      "Day cruise and overnight packages",
      "Availability confirmed on WhatsApp",
    ],
    faqs: [
      {
        q: "Is AC available for the whole stay?",
        a: "AC arrangements differ between boats. Please ask us about the AC details of the boat you choose.",
      },
      {
        q: "Do non-AC houseboats suit overnight stays?",
        a: "Many guests choose non-AC boats for day cruises. For overnight stays, AC is popular in warm weather. We can advise on WhatsApp.",
      },
    ],
    boatType: "houseboat",
    cta: "Ask about AC houseboats",
  },
  {
    slug: "kayaking-alleppey",
    title: "Kayaking in Alleppey Backwaters | Guided Paddling",
    description:
      "Go kayaking on the Alleppey backwaters with guided paddling trips through quiet canals & village scenery.",
    h1: "Kayaking in the Alleppey Backwaters",
    keywords: [
      "alleppey kayaking",
      "kayaking alappuzha backwaters",
      "kerala backwater kayaking",
      "kayak tour alleppey",
      "കയാക്കിംഗ് ആലപ്പുഴ",
      "கயாக்கிங் ஆலப்புழா",
      "कयाकिंग अलेप्पी",
      "కయాకింగ్ అలెప్పీ",
      "ಕಯಾಕಿಂಗ್ ಅಲೆಪ್ಪಿ",
    ],
    intro:
      "Kayaking lets you see the Kerala backwaters up close. Paddle along narrow canals, past coconut palms and village homes, in a quiet that bigger boats cannot reach.",
    sections: [
      {
        h: "Guided kayaking in Alappuzha",
        p: "Our guided paddling trips are suitable for beginners as well as regular paddlers. A guide leads the way and keeps the pace comfortable.",
      },
      {
        h: "Combine kayaking with a houseboat cruise",
        p: "Many guests add a kayaking trip to a houseboat day cruise or overnight stay. Ask us on WhatsApp about timings and how to combine them.",
      },
    ],
    points: [
      "Guided paddling trips",
      "Quiet canals and village scenery",
      "Suitable for beginners",
      "Easy to combine with a houseboat cruise",
    ],
    faqs: [
      {
        q: "Do I need kayaking experience?",
        a: "No. Guided trips are suitable for beginners. Tell us about your experience when you enquire.",
      },
      {
        q: "How long is a kayaking trip in Alleppey?",
        a: "Duration depends on the trip. Check the boat page or message us for current timings.",
      },
    ],
    boatType: "kayaking",
    cta: "Enquire about kayaking",
  },
  {
    slug: "shikara-boat-ride-alleppey",
    title: "Shikara Boat Ride in Alleppey | Backwater Shikara Tour",
    description:
      "Enjoy a relaxed shikara boat ride in Alleppey through quiet backwater canals. Enquire on WhatsApp.",
    h1: "Shikara Boat Ride in Alleppey",
    keywords: [
      "shikara boat ride alleppey",
      "alleppey shikara boat",
      "shikara ride alappuzha backwaters",
      "ശിക്കാര ബോട്ട് യാത്ര ആലപ്പുഴ",
      "ஷிகாரா போட் சவாரி ஆலப்புழா",
      "शिकारा राइड अलेप्पी",
      "షికారా బోట్ రైడ్ అలెప్పీ",
      "ಶಿಕಾರಾ ಬೋಟ್ ರೈಡ್ ಅಲೆಪ್ಪಿ",
    ],
    intro:
      "A shikara is a small, comfortable boat that glides quietly along the Alleppey backwaters. It is a relaxed way to see village life, birds and paddy fields without a long houseboat trip.",
    sections: [
      {
        h: "A relaxed backwater shikara ride",
        p: "Shikara rides suit couples, families and small groups. You sit back while the boatman takes you along calm canals at a gentle pace.",
      },
      {
        h: "Short on time? Choose a shikara",
        p: "A shikara ride is a good option when you want a shorter experience than a houseboat cruise. Message us on WhatsApp with your date and group size.",
      },
    ],
    points: [
      "Relaxed, quiet backwater ride",
      "Good for couples, families and small groups",
      "Shorter than a houseboat trip",
      "Enquire on WhatsApp",
    ],
    faqs: [
      {
        q: "What is a shikara boat?",
        a: "A shikara is a small boat used for gentle sightseeing on the backwaters. It is quieter and smaller than a houseboat.",
      },
      {
        q: "Can I combine a shikara ride with a houseboat stay?",
        a: "Yes, ask us on WhatsApp and we will suggest how to combine them.",
      },
    ],
    boatType: "shikara",
    cta: "Enquire about a shikara ride",
  },
  {
    slug: "speed-boat-ride-alleppey",
    title: "Speed Boat Ride in Alleppey | Backwater Water Ride",
    description:
      "Book a speed boat ride in Alleppey for an exciting water ride on the backwaters. Enquire on WhatsApp.",
    h1: "Speed Boat Ride in Alleppey",
    keywords: [
      "speed boat alleppey",
      "speed boat ride alappuzha",
      "speed boat booking alleppey",
      "സ്പീഡ് ബോട്ട് ആലപ്പുഴ",
      "ஸ்பீட் போட் ஆலப்புழா",
      "स्पीड बोट अलेप्पी",
      "స్పీడ్ బోట్ అలెప్పీ",
      "ಸ್ಪೀಡ್ ಬೋಟ್ ಅಲೆಪ್ಪಿ",
    ],
    intro:
      "Looking for a faster, energetic ride on the water in Alleppey? Speed boat rides offer a brisk backwater experience for families, friends and groups wanting something lively.",
    sections: [
      {
        h: "Lively water rides in Alappuzha",
        p: "Speed boat rides are great for adding a quick, exciting activity to your Alleppey trip. Check availability and safety guidelines when you enquire.",
      },
      {
        h: "Plan your ride on WhatsApp",
        p: "Share your preferred date, timing and group size on WhatsApp so we can check availability for you.",
      },
    ],
    points: [
      "Energetic backwater boat ride",
      "Great for friends, families and groups",
      "Easy add-on to an Alleppey itinerary",
      "Quick enquiry via WhatsApp",
    ],
    faqs: [
      {
        q: "Who can take a speed boat ride in Alleppey?",
        a: "Availability and seating depend on the boat and safety guidelines. Message us on WhatsApp with your group details.",
      },
      {
        q: "How do I book a speed boat in Alleppey?",
        a: "Send us your date, preferred time and number of guests on WhatsApp to check availability.",
      },
    ],
    boatType: "speedboat",
    cta: "Enquire about speed boat ride",
  },
  {
    slug: "village-tour-alleppey",
    title: "Village Tour in Alleppey | Kuttanad Backwater Tour",
    description:
      "Explore Alleppey & Kuttanad village life, canals, paddy fields and local traditions. Enquire on WhatsApp.",
    h1: "Village Tour in Alleppey",
    keywords: [
      "village tour alleppey",
      "alleppey village tour",
      "alappuzha village tour",
      "kuttanad village tour",
      "backwater village tour alleppey",
      "വില്ലേജ് ടൂർ ആലപ്പുഴ",
      "வில்லேஜ் டூர் ஆலப்புழா",
      "विलेज टूर अलेप्पी",
      "విలేజ్ టూర్ అలెప్పీ",
      "ವಿಲೇಜ್ ಟೂರ್ ಅಲೆಪ್ಪಿ",
    ],
    intro:
      "A village tour in Alleppey takes you past quiet canals, coconut groves, paddy fields and everyday backwater life around Kuttanad and Alappuzha.",
    sections: [
      {
        h: "Experience local backwater life",
        p: "See how life moves along the canals and fields of Alappuzha at a slower, authentic pace.",
      },
      {
        h: "Pair with houseboat, shikara or kayaking",
        p: "Many visitors combine a village tour with a houseboat cruise, shikara ride or kayaking session. Ask us on WhatsApp for options.",
      },
    ],
    points: [
      "Authentic Alleppey & Kuttanad backwater scenery",
      "Canals, paddy fields and local life",
      "Can be paired with boat cruises or kayaking",
      "Enquire on WhatsApp",
    ],
    faqs: [
      {
        q: "What is covered in an Alleppey village tour?",
        a: "Routes and highlights vary by tour option. Message us on WhatsApp for details on current village tour plans.",
      },
      {
        q: "Is a village tour suitable for families?",
        a: "Yes, village tours are popular with families and travellers who enjoy nature and local culture.",
      },
    ],
    boatType: "village-tour",
    cta: "Enquire about village tour",
  },
  {
    slug: "alleppey-backwater-tour",
    title: "Alleppey Backwater Tour | Kerala Backwaters & Vembanad",
    description:
      "Explore Alleppey backwaters by houseboat, shikara, speed boat or kayak. Vembanad Lake & Kuttanad.",
    h1: "Alleppey Backwater Tour",
    keywords: [
      "alleppey backwater tour",
      "kerala backwaters tour",
      "vembanad lake cruise",
      "kuttanad backwaters",
      "alappuzha backwaters",
      "boat house alleppey",
      "kettuvallam alleppey",
      "padagu ride alleppey",
    ],
    intro:
      "The backwaters of Alleppey (Alappuzha) are a network of lakes, canals and lagoons that wind through Kuttanad, a region of paddy fields that lies below sea level. A backwater tour shows you this unique landscape from the water.",
    sections: [
      {
        h: "Ways to see the Kerala backwaters",
        p: "Choose a houseboat for a day or overnight cruise, a shikara for a quiet ride, a speed boat for a livelier ride, or a kayak to paddle the narrow canals. Each gives a different view of the Alappuzha backwaters.",
      },
      {
        h: "Vembanad Lake, Kuttanad and nearby places",
        p: "Cruises around Alleppey can pass through canals and open stretches of Vembanad Lake, the largest lake in Kerala. Kumarakom, Punnamada and Kuttanad are well known backwater areas. Your exact route depends on the boat and package.",
      },
    ],
    points: [
      "Houseboat, shikara, speed boat and kayak options",
      "Canals, paddy fields and Vembanad Lake",
      "Route shown on each boat page",
      "Enquire easily on WhatsApp",
    ],
    faqs: [
      {
        q: "What is the best way to see the Alleppey backwaters?",
        a: "A houseboat cruise is the classic choice. Shikara rides, speed boat rides and kayaking are great for shorter or varied experiences.",
      },
      {
        q: "Which is the largest lake in Kerala?",
        a: "Vembanad Lake is the largest lake in Kerala and is part of the backwater system around Alleppey and Kumarakom.",
      },
    ],
    cta: "Enquire about a backwater tour",
  },
];

export const SEO_PAGE_MAP: Record<string, SeoPage> = Object.fromEntries(
  SEO_PAGES.map((p) => [p.slug, p])
);