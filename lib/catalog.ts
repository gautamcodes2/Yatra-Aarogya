/**
 * Countries ("Destinations") and activity types ("Experiences").
 *
 * A visitor who knows WHERE they want to go browses Destinations → Bhutan.
 * A visitor who knows WHAT they want to do browses Experiences → Trekking.
 * Both lead to the same packages in lib/packages.ts.
 *
 * `image` is a file name in public/images/ (without extension). If the file
 * does not exist yet, the illustration described by `art` is shown instead.
 */
import type { ArtPalette, ArtShape } from "@/lib/treks";

export type CountrySlug = "nepal" | "bhutan" | "tibet" | "india";

export type ExperienceSlug =
  | "trekking"
  | "tours"
  | "hiking"
  | "adventure"
  | "pilgrimage"
  | "peak-climbing"
  | "international";

export type Art = { shape: ArtShape; palette: ArtPalette };

export type Place = { name: string; description: string };

export type Country = {
  slug: CountrySlug;
  name: string;
  tagline: string;
  intro: string;
  image: string;
  art: Art;
  /** Shown on the country page and in the Destinations menu. */
  places: Place[];
  facts: { label: string; value: string }[];
};

export type Experience = {
  slug: ExperienceSlug;
  name: string;
  /** One line, used on cards. */
  short: string;
  intro: string;
  image: string;
  art: Art;
  /** Sub-categories shown on the experience page and in the menu. */
  categories: string[];
};

export const countries: Country[] = [
  {
    slug: "nepal",
    name: "Nepal",
    tagline: "Eight of the world's ten highest peaks, ancient temples and warm mountain villages.",
    intro:
      "Nepal is where most Himalayan journeys begin. Trek to Everest or around Annapurna, explore the medieval squares of the Kathmandu Valley, visit Lumbini, the birthplace of the Buddha, or look for rhinos in Chitwan's jungle.",
    image: "dest-nepal",
    art: { shape: "A", palette: "khumbu" },
    places: [
      {
        name: "Trekking Regions",
        description: "Everest, Annapurna, Langtang, Manaslu, Mustang and Kanchenjunga, from easy teahouse walks to high passes.",
      },
      {
        name: "Cultural Destinations",
        description: "Kathmandu, Bhaktapur and Patan Durbar Squares, Bandipur and the lakeside town of Pokhara.",
      },
      {
        name: "Religious Destinations",
        description: "Pashupatinath, Boudhanath, Swayambhunath, Muktinath and Lumbini.",
      },
      {
        name: "Wildlife Destinations",
        description: "Chitwan and Bardia National Parks: one-horned rhinos, elephants, birds and, with luck, a tiger.",
      },
      {
        name: "Adventure Destinations",
        description: "Paragliding in Pokhara, rafting on the Trishuli and Bhote Koshi, bungee jumping and mountain flights.",
      },
    ],
    facts: [
      { label: "Best time", value: "Mar–May, Sep–Nov" },
      { label: "Visa", value: "On arrival for most nationalities" },
      { label: "Currency", value: "Nepali Rupee (NPR)" },
      { label: "Gateway", value: "Kathmandu (KTM)" },
    ],
  },
  {
    slug: "bhutan",
    name: "Bhutan",
    tagline: "The last Himalayan kingdom: fortress monasteries, prayer-flag passes and pristine forests.",
    intro:
      "Bhutan measures success in Gross National Happiness and keeps tourism small on purpose. Expect cliffside monasteries, colourful festivals, carefully preserved traditions and some of the cleanest mountain air on earth.",
    image: "dest-bhutan",
    art: { shape: "D", palette: "forest" },
    places: [
      { name: "Paro", description: "Home of the international airport and the cliffside Tiger's Nest Monastery." },
      { name: "Thimphu", description: "A capital without traffic lights: markets, the giant Buddha Dordenma and Tashichho Dzong." },
      { name: "Punakha", description: "The riverside Punakha Dzong and the Dochula Pass with its 108 chortens." },
      { name: "Bumthang", description: "Bhutan's spiritual heartland of ancient temples and wide valleys." },
      { name: "Phobjikha Valley", description: "A glacial valley where black-necked cranes winter from November to February." },
    ],
    facts: [
      { label: "Best time", value: "Mar–May, Sep–Nov" },
      { label: "Visa", value: "Arranged in advance through a licensed operator" },
      { label: "Currency", value: "Ngultrum (BTN)" },
      { label: "Gateway", value: "Paro (PBH)" },
    ],
  },
  {
    slug: "tibet",
    name: "Tibet",
    tagline: "The roof of the world: Lhasa's palaces, sacred Mount Kailash and the north face of Everest.",
    intro:
      "Tibet sits at an average of 4,500 m on a vast high plateau. Pilgrims walk around Mount Kailash and Lake Mansarovar, monks debate in Sera Monastery, and the Potala Palace still dominates Lhasa's skyline.",
    image: "dest-tibet",
    art: { shape: "C", palette: "mustang" },
    places: [
      { name: "Lhasa", description: "The Potala Palace, Jokhang Temple and the pilgrim circuit of the Barkhor." },
      { name: "Mount Kailash", description: "The holiest mountain for Hindus, Buddhists, Jains and Bön followers." },
      { name: "Lake Mansarovar", description: "A sacred turquoise lake at 4,590 m, at the foot of Kailash." },
      { name: "Shigatse", description: "Tibet's second city and the seat of Tashilhunpo Monastery." },
      { name: "Everest North Base Camp", description: "Drive to 5,200 m for a full view of Everest's north face from Rongbuk." },
    ],
    facts: [
      { label: "Best time", value: "Apr–Oct" },
      { label: "Permits", value: "Chinese visa + Tibet Travel Permit (we arrange)" },
      { label: "Currency", value: "Chinese Yuan (CNY)" },
      { label: "Gateway", value: "Kathmandu or Lhasa" },
    ],
  },
  {
    slug: "india",
    name: "India",
    tagline: "Sacred rivers, Buddhist pilgrimage sites and the high deserts of Ladakh.",
    intro:
      "From the ghats of Varanasi to Bodhgaya, where the Buddha found enlightenment, northern India holds some of the most important pilgrimage sites in Asia. Further north, Ladakh offers stark mountain scenery and Tibetan Buddhist culture.",
    image: "dest-india",
    art: { shape: "B", palette: "sunrise" },
    places: [
      { name: "Varanasi", description: "One of the world's oldest living cities, with evening aarti on the Ganges." },
      { name: "Bodhgaya", description: "The Mahabodhi Temple, where the Buddha attained enlightenment." },
      { name: "Sarnath", description: "Where the Buddha gave his first teaching after enlightenment." },
      { name: "Ladakh", description: "High-altitude desert, monasteries like Thiksey and Hemis, and Pangong Lake." },
      { name: "Sikkim & Darjeeling", description: "Tea gardens, Buddhist monasteries and views of Kanchenjunga." },
    ],
    facts: [
      { label: "Best time", value: "Oct–Mar (plains), Jun–Sep (Ladakh)" },
      { label: "Visa", value: "e-Visa for most nationalities" },
      { label: "Currency", value: "Indian Rupee (INR)" },
      { label: "Gateway", value: "Delhi, Varanasi or overland from Nepal" },
    ],
  },
];

export const experiences: Experience[] = [
  {
    slug: "trekking",
    name: "Trekking",
    short: "Himalayan trekking adventures",
    intro:
      "Multi-day walks through the Himalaya with a licensed guide and porters, staying in family-run teahouses. Permits, transport and accommodation are arranged, so you can just walk.",
    image: "exp-trekking",
    art: { shape: "A", palette: "khumbu" },
    categories: [
      "Everest Region Treks",
      "Annapurna Region Treks",
      "Langtang Region Treks",
      "Manaslu Region Treks",
      "Mustang Region Treks",
      "Dolpo Region Treks",
      "Kanchenjunga Region Treks",
      "Short and Easy Treks",
      "Luxury Treks",
      "Camping Treks",
      "Private and Group Treks",
    ],
  },
  {
    slug: "tours",
    name: "Tours",
    short: "Culture, heritage and discovery",
    intro:
      "Guided cultural journeys through UNESCO heritage sites, living villages and wildlife parks. Comfortable hotels, private transport and a local guide who knows the stories behind every temple.",
    image: "exp-tours",
    art: { shape: "D", palette: "sunrise" },
    categories: [
      "Nepal Cultural Tours",
      "Heritage Tours",
      "Wildlife Tours",
      "Village Tours",
      "Photography Tours",
      "Family Tours",
      "Luxury Tours",
      "Bhutan Tours",
      "Tibet Tours",
      "India Tours",
    ],
  },
  {
    slug: "hiking",
    name: "Hiking",
    short: "Short walks and day hikes",
    intro:
      "Not enough time for a full trek? Day hikes from Kathmandu and Pokhara reach forested ridges, hilltop temples and Himalayan viewpoints, and you're back for dinner.",
    image: "exp-hiking",
    art: { shape: "D", palette: "langtang" },
    categories: [
      "Kathmandu Day Hiking",
      "Pokhara Hiking",
      "Nagarkot Hiking",
      "Shivapuri Hiking",
      "Champadevi Hiking",
      "Phulchowki Hiking",
      "Short Nature Walks",
    ],
  },
  {
    slug: "adventure",
    name: "Adventure",
    short: "Outdoor and adrenaline activities",
    intro:
      "Fly with the eagles above Pokhara, raft Himalayan rivers, leap from one of the world's highest bungee bridges or take a helicopter to Everest. Every activity uses licensed, safety-certified operators.",
    image: "exp-adventure",
    art: { shape: "B", palette: "annapurna" },
    categories: [
      "Paragliding",
      "Bungee Jumping",
      "White Water Rafting",
      "Kayaking",
      "Zipline",
      "Mountain Biking",
      "Canyoning",
      "Rock Climbing",
      "Jungle Safari",
      "Helicopter Tours",
      "Mountain Flights",
    ],
  },
  {
    slug: "pilgrimage",
    name: "Pilgrimage Tours",
    short: "Hindu and Buddhist journeys",
    intro:
      "Journeys to the most sacred sites of the Himalaya, planned with care for ritual, comfort and altitude: from Pashupatinath and Muktinath to Lumbini, Bodhgaya and the circuit of Mount Kailash.",
    image: "exp-pilgrimage",
    art: { shape: "C", palette: "sunrise" },
    categories: [
      "Hindu Pilgrimage Tours",
      "Buddhist Pilgrimage Tours",
      "Kailash Mansarovar Yatra",
      "Muktinath Yatra",
      "Pashupatinath Tours",
      "Lumbini Buddhist Circuit",
      "Monastery Tours",
    ],
  },
  {
    slug: "peak-climbing",
    name: "Peak Climbing",
    short: "Your first Himalayan summit",
    intro:
      "Trekking peaks such as Island Peak, Mera Peak and Lobuche East are the natural next step after a high-altitude trek. Expedition-grade guides, climbing gear and pre-climb training are included.",
    image: "exp-peak-climbing",
    art: { shape: "C", palette: "khumbu" },
    categories: ["Island Peak (6,189 m)", "Mera Peak (6,476 m)", "Lobuche East (6,119 m)", "Yala Peak (5,732 m)"],
  },
  {
    slug: "international",
    name: "International Tours",
    short: "Bhutan, Tibet and India",
    intro:
      "Cross the border with the same local team: Bhutan's fortress monasteries, Tibet's high plateau and the sacred cities of northern India. We handle visas, permits and every connection.",
    image: "exp-international",
    art: { shape: "D", palette: "forest" },
    categories: ["Bhutan Tours", "Tibet Tours", "India Tours", "Multi-country Journeys"],
  },
];

/** Experiences shown on the homepage, in this order. */
export const homepageExperiences: ExperienceSlug[] = [
  "trekking",
  "tours",
  "hiking",
  "adventure",
  "pilgrimage",
  "international",
];

export function getCountry(slug: string): Country | undefined {
  return countries.find((c) => c.slug === slug);
}

export function getExperience(slug: string): Experience | undefined {
  return experiences.find((e) => e.slug === slug);
}

/** "Everest Region Treks" → "everest-region-treks" (used for #anchors). */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
