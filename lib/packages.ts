/**
 * Every bookable journey on the site lives here, built on the same structure:
 * overview, itinerary, duration, difficulty, altitude, price, inclusions,
 * exclusions, gallery, FAQs and an enquiry button.
 *
 * - Nepal treks are defined in lib/treks.ts and converted below.
 * - Everything else (tours, pilgrimages, adventure, Bhutan, Tibet, India) is
 *   in `otherPackages`. To add a journey, copy an entry and change it.
 *
 * Photos: public/packages/<slug>/cover.jpg and public/packages/<slug>/gallery/
 * (public/treks/<slug>/ also works). Without a cover, public/images/<image>.*
 * is used, and failing that an illustration.
 *
 * PRICES ARE SAMPLE FIGURES. Replace them with your own before launch.
 */
import type { Art, CountrySlug, ExperienceSlug } from "@/lib/catalog";
import { defaultExcludes, defaultIncludes, treks, type Difficulty, type ItineraryDay } from "@/lib/treks";

export type Faq = { q: string; a: string };

export type Package = {
  slug: string;
  title: string;
  country: CountrySlug;
  experiences: ExperienceSlug[];
  /** Area within the country, e.g. "Everest Region", "Paro & Thimphu". */
  region: string;
  days: number;
  maxAltitude?: number;
  maxAltitudeName?: string;
  difficulty: Difficulty;
  season: string;
  seasonLong: string;
  priceUsd: number;
  originalPriceUsd?: number;
  tag: string;
  startEnd: string;
  stay: string;
  restrictedArea?: boolean;
  summary: string;
  highlights: string[];
  itinerary: ItineraryDay[];
  includes: string[];
  excludes: string[];
  faqs: Faq[];
  art: Art;
  /** Fallback photo name in public/images/ (without extension). */
  image?: string;
  /** Shown in "Featured Journeys" on the homepage. */
  featured?: boolean;
};

const trekFaqs: Faq[] = [
  {
    q: "How fit do I need to be?",
    a: "If you can walk 5–6 hours a day with breaks, most classic treks are within reach. Altitude, not distance, is the main challenge, so every itinerary includes acclimatisation time.",
  },
  {
    q: "Do I need travel insurance?",
    a: "Yes. Your policy must cover trekking up to the trek's maximum altitude and helicopter evacuation.",
  },
  {
    q: "Can I start on any date?",
    a: "Yes. All treks run privately on the date you choose, or you can join a small group departure.",
  },
  {
    q: "What happens if I get altitude sickness?",
    a: "Our guides are trained in altitude first aid and carry a pulse oximeter. If symptoms appear we stop or descend, and evacuation is arranged through your insurance if needed.",
  },
];

const tourIncludes = [
  "Licensed English-speaking local guide",
  "Private air-conditioned vehicle for all sightseeing and transfers",
  "Hotel accommodation with breakfast as per itinerary",
  "Entrance fees to the sites listed in the itinerary",
  "Airport arrival and departure transfers",
];

const tourExcludes = [
  "International flights and visa fees",
  "Travel insurance",
  "Lunches, dinners and drinks unless stated",
  "Personal expenses and tips",
];

const tourFaqs: Faq[] = [
  {
    q: "Is this tour private?",
    a: "Yes. Tours run privately for your group on the dates you choose, so the pace and stops can be adjusted.",
  },
  {
    q: "Can I upgrade the hotels?",
    a: "Yes. Tell us your preferred standard (3-star, 4-star, 5-star or boutique heritage) and we'll quote accordingly.",
  },
  {
    q: "Can this be combined with a trek or another country?",
    a: "Absolutely. Many guests combine a cultural tour with a short trek, a safari or a few days in Bhutan or Tibet.",
  },
];

const adventureFaqs: Faq[] = [
  {
    q: "Is it safe?",
    a: "We only work with licensed operators that use certified equipment and experienced instructors, with a full safety briefing before every activity.",
  },
  {
    q: "Do I need previous experience?",
    a: "No. All activities on this page are suitable for beginners; instructors handle the technical parts.",
  },
  {
    q: "What if the weather is bad?",
    a: "Activities run only in safe conditions. If cancelled for weather, we reschedule or refund the activity cost.",
  },
];

const convertedTreks: Package[] = treks.map((t) => ({
  slug: t.slug,
  title: t.title,
  country: "nepal",
  experiences: ["trekking"],
  region: `${t.region} Region`,
  days: t.days,
  maxAltitude: t.maxAltitude,
  maxAltitudeName: t.maxAltitudeName,
  difficulty: t.difficulty,
  season: t.season,
  seasonLong: t.seasonLong,
  priceUsd: t.priceUsd,
  originalPriceUsd: t.originalPriceUsd,
  tag: t.tag,
  startEnd: t.startEnd,
  stay: t.stay,
  restrictedArea: t.restrictedArea,
  summary: t.summary,
  highlights: t.highlights,
  itinerary: t.itinerary,
  includes: defaultIncludes,
  excludes: defaultExcludes,
  faqs: trekFaqs,
  art: t.art,
  image: t.slug === "everest-base-camp-trek" ? "exp-trekking" : undefined,
  featured: t.slug === "everest-base-camp-trek" || t.slug === "annapurna-circuit-trek",
}));

const otherPackages: Package[] = [
  {
    slug: "kailash-mansarovar-yatra",
    title: "Kailash Mansarovar Yatra",
    country: "tibet",
    experiences: ["pilgrimage"],
    region: "Mount Kailash & Lake Mansarovar",
    days: 14,
    maxAltitude: 5630,
    maxAltitudeName: "Dolma La Pass",
    difficulty: "Challenging",
    season: "May – Sep",
    seasonLong: "May–September",
    priceUsd: 2900,
    tag: "Sacred journey",
    startEnd: "Kathmandu",
    stay: "Hotels and guesthouses",
    restrictedArea: true,
    summary:
      "The most sacred pilgrimage in the Himalaya: bathe in holy Lake Mansarovar and complete the three-day parikrama (kora) around Mount Kailash, crossing the Dolma La Pass.",
    highlights: [
      "Holy dip and puja at Lake Mansarovar",
      "Three-day parikrama around Mount Kailash",
      "Darshan of Kailash's north face from Dirapuk",
      "Gradual acclimatisation via Kerung and Saga",
      "Tibet Travel Permit and Chinese group visa arranged",
    ],
    itinerary: [
      { title: "Arrive in Kathmandu, briefing and visa documents", altitude: 1400 },
      { title: "Pashupatinath darshan and preparation day", altitude: 1400 },
      { title: "Drive to Syabrubesi near the Tibet border", altitude: 1460 },
      { title: "Cross into Tibet at Rasuwagadhi, drive to Kerung", altitude: 2700 },
      { title: "Acclimatisation day in Kerung", altitude: 2700 },
      { title: "Drive to Saga along the Brahmaputra", altitude: 4600 },
      { title: "Drive to Lake Mansarovar, first view of Kailash", altitude: 4590 },
      { title: "Puja and holy bath at Mansarovar, drive to Darchen", altitude: 4670 },
      { title: "Parikrama day 1: Yama Dwar to Dirapuk", altitude: 4910 },
      { title: "Parikrama day 2: over Dolma La Pass to Zuthulphuk", altitude: 5630 },
      { title: "Parikrama day 3: walk out to Darchen, drive to Saga", altitude: 4600 },
      { title: "Drive back to Kerung", altitude: 2700 },
      { title: "Cross the border and drive to Kathmandu", altitude: 1400 },
      { title: "Departure from Kathmandu" },
    ],
    includes: [
      "Tibet Travel Permit, Chinese group visa and all special permits",
      "English/Hindi-speaking Tibetan guide and Nepali tour leader",
      "Hotels in Kathmandu and best available guesthouses in Tibet",
      "All meals in Tibet (vegetarian)",
      "Private transport in Tibet, yaks and porters for the parikrama",
      "Oxygen cylinders and first-aid kit",
    ],
    excludes: [
      "International flights",
      "Travel insurance with high-altitude evacuation cover",
      "Personal horse or porter during the parikrama (bookable locally)",
      "Tips and personal expenses",
    ],
    faqs: [
      {
        q: "Who can join the Kailash Yatra?",
        a: "Most nationalities can join through Nepal. Indian passport holders follow a separate permit process that we can advise on.",
      },
      {
        q: "Can older pilgrims complete the parikrama?",
        a: "Many do, often with a horse and a personal porter. A medical check-up before travel is strongly recommended.",
      },
      ...trekFaqs.slice(1, 2),
    ],
    art: { shape: "C", palette: "mustang" },
    image: "spiritual-kailash",
    featured: true,
  },
  {
    slug: "bhutan-cultural-highlights-tour",
    title: "Bhutan Cultural Highlights Tour",
    country: "bhutan",
    experiences: ["tours"],
    region: "Paro, Thimphu & Punakha",
    days: 7,
    maxAltitude: 3120,
    maxAltitudeName: "Tiger's Nest Monastery",
    difficulty: "Easy",
    season: "Spring · Autumn",
    seasonLong: "Mar–May, Sep–Nov",
    priceUsd: 2150,
    tag: "Best of Bhutan",
    startEnd: "Paro",
    stay: "3-star hotels",
    summary:
      "A week in the Land of the Thunder Dragon: the cliffside Tiger's Nest, Thimphu's markets and the riverside Punakha Dzong, with the Dochula Pass on the way.",
    highlights: [
      "Hike to Tiger's Nest (Paro Taktsang) Monastery",
      "Punakha Dzong at the confluence of two rivers",
      "108 chortens on the Dochula Pass",
      "Buddha Dordenma and the weekend market in Thimphu",
      "Sustainable Development Fee and visa included",
    ],
    itinerary: [
      { title: "Fly into Paro, drive to Thimphu", altitude: 2320 },
      { title: "Thimphu sightseeing: Buddha Dordenma, Tashichho Dzong", altitude: 2320 },
      { title: "Over Dochula Pass to Punakha", altitude: 1240 },
      { title: "Punakha Dzong and Chimi Lhakhang village walk", altitude: 1240 },
      { title: "Drive back to Paro, Rinpung Dzong", altitude: 2200 },
      { title: "Hike to Tiger's Nest Monastery", altitude: 3120 },
      { title: "Departure from Paro" },
    ],
    includes: [
      "Bhutan visa and Sustainable Development Fee",
      "Licensed Bhutanese guide and private vehicle",
      "3-star hotels with all meals",
      "Entrance fees to monasteries and dzongs",
    ],
    excludes: ["Flights to and from Paro", "Travel insurance", "Drinks and tips"],
    faqs: tourFaqs,
    art: { shape: "D", palette: "forest" },
    image: "pkg-bhutan",
    featured: true,
  },
  {
    slug: "lhasa-everest-base-camp-tour",
    title: "Lhasa to Everest Base Camp Tour",
    country: "tibet",
    experiences: ["tours"],
    region: "Lhasa, Shigatse & Rongbuk",
    days: 8,
    maxAltitude: 5200,
    maxAltitudeName: "Everest North Base Camp",
    difficulty: "Moderate",
    season: "Apr – Oct",
    seasonLong: "April–October",
    priceUsd: 1950,
    tag: "Roof of the world",
    startEnd: "Lhasa / Kathmandu",
    stay: "Hotels and guesthouse",
    restrictedArea: true,
    summary:
      "From the Potala Palace across turquoise Yamdrok Lake and Shigatse to Rongbuk Monastery and the north face of Everest, finishing overland in Kathmandu.",
    highlights: [
      "Potala Palace and Jokhang Temple in Lhasa",
      "Yamdrok Lake from the Kamba La Pass",
      "Tashilhunpo Monastery in Shigatse",
      "Sunset on Everest's north face from Rongbuk",
    ],
    itinerary: [
      { title: "Arrive in Lhasa, rest and acclimatise", altitude: 3650 },
      { title: "Potala Palace and Jokhang Temple", altitude: 3650 },
      { title: "Drepung and Sera Monasteries", altitude: 3650 },
      { title: "Drive via Yamdrok Lake and Gyantse to Shigatse", altitude: 3840 },
      { title: "Drive to Rongbuk and Everest North Base Camp", altitude: 5200 },
      { title: "Sunrise at Everest, drive to Kerung", altitude: 2700 },
      { title: "Cross the border and drive to Kathmandu", altitude: 1400 },
      { title: "Departure from Kathmandu" },
    ],
    includes: [
      "Tibet Travel Permit and all special permits",
      "Tibetan guide and private vehicle",
      "Hotels with breakfast",
      "Entrance fees as per itinerary",
    ],
    excludes: tourExcludes,
    faqs: tourFaqs,
    art: { shape: "C", palette: "khumbu" },
    image: "dest-tibet",
  },
  {
    slug: "muktinath-yatra",
    title: "Muktinath Yatra",
    country: "nepal",
    experiences: ["pilgrimage"],
    region: "Mustang",
    days: 5,
    maxAltitude: 3710,
    maxAltitudeName: "Muktinath Temple",
    difficulty: "Easy",
    season: "Mar – Nov",
    seasonLong: "March–November",
    priceUsd: 690,
    tag: "Hindu & Buddhist",
    startEnd: "Kathmandu",
    stay: "Hotels",
    summary:
      "Fly through the world's deepest gorge to Jomsom and visit Muktinath, sacred to Hindus and Buddhists alike, with its 108 water spouts and eternal flame.",
    highlights: [
      "Bathe under the 108 holy water spouts",
      "Jwala Mai temple with its natural eternal flame",
      "Scenic flights between Pokhara and Jomsom",
      "Kali Gandaki gorge and Annapurna views",
    ],
    itinerary: [
      { title: "Fly or drive from Kathmandu to Pokhara", altitude: 820 },
      { title: "Fly to Jomsom, drive to Muktinath", altitude: 3710 },
      { title: "Morning puja at Muktinath, drive back to Jomsom", altitude: 2720 },
      { title: "Fly to Pokhara, lakeside afternoon", altitude: 820 },
      { title: "Return to Kathmandu" },
    ],
    includes: [...tourIncludes, "Pokhara–Jomsom return flights", "ACAP permit"],
    excludes: tourExcludes,
    faqs: tourFaqs,
    art: { shape: "C", palette: "mustang" },
  },
  {
    slug: "lumbini-buddhist-circuit",
    title: "Lumbini Buddhist Circuit",
    country: "nepal",
    experiences: ["pilgrimage", "tours"],
    region: "Lumbini",
    days: 4,
    difficulty: "Easy",
    season: "Oct – Mar",
    seasonLong: "October–March",
    priceUsd: 480,
    tag: "Birthplace of the Buddha",
    startEnd: "Kathmandu",
    stay: "Hotels",
    summary:
      "Visit the Maya Devi Temple where the Buddha was born, the Ashoka Pillar and the international monasteries of the Lumbini Development Zone.",
    highlights: [
      "Maya Devi Temple and the marker stone",
      "Ashoka Pillar from 249 BCE",
      "Monasteries built by Buddhist nations from around the world",
      "Kapilavastu, the Buddha's childhood palace",
    ],
    itinerary: [
      { title: "Fly from Kathmandu to Bhairahawa, drive to Lumbini", altitude: 150 },
      { title: "Maya Devi Temple, Ashoka Pillar and the monastic zone" },
      { title: "Excursion to Tilaurakot (Kapilavastu)" },
      { title: "Fly back to Kathmandu" },
    ],
    includes: [...tourIncludes, "Kathmandu–Bhairahawa return flights"],
    excludes: tourExcludes,
    faqs: tourFaqs,
    art: { shape: "D", palette: "sunrise" },
    image: "pkg-lumbini",
  },
  {
    slug: "kathmandu-valley-heritage-tour",
    title: "Kathmandu Valley Heritage Tour",
    country: "nepal",
    experiences: ["tours", "pilgrimage"],
    region: "Kathmandu Valley",
    days: 3,
    difficulty: "Easy",
    season: "All year",
    seasonLong: "All year",
    priceUsd: 290,
    tag: "7 UNESCO sites",
    startEnd: "Kathmandu",
    stay: "Hotels",
    summary:
      "Three days across the Kathmandu Valley's seven UNESCO World Heritage monuments, including evening aarti at Pashupatinath and the great stupa of Boudhanath.",
    highlights: [
      "Evening aarti at Pashupatinath Temple",
      "Boudhanath and Swayambhunath stupas",
      "Kathmandu, Patan and Bhaktapur Durbar Squares",
      "Changu Narayan, Nepal's oldest temple",
    ],
    itinerary: [
      { title: "Kathmandu Durbar Square, Swayambhunath and Patan" },
      { title: "Bhaktapur and Changu Narayan" },
      { title: "Boudhanath, then Pashupatinath and evening aarti" },
    ],
    includes: tourIncludes,
    excludes: tourExcludes,
    faqs: tourFaqs,
    art: { shape: "D", palette: "sunrise" },
    image: "exp-tours",
  },
  {
    slug: "chitwan-jungle-safari",
    title: "Chitwan Jungle Safari",
    country: "nepal",
    experiences: ["tours", "adventure"],
    region: "Chitwan National Park",
    days: 3,
    difficulty: "Easy",
    season: "Oct – Mar",
    seasonLong: "October–March",
    priceUsd: 340,
    tag: "Wildlife",
    startEnd: "Kathmandu",
    stay: "Jungle lodge",
    summary:
      "Search for one-horned rhinos, elephants and birdlife in Chitwan National Park by jeep, canoe and on foot, staying at a lodge on the park's edge.",
    highlights: [
      "Jeep safari in Chitwan National Park",
      "Dugout canoe trip on the Rapti River",
      "Guided jungle walk with naturalists",
      "Tharu cultural dance performance",
    ],
    itinerary: [
      { title: "Drive to Sauraha, sunset by the Rapti River", altitude: 150 },
      { title: "Canoe ride, jungle walk and jeep safari" },
      { title: "Early birdwatching, drive back to Kathmandu" },
    ],
    includes: [
      "Tourist bus between Kathmandu and Chitwan",
      "Jungle lodge with all meals",
      "National park fees and all listed activities",
      "Naturalist guide",
    ],
    excludes: tourExcludes,
    faqs: tourFaqs,
    art: { shape: "D", palette: "forest" },
    image: "pkg-chitwan",
  },
  {
    slug: "pokhara-paragliding",
    title: "Pokhara Tandem Paragliding",
    country: "nepal",
    experiences: ["adventure"],
    region: "Pokhara",
    days: 1,
    maxAltitude: 1590,
    maxAltitudeName: "Sarangkot take-off",
    difficulty: "Easy",
    season: "Sep – May",
    seasonLong: "September–May",
    priceUsd: 95,
    tag: "Bestseller",
    startEnd: "Pokhara",
    stay: "—",
    summary:
      "Take off from Sarangkot and soar above Phewa Lake with Machhapuchhre and the Annapurna range in front of you, with an experienced tandem pilot.",
    highlights: [
      "30-minute tandem flight with a licensed pilot",
      "Views of Annapurna and Machhapuchhre",
      "Landing at Phewa lakeside",
      "In-flight photos and video available",
    ],
    itinerary: [{ title: "Hotel pickup, drive to Sarangkot, briefing, flight and lakeside landing" }],
    includes: ["Tandem pilot and all equipment", "Hotel pickup and drop-off in Pokhara", "Insurance for the flight"],
    excludes: ["Photo/video package", "Tips"],
    faqs: adventureFaqs,
    art: { shape: "B", palette: "annapurna" },
    image: "exp-adventure",
  },
  {
    slug: "trishuli-river-rafting",
    title: "Trishuli River Rafting",
    country: "nepal",
    experiences: ["adventure"],
    region: "Trishuli River",
    days: 1,
    difficulty: "Easy",
    season: "Sep – Jun",
    seasonLong: "September–June",
    priceUsd: 75,
    tag: "Grade III rapids",
    startEnd: "Kathmandu",
    stay: "—",
    summary:
      "A full day of grade III white water on the Trishuli River, Nepal's most popular rafting run, with lunch on a riverside beach.",
    highlights: [
      "Around 3 hours on the water",
      "Fun grade III rapids, ideal for first-timers",
      "Riverside lunch",
      "Easy add-on on the way to Pokhara or Chitwan",
    ],
    itinerary: [{ title: "Drive to Charaudi, safety briefing, rafting, lunch and onward drive" }],
    includes: ["Professional river guides and safety kayaker", "All rafting equipment", "Lunch", "Transport"],
    excludes: ["Tips", "Personal expenses"],
    faqs: adventureFaqs,
    art: { shape: "D", palette: "langtang" },
    image: "adventure-rafting",
  },
  {
    slug: "bhote-koshi-bungee-jump",
    title: "Bhote Koshi Bungee Jump",
    country: "nepal",
    experiences: ["adventure"],
    region: "Bhote Koshi Gorge",
    days: 1,
    difficulty: "Easy",
    season: "All year",
    seasonLong: "All year",
    priceUsd: 120,
    tag: "160 m drop",
    startEnd: "Kathmandu",
    stay: "—",
    summary:
      "Jump from a 160 m suspension bridge over the Bhote Koshi river, near the Tibetan border: one of the highest bungee jumps in the world.",
    highlights: ["160 m jump from a suspension bridge", "Swing option available", "Certificate and T-shirt", "Lunch at the resort"],
    itinerary: [{ title: "Drive to the Last Resort, briefing, jump, lunch and drive back" }],
    includes: ["Bungee jump", "Return transport from Kathmandu", "Lunch"],
    excludes: ["Photo/video package", "Tips"],
    faqs: adventureFaqs,
    art: { shape: "D", palette: "forest" },
    image: "adventure-bungee",
  },
  {
    slug: "everest-helicopter-tour",
    title: "Everest Helicopter Tour",
    country: "nepal",
    experiences: ["adventure"],
    region: "Everest Region",
    days: 1,
    maxAltitude: 5545,
    maxAltitudeName: "Kala Patthar fly-over",
    difficulty: "Easy",
    season: "All year",
    seasonLong: "All year (clear mornings)",
    priceUsd: 1100,
    tag: "Bucket list",
    startEnd: "Kathmandu",
    stay: "—",
    summary:
      "Fly from Kathmandu to the foot of Everest in a single morning, with a breakfast stop at the Everest View Hotel, without trekking a step.",
    highlights: [
      "Close-up views of Everest, Lhotse and Ama Dablam",
      "Landing near Kala Patthar (weather permitting)",
      "Breakfast at the Everest View Hotel",
      "Back in Kathmandu by lunchtime",
    ],
    itinerary: [{ title: "Early flight to Lukla, Kala Patthar landing, breakfast at Syangboche, return to Kathmandu" }],
    includes: ["Shared helicopter seat", "Breakfast at Everest View Hotel", "National park fees", "Hotel transfers"],
    excludes: ["Private charter supplement", "Tips"],
    faqs: adventureFaqs,
    art: { shape: "A", palette: "khumbu" },
    image: "pkg-everest-heli",
  },
  {
    slug: "shivapuri-day-hike",
    title: "Shivapuri National Park Day Hike",
    country: "nepal",
    experiences: ["hiking"],
    region: "Kathmandu Valley",
    days: 1,
    maxAltitude: 2732,
    maxAltitudeName: "Shivapuri Peak",
    difficulty: "Moderate",
    season: "All year",
    seasonLong: "All year",
    priceUsd: 60,
    tag: "Day hike",
    startEnd: "Kathmandu",
    stay: "—",
    summary:
      "Climb through oak and rhododendron forest to Shivapuri Peak, the highest point on the Kathmandu Valley rim, with views to Langtang on clear days.",
    highlights: ["Forest trail through Shivapuri National Park", "Nagi Gompa nunnery", "Himalayan views on clear days", "Back in Kathmandu for dinner"],
    itinerary: [{ title: "Drive to Budhanilkantha, hike via Nagi Gompa to Shivapuri Peak and back (6–7 hours)" }],
    includes: ["Licensed hiking guide", "Return transport", "National park fee", "Packed lunch"],
    excludes: ["Tips", "Drinks"],
    faqs: adventureFaqs.slice(1),
    art: { shape: "D", palette: "langtang" },
    image: "exp-hiking",
  },
  {
    slug: "nagarkot-sunrise-hike",
    title: "Nagarkot Sunrise Hike",
    country: "nepal",
    experiences: ["hiking"],
    region: "Nagarkot",
    days: 2,
    maxAltitude: 2175,
    maxAltitudeName: "Nagarkot viewpoint",
    difficulty: "Easy",
    season: "Oct – May",
    seasonLong: "October–May",
    priceUsd: 140,
    tag: "Overnight",
    startEnd: "Kathmandu",
    stay: "Hill resort",
    summary:
      "Watch sunrise over the Himalaya from Nagarkot, then hike down through villages and pine forest to the ancient temple of Changu Narayan.",
    highlights: ["Himalayan sunrise from Nagarkot", "Village trail to Changu Narayan", "Overnight at a hill resort", "Optional Bhaktapur visit"],
    itinerary: [
      { title: "Drive to Nagarkot, short sunset hike", altitude: 2175 },
      { title: "Sunrise, hike to Changu Narayan, drive back to Kathmandu" },
    ],
    includes: ["Licensed hiking guide", "Transport", "Hill resort with dinner and breakfast"],
    excludes: ["Lunch", "Tips"],
    faqs: adventureFaqs.slice(1),
    art: { shape: "B", palette: "sunrise" },
  },
  {
    slug: "varanasi-bodhgaya-pilgrimage",
    title: "Varanasi & Bodhgaya Pilgrimage",
    country: "india",
    experiences: ["pilgrimage", "tours"],
    region: "Varanasi, Sarnath & Bodhgaya",
    days: 6,
    difficulty: "Easy",
    season: "Oct – Mar",
    seasonLong: "October–March",
    priceUsd: 890,
    tag: "Sacred cities",
    startEnd: "Varanasi / Gaya",
    stay: "Hotels",
    summary:
      "Ganga aarti on the ghats of Varanasi, the deer park of Sarnath and the Mahabodhi Temple in Bodhgaya: the heart of Hindu and Buddhist India in one journey.",
    highlights: [
      "Evening Ganga aarti at Dashashwamedh Ghat",
      "Sunrise boat ride on the Ganges",
      "Sarnath, site of the Buddha's first sermon",
      "Mahabodhi Temple and the Bodhi Tree",
    ],
    itinerary: [
      { title: "Arrive in Varanasi, evening Ganga aarti" },
      { title: "Sunrise boat ride, old city walk, Kashi Vishwanath" },
      { title: "Sarnath excursion" },
      { title: "Drive to Bodhgaya" },
      { title: "Mahabodhi Temple and monasteries" },
      { title: "Departure from Gaya" },
    ],
    includes: tourIncludes,
    excludes: tourExcludes,
    faqs: tourFaqs,
    art: { shape: "B", palette: "sunrise" },
    image: "pkg-varanasi",
  },
  {
    slug: "ladakh-monasteries-tour",
    title: "Ladakh Monasteries & Lakes Tour",
    country: "india",
    experiences: ["tours"],
    region: "Leh, Nubra & Pangong",
    days: 8,
    maxAltitude: 5359,
    maxAltitudeName: "Khardung La",
    difficulty: "Moderate",
    season: "Jun – Sep",
    seasonLong: "June–September",
    priceUsd: 1350,
    tag: "High desert",
    startEnd: "Leh",
    stay: "Hotels and camps",
    summary:
      "Tibetan Buddhist monasteries, the sand dunes of Nubra Valley and the shifting blues of Pangong Lake, over some of the world's highest motorable passes.",
    highlights: [
      "Thiksey, Hemis and Diskit monasteries",
      "Khardung La pass at 5,359 m",
      "Double-humped camels in Nubra Valley",
      "Overnight beside Pangong Lake",
    ],
    itinerary: [
      { title: "Fly into Leh, rest and acclimatise", altitude: 3500 },
      { title: "Shanti Stupa and Leh Palace", altitude: 3500 },
      { title: "Thiksey and Hemis monasteries", altitude: 3500 },
      { title: "Over Khardung La to Nubra Valley", altitude: 3100 },
      { title: "Nubra to Pangong Lake", altitude: 4250 },
      { title: "Pangong to Leh via Chang La", altitude: 3500 },
      { title: "Free day in Leh", altitude: 3500 },
      { title: "Departure from Leh" },
    ],
    includes: [...tourIncludes, "Inner Line Permits"],
    excludes: tourExcludes,
    faqs: tourFaqs,
    art: { shape: "B", palette: "mustang" },
    image: "dest-india",
  },
];

export const packages: Package[] = [...convertedTreks, ...otherPackages];

export function getPackage(slug: string): Package | undefined {
  return packages.find((p) => p.slug === slug);
}

export function packagesForCountry(country: string): Package[] {
  return packages.filter((p) => p.country === country);
}

export function packagesForExperience(experience: string): Package[] {
  if (experience === "international") return packages.filter((p) => p.country !== "nepal");
  return packages.filter((p) => p.experiences.includes(experience as ExperienceSlug));
}

export const featuredPackages = packages.filter((p) => p.featured);

/** Hand-picked lists for homepage carousels. */
export const spiritualSlugs = [
  "kailash-mansarovar-yatra",
  "lumbini-buddhist-circuit",
  "muktinath-yatra",
  "kathmandu-valley-heritage-tour",
  "varanasi-bodhgaya-pilgrimage",
];
export const adventureSlugs = [
  "trishuli-river-rafting",
  "pokhara-paragliding",
  "bhote-koshi-bungee-jump",
  "everest-helicopter-tour",
  "chitwan-jungle-safari",
];

export function pickPackages(slugs: string[]): Package[] {
  return slugs.map((s) => getPackage(s)).filter((p): p is Package => Boolean(p));
}

export function formatDuration(days: number): string {
  return days === 1 ? "1 Day" : `${days} Days`;
}
