import type { Place, Trek } from "@/lib/types";

export const travelIntro = {
  headline: "Travel",
  body: "I love road trips, treks, and exploring new places with friends. This page is my travel journal.",
};

export const places: Place[] = [
  {
    name: "Mumbai",
    lat: 19.076,
    lng: 72.8777,
    year: "Often",
    note: "Busy city energy",
  },
  {
    name: "Pune",
    lat: 18.5204,
    lng: 73.8567,
    year: "Often",
    note: "Quick trips and resets",
  },
  {
    name: "Lonavala",
    lat: 18.7481,
    lng: 73.4072,
    year: "Weekends",
    note: "Hills and monsoon mist",
  },
  {
    name: "Goa",
    lat: 15.2993,
    lng: 74.124,
    year: "Coast",
    note: "Beach days and slow evenings",
  },
  {
    name: "Manali",
    lat: 32.2432,
    lng: 77.1892,
    year: "Mountains",
    note: "Cold air and clear views",
  },
];

export const treks: Trek[] = [
  {
    name: "Western Ghats trails",
    region: "Maharashtra",
    year: "Ongoing",
    note: "Day treks for fitness and fresh air.",
  },
  {
    name: "Himachal trips",
    region: "Himachal Pradesh",
    year: "Done / planned",
    note: "Mountains that reset my mind.",
  },
];

export const planned = [
  "One serious trek this year",
  "A spontaneous road trip with friends",
  "A coast trip and a mountain trip in the same year",
];
