/**
 * Editable text for the homepage, About, Services and Contact pages.
 */

export const whyTravelWithUs = [
  {
    title: "Local Himalayan Expertise",
    text: "We're a Kathmandu-based team who grew up in these mountains and have walked every route we sell.",
  },
  {
    title: "Experienced Guides and Tour Leaders",
    text: "Government-licensed guides trained in first aid and altitude awareness, speaking your language.",
  },
  {
    title: "Personalised Travel Experiences",
    text: "Every itinerary can be adapted: your dates, your pace, your hotel standard, your interests.",
  },
  {
    title: "Responsible and Sustainable Tourism",
    text: "Fair wages and insurance for porters, local suppliers and a strict leave-no-trace policy.",
  },
  {
    title: "Safety and Customer Care",
    text: "24/7 support while you travel, satellite communication on remote routes and clear evacuation plans.",
  },
  {
    title: "Authentic Local Connections",
    text: "Family-run teahouses, homestays and village visits that put money directly into local hands.",
  },
];

/**
 * ⚠️ REPLACE THESE WITH GENUINE GUEST REVIEWS BEFORE LAUNCH.
 * They are layout placeholders only. Publishing invented reviews is
 * misleading to customers and illegal in many countries.
 */
export const reviews = [
  {
    name: "Guest name",
    country: "Country",
    trip: "Everest Base Camp Trek",
    text: "Placeholder review. Paste a real guest's words here: what they loved about the trip, the guide and the support.",
  },
  {
    name: "Guest name",
    country: "Country",
    trip: "Bhutan Cultural Highlights Tour",
    text: "Placeholder review. Short, specific quotes from real travellers build the most trust.",
  },
  {
    name: "Guest name",
    country: "Country",
    trip: "Kailash Mansarovar Yatra",
    text: "Placeholder review. Link to your TripAdvisor or Google reviews page for verification.",
  },
];

/** Leave empty ("") to hide the "Read more reviews" link. */
export const reviewsUrl = "";

export type Service = { slug: string; name: string; description: string };

export const services: Service[] = [
  {
    slug: "domestic-flight-booking",
    name: "Domestic Flight Booking",
    description: "Lukla, Pokhara, Jomsom, Bharatpur and other domestic flights, with rebooking help when weather causes delays.",
  },
  {
    slug: "international-flight-assistance",
    name: "International Flight Assistance",
    description: "Advice on the best routes and connections into Kathmandu, Paro, Lhasa and Delhi.",
  },
  {
    slug: "hotel-reservations",
    name: "Hotel Reservations",
    description: "From budget guesthouses to five-star and heritage hotels in Kathmandu, Pokhara, Chitwan and beyond.",
  },
  {
    slug: "tourist-bus-booking",
    name: "Tourist Bus Booking",
    description: "Comfortable tourist buses between Kathmandu, Pokhara, Chitwan and Lumbini.",
  },
  {
    slug: "private-vehicle-rental",
    name: "Private Vehicle Rental",
    description: "Cars, vans and coaches with experienced drivers, by the day or for a full tour.",
  },
  {
    slug: "airport-transfers",
    name: "Airport Transfers",
    description: "Meet-and-greet pickups at Kathmandu airport, day or night.",
  },
  {
    slug: "jeep-rental",
    name: "Jeep Rental",
    description: "4WD jeeps for mountain roads to Mustang, Manaslu, Langtang and trailheads.",
  },
  {
    slug: "helicopter-charter",
    name: "Helicopter Charter",
    description: "Private charters for sightseeing, trek shortcuts, pilgrimages and emergency evacuation.",
  },
  {
    slug: "trekking-permits-assistance",
    name: "Trekking Permits Assistance",
    description: "TIMS, national park, conservation area and restricted-area permits, arranged before you arrive.",
  },
  {
    slug: "travel-planning-assistance",
    name: "Travel Planning Assistance",
    description: "Free help choosing the right route, season and combination of destinations for your trip.",
  },
  {
    slug: "customised-holiday-packages",
    name: "Customised Holiday Packages",
    description: "Tailor-made itineraries combining trekking, culture, wildlife and multiple countries.",
  },
];

export const generalFaqs = [
  {
    q: "How do I book a trip?",
    a: "Send us an enquiry or a WhatsApp message with your dates and group size. We'll confirm availability and the final price, then secure your booking with a deposit.",
  },
  {
    q: "Can you customise an itinerary?",
    a: "Yes. Every package can be adjusted, and we regularly create fully tailor-made trips combining Nepal, Bhutan, Tibet and India.",
  },
  {
    q: "When is the best time to visit the Himalayas?",
    a: "Spring (March–May) and autumn (September–November) offer the clearest skies. Tibet and Ladakh are best from May to September, and lowland Nepal and India from October to March.",
  },
  {
    q: "Is travel insurance required?",
    a: "Yes, for all trekking, climbing and Tibet trips. Your policy must cover the maximum altitude of your trip and helicopter evacuation.",
  },
  {
    q: "Do I need a visa?",
    a: "Nepal offers visas on arrival for most nationalities. Bhutan and Tibet visas and permits are arranged by us in advance. India offers e-visas for most nationalities.",
  },
  {
    q: "What payment methods do you accept?",
    a: "Bank transfer and major credit cards. The balance can be paid on arrival in Kathmandu.",
  },
];

export const aboutSections = {
  story:
    "Yatra Aarogya began with a simple idea: travellers deserve to see the Himalaya through the eyes of the people who live here. What started with a handful of guides leading treks in the Everest and Annapurna regions has grown into a full travel company covering Nepal, Bhutan, Tibet and India.",
  overview:
    "We are a Kathmandu-based, government-registered travel and trekking company. Our team of guides, tour leaders, drivers and office staff plan and run treks, cultural tours, pilgrimages and adventure activities across the Himalaya.",
  mission:
    "Our mission is to create safe, authentic and memorable journeys while sharing the benefits of tourism fairly with local communities.",
  vision:
    "Our vision is to be the most trusted local partner for travellers exploring the Himalayas and beyond.",
  responsible: [
    "Porters are paid fairly, insured and never carry more than 25 kg",
    "We use family-run teahouses, homestays and local suppliers",
    "Leave-no-trace on every trail, with refillable water instead of plastic bottles",
    "Respect for local customs, monasteries and sacred sites",
    "Support for community projects in the villages we visit",
  ],
};

/** ⚠️ Replace with your real team members (add a photo in public/images/team-<n>.jpg). */
export const team = [
  { name: "Team member", role: "Founder & Managing Director" },
  { name: "Team member", role: "Head of Operations" },
  { name: "Team member", role: "Senior Trekking Guide" },
  { name: "Team member", role: "Tour Leader, Bhutan & Tibet" },
];

/**
 * Associations and partners you are actually a member of, e.g.
 * "Nepal Tourism Board", "Trekking Agencies' Association of Nepal (TAAN)".
 * Leave empty to show a short placeholder line instead.
 */
export const partners: string[] = [];
