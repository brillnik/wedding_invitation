import mehendiImg from "../public/images/mehendi-velvet.jpg";
import lanternsImg from "../public/images/twilight-lanterns.jpg";
import sheeshImg from "../public/images/sheesh-mahal.jpg";
import coupleImg from "../public/images/couple-illustrated.jpg";

export const VENUE =
  "Bodhgaya Regency Hotel, near Japanese Temple, Mastipur, Bodh Gaya, Bihar 824231";
export const MAP_URL =
  "https://www.google.com/maps/search/?api=1&query=Bodhgaya+Regency+Hotel+Mastipur+Bodh+Gaya+Bihar+824231";
export const WEDDING_ISO = "2027-04-23T19:00:00+05:30";

export const EVENTS = [
  {
    id: "mehendi",
    name: "Mehendi Soirée",
    short: "Mehendi",
    day: 22,
    dayLabel: "Thu · 22 Apr",
    time: "4:00 PM",
    start: "20270422T160000",
    end: "20270422T190000",
    dress: "Emerald, Sage & Floral Prints",
    swatches: ["#12382C", "#8FA98B", "#E7A6B4"],
    image: mehendiImg,
  },
  {
    id: "sangeet",
    name: "Starlit Sangeet",
    short: "Sangeet",
    day: 22,
    dayLabel: "Thu · 22 Apr",
    time: "7:30 PM",
    start: "20270422T193000",
    end: "20270422T233000",
    dress: "Indo-Western Glam",
    swatches: ["#121C36", "#C9A24D", "#B24B6B"],
    image: lanternsImg,
  },
  {
    id: "haldi",
    name: "Haldi Carnival",
    short: "Haldi",
    day: 23,
    dayLabel: "Fri · 23 Apr",
    time: "10:30 AM",
    start: "20270423T103000",
    end: "20270423T133000",
    dress: "Sunlit Marigold & Ivory",
    swatches: ["#F2B632", "#FFF6DC", "#E58A1F"],
    image: null,
  },
  {
    id: "wedding",
    name: "Shubh Vivaah · Pheras",
    short: "Wedding",
    day: 23,
    dayLabel: "Fri · 23 Apr",
    time: "7:00 PM",
    start: "20270423T190000",
    end: "20270423T235900",
    dress: "Royal Wine Crimson & Gold",
    swatches: ["#5A0E24", "#B8860B", "#F1D9A6"],
    image: sheeshImg,
  },
];

export const FAMILIES = [
  {
    title: "Bride's Family",
    person: "Pallavi",
    relation: "Daughter of",
    parents: ["Himanshu Joshi", "Subha Joshi"],
  },
  {
    title: "Groom's Family",
    person: "Nikhil",
    relation: "Son of",
    parents: ["Dharmendra Kumar Singh", "Neetu Singh"],
  },
];

export const STORY = [
  {
    chapter: "Chapter 01",
    title: "The First Conversation",
    text: "What started as a simple introduction quickly turned into hours of effortless laughter and late-evening talks neither of us wanted to end.",
    image: coupleImg,
  },
  {
    chapter: "Chapter 02",
    title: "Under the Fairy Lights",
    text: "An evening under garden string lights—the exact moment captured in our portrait—when we knew we had found our home in each other.",
    image: lanternsImg,
  },
  {
    chapter: "Chapter 03",
    title: "Families Unite & The Roka",
    text: "With the blessings of both families, joyful rituals, and warm celebrations, our two worlds became one big family.",
    image: mehendiImg,
  },
  {
    chapter: "Chapter 04 · Bodh Gaya",
    title: "The Wedding Weekend",
    text: "On 22 & 23 April 2027, we begin our forever in Bodh Gaya, surrounded by the people we love most.",
    image: sheeshImg,
  },
];

export const QUIZ = [
  {
    q: "Where is the wedding?",
    options: ["Bodh Gaya", "Patna", "Varanasi", "Jaipur"],
    answer: "Bodh Gaya",
  },
  {
    q: "What is the Haldi dress code?",
    options: [
      "Sunlit marigold & ivory",
      "Emerald & sage",
      "Royal wine & gold",
      "All black",
    ],
    answer: "Sunlit marigold & ivory",
  },
  {
    q: "Where did they know they had found home in each other?",
    options: [
      "Under the fairy lights",
      "On a train",
      "At a temple",
      "In a library",
    ],
    answer: "Under the fairy lights",
  },
  {
    q: "Which is the nearest airport?",
    options: [
      "Gaya International (GAY)",
      "Delhi (DEL)",
      "Ranchi (IXR)",
      "Kolkata (CCU)",
    ],
    answer: "Gaya International (GAY)",
  },
];

export const HOTELS = [
  {
    name: "Bodhgaya Regency Hotel",
    tag: "Wedding Venue and Accommodation",
    meta: "Near Japanese Temple, Mastipur, Bodh Gaya · 824231",
    text: "Our wedding venue, where all celebrations take place. Stay right here to be part of every moment.",
    venue: true,
  },
  {
    name: "Welcomhotel by ITC Hotels, Bodh Gaya",
    meta: "5-Star · Gaya–Bodhgaya Road, Sujata Bypass",
    text: "Spacious rooms, outdoor swimming pool, gardens, and full convention hospitality.",
  },
  {
    name: "Hyatt Place Bodh Gaya",
    meta: "5-Star · Katorwa Road, Bodh Gaya",
    text: "Contemporary luxury rooms and dining, conveniently located near Mahabodhi Temple.",
  },
];

export const TRAVEL = [
  {
    id: "air",
    title: "Arriving by Air — Gaya Airport (GAY)",
    text: "Gaya International Airport is the nearest airport, roughly 12 km from Bodh Gaya (about 30 minutes by road). Taxis and cabs are available outside the terminal. Patna Airport is an alternative, around 3 hours away by road.",
  },
  {
    id: "train",
    title: "By Train (Gaya Junction) & Local Transfers",
    text: "Gaya Junction is the closest major railway station, around 15 km from Bodh Gaya (about 40 minutes by road). Autos, taxis and cabs are available outside the station. Please plan your transfer in advance and reach out to the family if you need help.",
  },
];

export const SHAGUN_AMOUNTS = [501, 1101, 2101, 5101, 11000];
export const MEALS = ["Vegetarian", "Jain", "Non-vegetarian"];
export const BLESSING_SUGGESTIONS = [
  "Wishing you a lifetime of love, laughter and togetherness.",
  "May your journey together be filled with endless joy.",
  "Congratulations! So happy to celebrate with you both.",
];

export const MENU = [
  { id: "events", label: "Celebrations" },
  { id: "story", label: "Our story" },
  { id: "quiz", label: "Quiz" },
  { id: "rsvp", label: "RSVP", highlight: true },
  { id: "blessings", label: "Blessings" },
  { id: "shagun", label: "Shagun" },
  { id: "stay", label: "Stay & travel" },
];

export const gcalUrl = (ev) =>
  "https://calendar.google.com/calendar/render?" +
  new URLSearchParams({
    action: "TEMPLATE",
    text: `${ev.name} · Pallavi & Nikhil`,
    dates: `${ev.start}/${ev.end}`,
    ctz: "Asia/Kolkata",
    location: VENUE,
    details: `Dress code: ${ev.dress}`,
  }).toString();

export const shareInvite = (guest) => {
  const origin = typeof window !== "undefined" ? window.location.origin : "";
  const msg = `You are warmly invited to the wedding of Pallavi & Nikhil — 22 & 23 April 2027, Bodh Gaya.\nOpen your invitation: ${origin}${guest ? "?guest=" + encodeURIComponent(guest) : ""}`;
  window.open(
    `https://wa.me/?text=${encodeURIComponent(msg)}`,
    "_blank",
    "noopener",
  );
};

// JS libraries (confetti, Razorpay) can't read CSS variables, so resolve the live theme here.
export const themeColor = (name) =>
  typeof window === "undefined"
    ? ""
    : getComputedStyle(document.documentElement)
        .getPropertyValue(`--${name}`)
        .trim();
export const confettiColors = () =>
  ["gold", "gold-light", "primary"].map(themeColor);
