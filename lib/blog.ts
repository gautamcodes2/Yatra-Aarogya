/**
 * Travel blog articles. To add one, copy an entry. `body` is a list of
 * paragraphs; a paragraph starting with "## " becomes a sub-heading.
 * `image` is a file name in public/images/ (without extension).
 */
import type { Art } from "@/lib/catalog";

export type BlogCategory =
  | "Nepal Travel Guide"
  | "Bhutan Travel Guide"
  | "Tibet Travel Guide"
  | "India Travel Guide"
  | "Trekking Tips"
  | "Hiking Guides"
  | "Adventure Travel"
  | "Culture & Heritage"
  | "Religious & Spiritual Travel"
  | "Best Time to Travel"
  | "Travel News and Updates";

export type BlogPost = {
  slug: string;
  title: string;
  category: BlogCategory;
  excerpt: string;
  readMinutes: number;
  image?: string;
  art: Art;
  /** Related package slugs shown at the end of the article. */
  related?: string[];
  body: string[];
};

export const posts: BlogPost[] = [
  {
    slug: "best-time-to-visit-nepal",
    title: "Best Time to Visit Nepal",
    category: "Best Time to Travel",
    excerpt: "Spring rhododendrons or crystal-clear autumn skies? A season-by-season guide to planning your Nepal trip.",
    readMinutes: 5,
    image: "blog-1",
    art: { shape: "B", palette: "annapurna" },
    related: ["everest-base-camp-trek", "annapurna-base-camp-trek", "kathmandu-valley-heritage-tour"],
    body: [
      "Nepal can be visited all year, but the season you choose shapes everything: the views, the trail conditions, the crowds and even what you'll pack.",
      "## Autumn (September to November)",
      "Autumn is Nepal's peak season. The monsoon has washed the air clean, skies are reliably clear and daytime temperatures in the hills are comfortable. It's the best time for classic treks such as Everest Base Camp and the Annapurna Circuit, and it coincides with Dashain and Tihar, Nepal's biggest festivals.",
      "## Spring (March to May)",
      "Spring is the second high season. Rhododendron forests bloom red, pink and white below 3,500 m, and it's warmer at altitude than in autumn. Haze can build up in the afternoons, so start walking early for the best mountain views.",
      "## Winter (December to February)",
      "Winter brings cold nights in the mountains but sunny, stable days. Lower treks such as Ghorepani Poon Hill and Mardi Himal are excellent and quiet, and it's the ideal time for cultural tours and jungle safaris in Chitwan.",
      "## Monsoon (June to August)",
      "Summer rains make many trails muddy and clouds hide the peaks, but the landscape is lush and green. This is the perfect time for rain-shadow areas such as Upper Mustang, and for Tibet, where the Kailash season is at its height.",
      "Not sure which season suits your plans? Send us your dates and we'll suggest the best options.",
    ],
  },
  {
    slug: "trekking-preparation-guide",
    title: "Trekking Preparation Guide",
    category: "Trekking Tips",
    excerpt: "Training, packing and altitude: everything you need to know before your first Himalayan trek.",
    readMinutes: 6,
    image: "exp-trekking",
    art: { shape: "A", palette: "khumbu" },
    related: ["ghorepani-poon-hill-trek", "everest-base-camp-trek"],
    body: [
      "You don't need to be an athlete to trek in Nepal, but a little preparation makes the difference between enduring a trek and enjoying it.",
      "## Training",
      "Start 8–12 weeks before you travel. Walk or hike regularly, ideally with a light pack and some hills or stairs. Aim to be comfortable walking 5–6 hours on consecutive days. Cardio such as cycling, swimming or running builds the stamina you'll need at altitude.",
      "## Altitude",
      "Altitude sickness can affect anyone regardless of fitness. The keys are to ascend gradually, drink plenty of water, avoid alcohol and tell your guide about any headache, nausea or dizziness. All our itineraries include acclimatisation days above 3,000 m.",
      "## What to pack",
      "Layering is everything: a moisture-wicking base layer, a fleece, a down jacket and a waterproof shell. Add broken-in trekking boots, a warm sleeping bag (rated to −10 °C for high treks), a headtorch, sunglasses, sunscreen and a refillable water bottle with purification tablets.",
      "## Insurance and documents",
      "Make sure your travel insurance covers trekking to your maximum altitude and helicopter evacuation. Bring passport photos for permits; we arrange the permits themselves.",
    ],
  },
  {
    slug: "exploring-bhutan",
    title: "Exploring Bhutan: What to Expect",
    category: "Bhutan Travel Guide",
    excerpt: "Visas, the Sustainable Development Fee, dress codes and the highlights of the Land of the Thunder Dragon.",
    readMinutes: 5,
    image: "blog-2",
    art: { shape: "D", palette: "forest" },
    related: ["bhutan-cultural-highlights-tour"],
    body: [
      "Bhutan is unlike anywhere else in the Himalaya. Tourism is deliberately limited, traditions are part of daily life and the landscape is remarkably unspoilt.",
      "## Visas and fees",
      "All visitors except Indian, Bangladeshi and Maldivian nationals need a visa arranged in advance through a licensed operator, and pay a daily Sustainable Development Fee that funds healthcare, education and conservation. We include both in our Bhutan packages.",
      "## Getting there",
      "Druk Air and Bhutan Airlines fly into Paro from Kathmandu, Delhi, Bangkok and a few other cities. The flight from Kathmandu passes Everest and Kanchenjunga: ask for a seat on the left side.",
      "## Etiquette",
      "Dress modestly when visiting dzongs and temples: long sleeves and trousers or long skirts. Walk clockwise around chortens and prayer wheels, and always ask before photographing people.",
      "## Highlights",
      "The hike to Tiger's Nest Monastery, Punakha Dzong, the Dochula Pass and the black-necked cranes of Phobjikha Valley are unmissable. Time your visit with a tsechu festival for masked dances and colourful crowds.",
    ],
  },
  {
    slug: "tibet-travel-guide",
    title: "Tibet Travel Guide: Permits, Altitude and Routes",
    category: "Tibet Travel Guide",
    excerpt: "How to get the Tibet Travel Permit, cope with high altitude and choose between Lhasa, Everest and Kailash.",
    readMinutes: 5,
    image: "dest-tibet",
    art: { shape: "C", palette: "mustang" },
    related: ["lhasa-everest-base-camp-tour", "kailash-mansarovar-yatra"],
    body: [
      "Tibet requires more planning than most destinations, but the reward is access to one of the most extraordinary places on earth.",
      "## Permits",
      "Foreign travellers need a Chinese visa (a group visa when entering from Nepal) and a Tibet Travel Permit, plus additional permits for areas outside Lhasa such as Everest and Kailash. Permits are only issued through licensed agencies, and independent travel is not allowed. We handle the whole process.",
      "## Altitude",
      "Lhasa sits at 3,650 m and much of the plateau is higher. Plan at least two easy days in Lhasa before going higher, drink plenty of water and keep exertion low on arrival.",
      "## Choosing a route",
      "Lhasa and its monasteries can be seen in 4–5 days. Adding Shigatse and Everest North Base Camp makes a classic 8-day overland journey to Kathmandu. The Kailash Mansarovar Yatra takes about two weeks and is best from May to September.",
    ],
  },
  {
    slug: "kailash-mansarovar-yatra-guide",
    title: "A Pilgrim's Guide to Kailash Mansarovar",
    category: "Religious & Spiritual Travel",
    excerpt: "The significance of Mount Kailash, how the parikrama works and how to prepare for the yatra.",
    readMinutes: 6,
    image: "spiritual-kailash",
    art: { shape: "C", palette: "mustang" },
    related: ["kailash-mansarovar-yatra", "muktinath-yatra"],
    body: [
      "For Hindus, Mount Kailash is the abode of Lord Shiva. For Buddhists it is the home of Demchok, for Jains the place where Rishabhanatha attained liberation, and for followers of Bön the seat of spiritual power. No one has ever climbed it.",
      "## Lake Mansarovar",
      "At 4,590 m, Mansarovar is one of the highest freshwater lakes in the world. Pilgrims take a holy dip, perform puja on its shores and collect its water to carry home.",
      "## The parikrama",
      "The 52 km circuit around Kailash takes three days. The second day crosses the Dolma La Pass at 5,630 m, the physical and spiritual high point of the journey. Horses and porters can be hired for those who need them.",
      "## Preparing",
      "Begin walking regularly several months before the yatra and have a medical check-up. Pack warm layers, as nights are below freezing even in summer. Our itineraries include acclimatisation days and carry oxygen cylinders for safety.",
    ],
  },
  {
    slug: "nepal-travel-guide-first-timers",
    title: "Nepal Travel Guide for First-Timers",
    category: "Nepal Travel Guide",
    excerpt: "Visas, money, SIM cards, etiquette and what to see beyond the trails.",
    readMinutes: 5,
    image: "dest-nepal",
    art: { shape: "A", palette: "khumbu" },
    related: ["kathmandu-valley-heritage-tour", "chitwan-jungle-safari", "ghorepani-poon-hill-trek"],
    body: [
      "Nepal is welcoming, affordable and endlessly varied. Here's what first-time visitors should know.",
      "## Visa and arrival",
      "Most nationalities can get a visa on arrival at Kathmandu airport for 15, 30 or 90 days. Fill in the online form before you fly to save time.",
      "## Money and connectivity",
      "The currency is the Nepali Rupee. ATMs are common in Kathmandu and Pokhara but rare on trekking routes, so carry enough cash. Local SIM cards from Ncell or Nepal Telecom are cheap and work in most of the hills.",
      "## Etiquette",
      "Greet people with 'Namaste', remove shoes before entering homes and temples, walk clockwise around stupas and ask before photographing people. Some Hindu temples, including Pashupatinath's main shrine, are closed to non-Hindus.",
      "## Beyond trekking",
      "Spend a few days exploring the Kathmandu Valley's seven UNESCO sites, relax by the lake in Pokhara, go on safari in Chitwan or visit Lumbini, the birthplace of the Buddha.",
    ],
  },
  {
    slug: "varanasi-bodhgaya-guide",
    title: "Varanasi and Bodhgaya: India's Sacred Heart",
    category: "India Travel Guide",
    excerpt: "Ganga aarti, sunrise boat rides and the Mahabodhi Temple: planning a pilgrimage in northern India.",
    readMinutes: 4,
    image: "pkg-varanasi",
    art: { shape: "B", palette: "sunrise" },
    related: ["varanasi-bodhgaya-pilgrimage", "lumbini-buddhist-circuit"],
    body: [
      "Varanasi and Bodhgaya are just a few hours apart, yet together they hold the most sacred places in Hinduism and Buddhism.",
      "## Varanasi",
      "Watch the evening Ganga aarti at Dashashwamedh Ghat, take a boat at sunrise as pilgrims bathe and pray, and wander the lanes of the old city to Kashi Vishwanath Temple.",
      "## Sarnath",
      "Just outside Varanasi, Sarnath is where the Buddha gave his first sermon. The Dhamek Stupa and the archaeological museum are well worth a half day.",
      "## Bodhgaya",
      "The Mahabodhi Temple marks the place where the Buddha attained enlightenment beneath the Bodhi Tree. Monasteries built by Buddhist nations from Thailand to Japan surround it.",
      "Combine this journey with Lumbini in Nepal to complete the major sites of the Buddhist circuit.",
    ],
  },
  {
    slug: "adventure-activities-nepal",
    title: "Adventure Beyond Trekking in Nepal",
    category: "Adventure Travel",
    excerpt: "Paragliding, rafting, bungee jumping and helicopter flights: Nepal's best adrenaline experiences.",
    readMinutes: 4,
    image: "exp-adventure",
    art: { shape: "B", palette: "annapurna" },
    related: ["pokhara-paragliding", "trishuli-river-rafting", "bhote-koshi-bungee-jump", "everest-helicopter-tour"],
    body: [
      "Nepal's mountains and rivers make it one of the best adventure destinations in the world, even if you don't want to trek.",
      "## Paragliding in Pokhara",
      "Pokhara is rated among the world's top paragliding sites. Tandem flights from Sarangkot glide over Phewa Lake with the Annapurna range in front of you. No experience needed.",
      "## White water rafting",
      "The Trishuli offers fun grade III rapids for beginners, while the Bhote Koshi, Kali Gandaki and Sun Koshi offer more serious white water and multi-day river trips.",
      "## Bungee jumping",
      "The 160 m jump over the Bhote Koshi gorge near the Tibetan border is one of the highest in the world.",
      "## Helicopter tours",
      "Short on time? A morning helicopter tour takes you to the foot of Everest and back to Kathmandu by lunch.",
    ],
  },
];

export function getPost(slug: string): BlogPost | undefined {
  return posts.find((p) => p.slug === slug);
}

/** Categories that currently have at least one post, in display order. */
export function activeCategories(): BlogCategory[] {
  const order: BlogCategory[] = [
    "Nepal Travel Guide",
    "Bhutan Travel Guide",
    "Tibet Travel Guide",
    "India Travel Guide",
    "Trekking Tips",
    "Hiking Guides",
    "Adventure Travel",
    "Culture & Heritage",
    "Religious & Spiritual Travel",
    "Best Time to Travel",
    "Travel News and Updates",
  ];
  return order.filter((c) => posts.some((p) => p.category === c));
}
