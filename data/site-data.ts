export type NavLink = {
  href: string;
  label: string;
};

export const navLinks: NavLink[] = [
  { href: "/", label: "Home" },
  { href: "/sourcing", label: "Sourcing" },
  { href: "/services", label: "Services" },
  { href: "/locations", label: "Locations" },
];

export const marqueeMessages = [
  "Next Vintage Drop: Friday @ Gwarimpa",
  "Fresh Grade-A Bales Landed This Week",
  "Daily Rack Updates on Instagram + TikTok",
];

export type DropAlert = {
  title: string;
  day: string;
  time: string;
  location: string;
  focus: string;
  vibe: string;
};

export const dropAlerts: DropAlert[] = [
  {
    title: "Y2K Denim Drop",
    day: "Thursday",
    time: "4:00 PM",
    location: "Gwarimpa",
    focus: "Baggy jeans, mini skirts, cargo cuts",
    vibe: "Street archive energy",
  },
  {
    title: "Winter Jackets + Knits",
    day: "Saturday",
    time: "11:00 AM",
    location: "Kubwa",
    focus: "Puffers, wool knits, varsity layers",
    vibe: "Layer season essentials",
  },
  {
    title: "Vintage Tees + Workwear",
    day: "Tuesday",
    time: "3:30 PM",
    location: "Kubwa",
    focus: "Graphic tees, chore coats, rugged staples",
    vibe: "Everyday thrift rotation",
  },
];

export type WeeklyDropItem = {
  day: string;
  theme: string;
  timeWindow: string;
  location: string;
};

export const weeklyDropSchedule: WeeklyDropItem[] = [
  {
    day: "Monday",
    theme: "Graphic Tees + Jersey Rack Refresh",
    timeWindow: "2:00 PM to 5:00 PM",
    location: "Kubwa",
  },
  {
    day: "Wednesday",
    theme: "Denim Reload + Street Trousers",
    timeWindow: "1:30 PM to 4:30 PM",
    location: "Gwarimpa",
  },
  {
    day: "Friday",
    theme: "Premium Vintage Mix Bale Opening",
    timeWindow: "12:00 PM to 5:30 PM",
    location: "Gwarimpa",
  },
  {
    day: "Saturday",
    theme: "Outerwear, Knits + Weekend Flex Picks",
    timeWindow: "11:00 AM to 6:00 PM",
    location: "Kubwa",
  },
];

export type SourcingStep = {
  title: string;
  description: string;
};

export const sourcingSteps: SourcingStep[] = [
  {
    title: "Grade-A Bale Hunt",
    description:
      "We source carefully selected bales with a focus on wearable quality, durable fabrics, and standout style potential.",
  },
  {
    title: "Sorting + Quality Sweep",
    description:
      "Every piece is opened, inspected, and sorted by condition, fit, fabric, and trend relevance before it reaches the floor.",
  },
  {
    title: "Curated Rack Building",
    description:
      "Instead of chaotic digging, we group looks into intuitive rails so customers can find gems quickly and confidently.",
  },
  {
    title: "Community Drop Release",
    description:
      "We release curated selections in timed drops and announce them through social channels, making each visit feel fresh.",
  },
];

export type ServiceIconName = "star" | "shirt" | "boxes";

export type ServiceOffering = {
  title: string;
  summary: string;
  icon: ServiceIconName;
  details: string[];
  cta: string;
};

export const serviceOfferings: ServiceOffering[] = [
  {
    title: "Personal Styling Sessions",
    summary:
      "One-on-one styling for clients who want signature fits without spending all day hunting.",
    icon: "star",
    details: [
      "Closet moodboard planning",
      "Body-type and vibe-based curation",
      "Outfit pairing for shoots, events, and everyday wear",
    ],
    cta: "Book via Instagram DM",
  },
  {
    title: "Curated Thrift Bundles",
    summary:
      "Send your budget and vibe, and our team builds a custom thrift pack from current stock.",
    icon: "shirt",
    details: [
      "Streetwear, old-money, minimal, or Y2K bundles",
      "Smart picks matched to your size profile",
      "Ideal for students, creators, and busy professionals",
    ],
    cta: "Request a bundle drop",
  },
  {
    title: "Wholesale / Bale Purchases",
    summary:
      "For resellers and small vendors who want reliable stock from trusted sorting sessions.",
    icon: "boxes",
    details: [
      "Bulk rails available after quality checks",
      "Transparent category previews before pickup",
      "Pickup support from Kubwa and Gwarimpa locations",
    ],
    cta: "Send wholesale inquiry",
  },
];

export type LocationDetail = {
  name: string;
  tagline: string;
  address: string;
  landmarkDirections: string;
  hours: Array<{ day: string; time: string }>;
  mapEmbedUrl: string;
  directionsUrl: string;
};

export const locationDetails: LocationDetail[] = [
  {
    name: "Kubwa Store",
    tagline: "Main community rack + weekend bale openings",
    address: "2nd Floor, Opposite Kubwa Village Market, Kubwa, Abuja",
    landmarkDirections:
      "From Arab Road, head toward Kubwa Village Market. We are above the pharmacy block facing the main road.",
    hours: [
      { day: "Mon - Thu", time: "10:00 AM - 7:00 PM" },
      { day: "Friday", time: "10:00 AM - 8:00 PM" },
      { day: "Saturday", time: "9:30 AM - 8:00 PM" },
      { day: "Sunday", time: "12:00 PM - 6:00 PM" },
    ],
    mapEmbedUrl: "https://maps.google.com/maps?q=Kubwa%20Abuja&z=14&output=embed",
    directionsUrl: "https://www.google.com/maps/search/?api=1&query=Kubwa,+Abuja",
  },
  {
    name: "Gwarimpa Store",
    tagline: "Fresh weekly drops + premium vintage rails",
    address: "Plot 14, 3rd Avenue, Gwarimpa Estate, Abuja",
    landmarkDirections:
      "Enter 3rd Avenue from the main express and continue to the corner by the mini roundabout. The store is beside the coffee spot.",
    hours: [
      { day: "Mon - Thu", time: "10:30 AM - 7:30 PM" },
      { day: "Friday", time: "10:30 AM - 8:30 PM" },
      { day: "Saturday", time: "10:00 AM - 8:30 PM" },
      { day: "Sunday", time: "12:00 PM - 6:30 PM" },
    ],
    mapEmbedUrl: "https://maps.google.com/maps?q=Gwarimpa%20Abuja&z=14&output=embed",
    directionsUrl:
      "https://www.google.com/maps/search/?api=1&query=3rd+Avenue,+Gwarimpa+Abuja",
  },
];
