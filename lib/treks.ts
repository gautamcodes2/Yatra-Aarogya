/**
 * All trek packages live here. To add a trek, copy an entry and change it.
 * Photos are NOT listed here: drop them in public/treks/<slug>/gallery/
 * (see README.md, "Adding photos").
 *
 * Prices are sample figures. Replace them with your own.
 */

export type Difficulty = "Easy" | "Moderate" | "Challenging" | "Strenuous";

export type Region =
  | "Everest"
  | "Annapurna"
  | "Langtang"
  | "Manaslu"
  | "Mustang"
  | "Kanchenjunga";

/** Which illustrated mountain shape/colours to use when a trek has no photo yet. */
export type ArtShape = "A" | "B" | "C" | "D";
export type ArtPalette =
  | "annapurna"
  | "khumbu"
  | "sunrise"
  | "forest"
  | "langtang"
  | "manaslu"
  | "lakes"
  | "mustang"
  | "kanch";

export type ItineraryDay = {
  title: string;
  /** Overnight / high-point altitude in metres. Omit for days without one. */
  altitude?: number;
};

export type Trek = {
  slug: string;
  title: string;
  region: Region;
  days: number;
  /** Highest point of the trek in metres. */
  maxAltitude: number;
  maxAltitudeName: string;
  difficulty: Difficulty;
  season: string;
  /** Long form of the season, used on the detail page. */
  seasonLong: string;
  priceUsd: number;
  /** Set this to show a struck-through "was" price and a "Save $X" badge. */
  originalPriceUsd?: number;
  tag: string;
  startEnd: string;
  stay: string;
  restrictedArea?: boolean;
  summary: string;
  highlights: string[];
  itinerary: ItineraryDay[];
  art: { shape: ArtShape; palette: ArtPalette };
};

export const regions: Region[] = [
  "Everest",
  "Annapurna",
  "Langtang",
  "Manaslu",
  "Mustang",
  "Kanchenjunga",
];

export const difficulties: Difficulty[] = ["Easy", "Moderate", "Challenging", "Strenuous"];

export const difficultyStyles: Record<Difficulty, { badge: string; tile: string; description: string }> = {
  Easy: {
    badge: "bg-green-100 text-green-800",
    tile: "bg-green-100 text-green-800",
    description: "4–6 hours a day, staying below about 3,500 m. A good first trek.",
  },
  Moderate: {
    badge: "bg-blue-100 text-blue-800",
    tile: "bg-blue-100 text-blue-800",
    description: "5–7 hours a day up to about 4,500 m, with some steep stone stairs.",
  },
  Challenging: {
    badge: "bg-orange-100 text-orange-800",
    tile: "bg-orange-100 text-orange-800",
    description: "6–8 hours a day with a high pass above 5,000 m. Prior hiking helps.",
  },
  Strenuous: {
    badge: "bg-red-100 text-red-800",
    tile: "bg-red-100 text-red-800",
    description: "Long days and several nights above 5,000 m, with acclimatisation days built in.",
  },
};

export const defaultIncludes = [
  "Government-licensed, English-speaking trekking guide",
  "Porter (1 porter for every 2 trekkers)",
  "Teahouse accommodation on the trek",
  "Three meals a day on the trek",
  "All trekking permits and national park fees",
  "Ground transport and domestic flights as per itinerary",
];

export const defaultExcludes = [
  "International flights and Nepal visa",
  "Travel insurance with helicopter evacuation cover",
  "Hotels and meals in Kathmandu and Pokhara",
  "Hot showers, wifi and battery charging on the trail",
  "Tips for your guide and porter",
];

export const treks: Trek[] = [
  {
    slug: "everest-base-camp-trek",
    title: "Everest Base Camp Trek",
    region: "Everest",
    days: 14,
    maxAltitude: 5545,
    maxAltitudeName: "Kala Patthar",
    difficulty: "Strenuous",
    season: "Spring · Autumn",
    seasonLong: "Mar–May, Sep–Nov",
    priceUsd: 1400,
    tag: "Most popular",
    startEnd: "Kathmandu",
    stay: "Teahouses",
    summary:
      "Fly into Lukla, follow the Dudh Koshi through Sherpa villages and stand beneath the Khumbu Icefall, with sunrise over Everest from Kala Patthar.",
    highlights: [
      "Scenic mountain flight to Lukla",
      "Namche Bazaar, the Sherpa capital",
      "Tengboche Monastery at dusk",
      "Sunrise on Everest from Kala Patthar",
      "Two acclimatisation days built in",
      "Sagarmatha National Park, a UNESCO World Heritage Site",
    ],
    itinerary: [
      { title: "Arrive in Kathmandu, trek briefing and gear check", altitude: 1400 },
      { title: "Fly to Lukla, trek to Phakding", altitude: 2610 },
      { title: "Phakding to Namche Bazaar", altitude: 3440 },
      { title: "Acclimatisation day in Namche", altitude: 3440 },
      { title: "Namche to Tengboche", altitude: 3860 },
      { title: "Tengboche to Dingboche", altitude: 4410 },
      { title: "Acclimatisation day in Dingboche", altitude: 4410 },
      { title: "Dingboche to Lobuche", altitude: 4940 },
      { title: "Gorak Shep and Everest Base Camp", altitude: 5364 },
      { title: "Kala Patthar at sunrise, descend to Pheriche", altitude: 5545 },
      { title: "Pheriche to Namche Bazaar", altitude: 3440 },
      { title: "Namche to Lukla", altitude: 2860 },
      { title: "Fly back to Kathmandu", altitude: 1400 },
      { title: "Departure" },
    ],
    art: { shape: "C", palette: "khumbu" },
  },
  {
    slug: "annapurna-base-camp-trek",
    title: "Annapurna Base Camp Trek",
    region: "Annapurna",
    days: 14,
    maxAltitude: 4130,
    maxAltitudeName: "Annapurna Base Camp",
    difficulty: "Moderate",
    season: "Spring · Autumn",
    seasonLong: "Mar–May, Sep–Nov",
    priceUsd: 650,
    tag: "Best seller",
    startEnd: "Kathmandu",
    stay: "Teahouses",
    summary:
      "Climb through rhododendron forest and Gurung villages to a glacial amphitheatre ringed by Annapurna I and Machapuchare.",
    highlights: [
      "Sunrise over the Dhaulagiri and Annapurna ranges from Poon Hill",
      "Gurung culture in Ghandruk and Chhomrong",
      "Machapuchare (Fishtail) Base Camp",
      "A night inside the Annapurna Sanctuary",
      "Natural hot springs at Jhinu Danda",
    ],
    itinerary: [
      { title: "Arrive in Kathmandu", altitude: 1400 },
      { title: "Drive or fly to Pokhara", altitude: 820 },
      { title: "Drive to Nayapul, trek to Tikhedhunga", altitude: 1540 },
      { title: "Tikhedhunga to Ghorepani", altitude: 2860 },
      { title: "Poon Hill sunrise, trek to Tadapani", altitude: 3210 },
      { title: "Tadapani to Chhomrong", altitude: 2170 },
      { title: "Chhomrong to Bamboo", altitude: 2310 },
      { title: "Bamboo to Deurali", altitude: 3230 },
      { title: "Deurali to Annapurna Base Camp via Machapuchare Base Camp", altitude: 4130 },
      { title: "Sunrise at base camp, descend to Bamboo", altitude: 2310 },
      { title: "Bamboo to Jhinu Danda hot springs", altitude: 1780 },
      { title: "Trek out and drive to Pokhara", altitude: 820 },
      { title: "Drive or fly to Kathmandu", altitude: 1400 },
      { title: "Departure" },
    ],
    art: { shape: "A", palette: "annapurna" },
  },
  {
    slug: "annapurna-circuit-trek",
    title: "Annapurna Circuit Trek",
    region: "Annapurna",
    days: 16,
    maxAltitude: 5416,
    maxAltitudeName: "Thorong La pass",
    difficulty: "Strenuous",
    season: "Spring · Autumn",
    seasonLong: "Mar–May, Oct–Nov",
    priceUsd: 1100,
    tag: "Crosses Thorong La",
    startEnd: "Kathmandu",
    stay: "Teahouses",
    summary:
      "A full loop around the Annapurna massif, from green rice terraces to the dry Manang valley and over the 5,416 m Thorong La.",
    highlights: [
      "Cross Thorong La, one of the world's highest trekking passes",
      "Acclimatise in the stone village of Manang",
      "Muktinath temple, sacred to Hindus and Buddhists",
      "The windswept Kali Gandaki gorge",
    ],
    itinerary: [
      { title: "Arrive in Kathmandu", altitude: 1400 },
      { title: "Drive to Chamje", altitude: 1430 },
      { title: "Chamje to Dharapani", altitude: 1860 },
      { title: "Dharapani to Chame", altitude: 2670 },
      { title: "Chame to Pisang", altitude: 3200 },
      { title: "Pisang to Manang via Upper Pisang", altitude: 3540 },
      { title: "Acclimatisation day in Manang", altitude: 3540 },
      { title: "Manang to Yak Kharka", altitude: 4050 },
      { title: "Yak Kharka to Thorong Phedi", altitude: 4450 },
      { title: "Cross Thorong La, descend to Muktinath", altitude: 5416 },
      { title: "Drive to Jomsom via Kagbeni", altitude: 2720 },
      { title: "Fly to Pokhara", altitude: 820 },
      { title: "Rest day in Pokhara", altitude: 820 },
      { title: "Drive to Kathmandu", altitude: 1400 },
      { title: "Free day in Kathmandu", altitude: 1400 },
      { title: "Departure" },
    ],
    art: { shape: "B", palette: "annapurna" },
  },
  {
    slug: "ghorepani-poon-hill-trek",
    title: "Ghorepani Poon Hill Trek",
    region: "Annapurna",
    days: 5,
    maxAltitude: 3210,
    maxAltitudeName: "Poon Hill",
    difficulty: "Easy",
    season: "Oct – Apr",
    seasonLong: "October to April",
    priceUsd: 450,
    tag: "Family friendly",
    startEnd: "Pokhara",
    stay: "Teahouses",
    summary:
      "A short loop from Pokhara through rhododendron forest to Poon Hill, one of the finest sunrise viewpoints in the Himalaya.",
    highlights: [
      "Sunrise over Dhaulagiri and Annapurna South",
      "Rhododendron forests, in bloom in spring",
      "Gurung village of Ghandruk",
      "Short enough for families and first-timers",
    ],
    itinerary: [
      { title: "Drive from Pokhara to Nayapul, trek to Tikhedhunga", altitude: 1540 },
      { title: "Tikhedhunga to Ghorepani", altitude: 2860 },
      { title: "Poon Hill sunrise, trek to Tadapani", altitude: 3210 },
      { title: "Tadapani to Ghandruk", altitude: 1940 },
      { title: "Trek to Nayapul, drive to Pokhara", altitude: 820 },
    ],
    art: { shape: "B", palette: "sunrise" },
  },
  {
    slug: "mardi-himal-trek",
    title: "Mardi Himal Trek",
    region: "Annapurna",
    days: 7,
    maxAltitude: 4500,
    maxAltitudeName: "Mardi Himal Base Camp",
    difficulty: "Moderate",
    season: "Spring · Autumn",
    seasonLong: "Mar–May, Sep–Nov",
    priceUsd: 600,
    tag: "New trek",
    startEnd: "Pokhara",
    stay: "Teahouses",
    summary:
      "A quiet ridge-line route from Pokhara that climbs through mossy forest to face Machapuchare up close.",
    highlights: [
      "Ridge walk with Machapuchare straight ahead",
      "Fewer trekkers than the classic Annapurna routes",
      "Sunrise from the base camp viewpoint",
      "Starts and ends in Pokhara",
    ],
    itinerary: [
      { title: "Drive from Pokhara to Kande, trek to Pothana", altitude: 1990 },
      { title: "Pothana to Forest Camp", altitude: 2550 },
      { title: "Forest Camp to Low Camp", altitude: 2990 },
      { title: "Low Camp to High Camp", altitude: 3580 },
      { title: "Base camp viewpoint at sunrise, descend to Low Camp", altitude: 4500 },
      { title: "Low Camp to Siding village", altitude: 1750 },
      { title: "Drive to Pokhara", altitude: 820 },
    ],
    art: { shape: "A", palette: "forest" },
  },
  {
    slug: "langtang-valley-trek",
    title: "Langtang Valley Trek",
    region: "Langtang",
    days: 9,
    maxAltitude: 3870,
    maxAltitudeName: "Kyanjin Gompa",
    difficulty: "Moderate",
    season: "Spring · Autumn",
    seasonLong: "Mar–May, Sep–Nov",
    priceUsd: 700,
    tag: "Close to Kathmandu",
    startEnd: "Kathmandu",
    stay: "Teahouses",
    summary:
      "The closest big-mountain trek to Kathmandu: a glacier-carved valley of Tamang villages, yak pastures and the Kyanjin monastery.",
    highlights: [
      "No flight needed: start by road from Kathmandu",
      "Tamang culture and the rebuilt Langtang village",
      "Kyanjin Gompa and its cheese factory",
      "Optional climb of Kyanjin Ri (4,773 m)",
    ],
    itinerary: [
      { title: "Arrive in Kathmandu", altitude: 1400 },
      { title: "Drive to Syabrubesi", altitude: 1460 },
      { title: "Syabrubesi to Lama Hotel", altitude: 2470 },
      { title: "Lama Hotel to Langtang village", altitude: 3430 },
      { title: "Langtang village to Kyanjin Gompa", altitude: 3870 },
      { title: "Explore Kyanjin, optional hike up Kyanjin Ri", altitude: 3870 },
      { title: "Kyanjin Gompa to Lama Hotel", altitude: 2470 },
      { title: "Lama Hotel to Syabrubesi", altitude: 1460 },
      { title: "Drive to Kathmandu", altitude: 1400 },
    ],
    art: { shape: "C", palette: "langtang" },
  },
  {
    slug: "manaslu-circuit-trek",
    title: "Manaslu Circuit Trek",
    region: "Manaslu",
    days: 13,
    maxAltitude: 5167,
    maxAltitudeName: "Larkya La pass",
    difficulty: "Challenging",
    season: "Spring · Autumn",
    seasonLong: "Mar–May, Sep–Nov",
    priceUsd: 986,
    tag: "Restricted area permit",
    startEnd: "Kathmandu",
    stay: "Teahouses",
    restrictedArea: true,
    summary:
      "A remote loop around the world's eighth-highest mountain, through Tibetan-influenced villages and over the Larkya La.",
    highlights: [
      "Circle Manaslu (8,163 m)",
      "Cross the Larkya La at 5,167 m",
      "Tibetan Buddhist villages of Samagaon and Samdo",
      "Far quieter than Everest or Annapurna",
    ],
    itinerary: [
      { title: "Drive from Kathmandu to Machha Khola", altitude: 930 },
      { title: "Machha Khola to Jagat", altitude: 1410 },
      { title: "Jagat to Deng", altitude: 1860 },
      { title: "Deng to Namrung", altitude: 2630 },
      { title: "Namrung to Lho", altitude: 3180 },
      { title: "Lho to Samagaon", altitude: 3530 },
      { title: "Acclimatisation day in Samagaon", altitude: 3530 },
      { title: "Samagaon to Samdo", altitude: 3860 },
      { title: "Samdo to Dharamsala (Larkya Phedi)", altitude: 4460 },
      { title: "Cross Larkya La, descend to Bimthang", altitude: 5167 },
      { title: "Bimthang to Dharapani", altitude: 1860 },
      { title: "Drive to Kathmandu", altitude: 1400 },
      { title: "Departure" },
    ],
    art: { shape: "B", palette: "manaslu" },
  },
  {
    slug: "gokyo-lakes-trek",
    title: "Gokyo Lakes Trek",
    region: "Everest",
    days: 12,
    maxAltitude: 5357,
    maxAltitudeName: "Gokyo Ri",
    difficulty: "Challenging",
    season: "Spring · Autumn",
    seasonLong: "Mar–May, Sep–Nov",
    priceUsd: 1250,
    tag: "Turquoise glacier lakes",
    startEnd: "Kathmandu",
    stay: "Teahouses",
    summary:
      "An Everest-region alternative to base camp: turquoise glacial lakes and a summit view of four 8,000 m peaks from Gokyo Ri.",
    highlights: [
      "View Everest, Lhotse, Makalu and Cho Oyu from Gokyo Ri",
      "The Gokyo lakes and Ngozumpa Glacier",
      "Quieter trail than the main base camp route",
      "Namche Bazaar and Sherpa villages",
    ],
    itinerary: [
      { title: "Fly to Lukla, trek to Phakding", altitude: 2610 },
      { title: "Phakding to Namche Bazaar", altitude: 3440 },
      { title: "Acclimatisation day in Namche", altitude: 3440 },
      { title: "Namche to Dole", altitude: 4040 },
      { title: "Dole to Machhermo", altitude: 4470 },
      { title: "Machhermo to Gokyo", altitude: 4790 },
      { title: "Gokyo Ri at sunrise, explore the fifth lake", altitude: 5357 },
      { title: "Gokyo to Dole", altitude: 4040 },
      { title: "Dole to Namche Bazaar", altitude: 3440 },
      { title: "Namche to Lukla", altitude: 2860 },
      { title: "Fly to Kathmandu", altitude: 1400 },
      { title: "Departure" },
    ],
    art: { shape: "A", palette: "lakes" },
  },
  {
    slug: "upper-mustang-trek",
    title: "Upper Mustang Trek",
    region: "Mustang",
    days: 14,
    maxAltitude: 3840,
    maxAltitudeName: "Lo Manthang",
    difficulty: "Moderate",
    season: "May – Oct",
    seasonLong: "May to October (rain-shadow region)",
    priceUsd: 1900,
    tag: "Restricted area permit",
    startEnd: "Kathmandu",
    stay: "Teahouses",
    restrictedArea: true,
    summary:
      "Walk into the former Kingdom of Lo: red cliffs, cave dwellings and the walled city of Lo Manthang, in the rain shadow of the Himalaya.",
    highlights: [
      "The walled city of Lo Manthang",
      "Ancient sky caves and painted monasteries",
      "Trekkable through the monsoon",
      "Desert canyon scenery unlike anywhere else in Nepal",
    ],
    itinerary: [
      { title: "Arrive in Kathmandu", altitude: 1400 },
      { title: "Drive or fly to Pokhara", altitude: 820 },
      { title: "Fly to Jomsom, trek to Kagbeni", altitude: 2810 },
      { title: "Kagbeni to Chele", altitude: 3050 },
      { title: "Chele to Syangboche", altitude: 3475 },
      { title: "Syangboche to Ghami", altitude: 3520 },
      { title: "Ghami to Tsarang", altitude: 3560 },
      { title: "Tsarang to Lo Manthang", altitude: 3840 },
      { title: "Explore Lo Manthang and the Chhoser caves", altitude: 3840 },
      { title: "Lo Manthang to Drakmar", altitude: 3810 },
      { title: "Drakmar to Ghiling", altitude: 3570 },
      { title: "Drive to Jomsom", altitude: 2720 },
      { title: "Fly to Pokhara, continue to Kathmandu", altitude: 1400 },
      { title: "Departure" },
    ],
    art: { shape: "D", palette: "mustang" },
  },
  {
    slug: "everest-three-passes-trek",
    title: "Everest Three Passes Trek",
    region: "Everest",
    days: 19,
    maxAltitude: 5545,
    maxAltitudeName: "Kala Patthar",
    difficulty: "Strenuous",
    season: "Spring · Autumn",
    seasonLong: "Apr–May, Oct–Nov",
    priceUsd: 1700,
    tag: "For experienced trekkers",
    startEnd: "Kathmandu",
    stay: "Teahouses",
    summary:
      "The complete Everest region: Renjo La, Cho La and Kongma La, plus Gokyo, Everest Base Camp and Kala Patthar in one loop.",
    highlights: [
      "Three passes above 5,300 m",
      "Gokyo lakes and Everest Base Camp on one trip",
      "Glacier crossing on the Cho La",
      "Quiet villages of Thame and Lungden",
    ],
    itinerary: [
      { title: "Fly to Lukla, trek to Phakding", altitude: 2610 },
      { title: "Phakding to Namche Bazaar", altitude: 3440 },
      { title: "Acclimatisation day in Namche", altitude: 3440 },
      { title: "Namche to Thame", altitude: 3800 },
      { title: "Thame to Lungden", altitude: 4380 },
      { title: "Cross Renjo La, descend to Gokyo", altitude: 5360 },
      { title: "Gokyo Ri and rest day", altitude: 5357 },
      { title: "Gokyo to Thagnak", altitude: 4700 },
      { title: "Cross Cho La, descend to Dzongla", altitude: 5420 },
      { title: "Dzongla to Lobuche", altitude: 4940 },
      { title: "Gorak Shep and Everest Base Camp", altitude: 5364 },
      { title: "Kala Patthar at sunrise, back to Lobuche", altitude: 5545 },
      { title: "Cross Kongma La, descend to Chhukung", altitude: 5535 },
      { title: "Chhukung to Tengboche", altitude: 3860 },
      { title: "Tengboche to Namche Bazaar", altitude: 3440 },
      { title: "Namche to Lukla", altitude: 2860 },
      { title: "Fly to Kathmandu", altitude: 1400 },
      { title: "Reserve day for weather", altitude: 1400 },
      { title: "Departure" },
    ],
    art: { shape: "C", palette: "khumbu" },
  },
  {
    slug: "kanchenjunga-base-camp-trek",
    title: "Kanchenjunga Base Camp Trek",
    region: "Kanchenjunga",
    days: 21,
    maxAltitude: 5143,
    maxAltitudeName: "Pangpema (North Base Camp)",
    difficulty: "Strenuous",
    season: "Spring · Autumn",
    seasonLong: "Mar–May, Oct–Nov",
    priceUsd: 2400,
    tag: "Remote wilderness",
    startEnd: "Kathmandu",
    stay: "Teahouses and basic lodges",
    restrictedArea: true,
    summary:
      "A long wilderness trek in far-eastern Nepal to both the north and south base camps of the world's third-highest mountain.",
    highlights: [
      "North and South Kanchenjunga base camps",
      "Some of the least-visited trails in Nepal",
      "Limbu and Sherpa villages",
      "Glaciers and high pastures around Lhonak",
    ],
    itinerary: [
      { title: "Arrive in Kathmandu", altitude: 1400 },
      { title: "Fly to Bhadrapur, drive to Ilam", altitude: 1600 },
      { title: "Drive to Taplejung", altitude: 1820 },
      { title: "Drive to Sekathum", altitude: 1650 },
      { title: "Sekathum to Amjilosa", altitude: 2510 },
      { title: "Amjilosa to Gyabla", altitude: 2730 },
      { title: "Gyabla to Ghunsa", altitude: 3595 },
      { title: "Acclimatisation day in Ghunsa", altitude: 3595 },
      { title: "Ghunsa to Kambachen", altitude: 4050 },
      { title: "Kambachen to Lhonak", altitude: 4780 },
      { title: "Day hike to Pangpema (North Base Camp)", altitude: 5143 },
      { title: "Lhonak to Ghunsa", altitude: 3595 },
      { title: "Ghunsa to Sele Le", altitude: 4290 },
      { title: "Cross Sinion La and Mirgin La to Tseram", altitude: 3870 },
      { title: "Day hike to Oktang (South Base Camp viewpoint)", altitude: 4730 },
      { title: "Tseram to Tortong", altitude: 2995 },
      { title: "Tortong to Yamphudin", altitude: 2080 },
      { title: "Trek to Khebang, drive to Taplejung", altitude: 1820 },
      { title: "Drive to Bhadrapur" },
      { title: "Fly to Kathmandu", altitude: 1400 },
      { title: "Departure" },
    ],
    art: { shape: "B", palette: "kanch" },
  },
  {
    slug: "tsum-valley-trek",
    title: "Tsum Valley Trek",
    region: "Manaslu",
    days: 12,
    maxAltitude: 3700,
    maxAltitudeName: "Mu Gompa",
    difficulty: "Moderate",
    season: "Spring · Autumn",
    seasonLong: "Mar–May, Sep–Nov",
    priceUsd: 1150,
    tag: "Hidden valley",
    startEnd: "Kathmandu",
    stay: "Teahouses and homestays",
    restrictedArea: true,
    summary:
      "A sacred Himalayan valley near the Tibetan border, opened to trekkers only in 2008, with ancient monasteries and nunneries.",
    highlights: [
      "Mu Gompa and Rachen nunnery",
      "Traditional Tsumba villages and homestays",
      "Close to the Tibetan border",
      "Very few other trekkers",
    ],
    itinerary: [
      { title: "Drive from Kathmandu to Machha Khola", altitude: 930 },
      { title: "Machha Khola to Jagat", altitude: 1410 },
      { title: "Jagat to Lokpa", altitude: 2240 },
      { title: "Lokpa to Chumling", altitude: 2386 },
      { title: "Chumling to Chhokangparo", altitude: 3031 },
      { title: "Chhokangparo to Nile", altitude: 3361 },
      { title: "Day hike to Mu Gompa, back to Nile", altitude: 3700 },
      { title: "Nile to Chhokangparo via Rachen nunnery", altitude: 3031 },
      { title: "Chhokangparo to Lokpa", altitude: 2240 },
      { title: "Lokpa to Jagat", altitude: 1410 },
      { title: "Jagat to Machha Khola", altitude: 930 },
      { title: "Drive to Kathmandu", altitude: 1400 },
    ],
    art: { shape: "D", palette: "manaslu" },
  },
];

export function getTrek(slug: string): Trek | undefined {
  return treks.find((t) => t.slug === slug);
}

export function formatUsd(amount: number): string {
  return `$${amount.toLocaleString("en-US")}`;
}

export function formatMetres(metres: number): string {
  return `${metres.toLocaleString("en-US")} m`;
}
