export type ItineraryDay = {
  day: number;
  date: string;
  location: string;
  title: string;
  subtitle: string;
  bullets: string[];
  tag?: { icon: "hotel" | "plane" | "safari"; text: string };
  image: string; // public path
};

export const itinerary: ItineraryDay[] = [
  {
    day: 1,
    date: "23 December 2026",
    location: "Cape Town",
    title: "Arrival – Cape Town",
    subtitle: "Welcome to the Mother City",
    bullets: [
      "VIP Meet & Greet at Cape Town International Airport",
      "Private luxury transfer",
      "Check-in at Winchester Boutique Hotel – Top Tier Rooms"
    ],
    tag: { icon: "hotel", text: "Winchester Boutique Hotel" },
    image: "/images/day1-cape-town.jpg"
  },
  {
    day: 2,
    date: "24 December 2026",
    location: "Cape Town",
    title: "Cape Town – Table Mountain",
    subtitle: "Signature Views & City Highlights",
    bullets: [
      "Private guide and vehicle at your disposal",
      "Table Mountain cableway (weather permitting)",
      "Curated lunch and time at leisure"
    ],
    tag: { icon: "safari", text: "Private Touring" },
    image: "/images/day2-table-mountain.jpg"
  },
  {
    day: 3,
    date: "25 December 2026",
    location: "Cape Peninsula",
    title: "Cape Peninsula",
    subtitle: "Coastal Icons",
    bullets: [
      "Chapman’s Peak drive and viewpoints",
      "Cape Point and penguins (optional)",
      "Return to the city for a relaxed evening"
    ],
    image: "/images/day3-peninsula.jpg"
  },
  {
    day: 4,
    date: "26 December 2026",
    location: "Winelands",
    title: "Winelands Escape",
    subtitle: "Vineyards & Mountains",
    bullets: [
      "Private transfer to the Cape Winelands",
      "Tasting experiences tailored to your group",
      "Golden hour views over the vines"
    ],
    image: "/images/day4-winelands.jpg"
  },
  {
    day: 5,
    date: "27 December 2026",
    location: "Okavango Delta",
    title: "Okavango Delta",
    subtitle: "Water Safari Begins",
    bullets: [
      "Charter flight into the Delta",
      "Camp arrival and orientation",
      "Afternoon water activities"
    ],
    image: "/images/day5-okavango.jpg"
  },
  {
    day: 6,
    date: "28 December 2026",
    location: "Okavango Delta",
    title: "Delta Immersion",
    subtitle: "Mokoro & Wilderness",
    bullets: [
      "Morning mokoro excursion",
      "Guided nature walk (conditions permitting)",
      "Sunset on the water"
    ],
    image: "/images/day6-mokoro.jpg"
  },
  {
    day: 7,
    date: "29 December 2026",
    location: "Savute",
    title: "Savute Transfer",
    subtitle: "Predator Country",
    bullets: [
      "Transfer to Savute",
      "Afternoon game drive",
      "Evening around the fire"
    ],
    image: "/images/day7-savute.jpg"
  },
  {
    day: 8,
    date: "30 December 2026",
    location: "Savute",
    title: "Savute Game Viewing",
    subtitle: "Big Cats & Big Skies",
    bullets: [
      "Morning and afternoon private game drives",
      "Focus on predator sightings",
      "Sundowners in the bush"
    ],
    image: "/images/day8-savute-game.jpg"
  },
  {
    day: 9,
    date: "31 December 2026",
    location: "Victoria Falls",
    title: "Victoria Falls",
    subtitle: "New Year’s Eve Celebration",
    bullets: [
      "Transfer to Victoria Falls",
      "Falls visit and scenic viewpoints",
      "New Year’s Eve dinner"
    ],
    image: "/images/day9-vic-falls.jpg"
  },
  {
    day: 10,
    date: "01 January 2027",
    location: "Sabi Sands",
    title: "Sabi Sands Arrival",
    subtitle: "Luxury Safari Finale",
    bullets: [
      "Flight to South Africa and transfer to Sabi Sands",
      "Lodge welcome and first drive",
      "Private vehicle for your group"
    ],
    image: "/images/day10-sabi-sabi.jpg"
  },
  {
    day: 11,
    date: "02 January 2027",
    location: "Sabi Sands",
    title: "Sabi Sands",
    subtitle: "Big Five Encounters",
    bullets: [
      "Twice-daily game drives",
      "Trackers and expert guiding",
      "Leisure time at the lodge"
    ],
    image: "/images/day11-safari.jpg"
  },
  {
    day: 12,
    date: "03 January 2027",
    location: "Sabi Sands",
    title: "Sabi Sands",
    subtitle: "Bush Moments",
    bullets: [
      "Sunrise drive",
      "Optional spa or downtime",
      "Evening drive and dinner under the stars"
    ],
    image: "/images/day12-bush.jpg"
  },
  {
    day: 13,
    date: "04 January 2027",
    location: "Sabi Sands",
    title: "Final Safari Day",
    subtitle: "Golden Hour Farewell",
    bullets: [
      "Last full day of game viewing",
      "Photography focus",
      "Farewell sundowners"
    ],
    image: "/images/day13-sunset.jpg"
  },
  {
    day: 14,
    date: "05 January 2027",
    location: "Departure",
    title: "Departures",
    subtitle: "Homebound",
    bullets: [
      "Morning transfer and check-in assistance",
      "Final goodbyes",
      "Onward travel"
    ],
    image: "/images/day14-departure.jpg"
  }
];
