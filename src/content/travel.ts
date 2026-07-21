import type { Place, Trek } from "@/lib/types";

export const travelIntro = {
  headline: "The atlas",
  body: "Road trips. Treks. Friends in the vehicle. Nature as proof that screens aren’t the whole world. Documented so the years don’t blur.",
};

export const places: Place[] = [
  {
    name: "Mumbai",
    lat: 19.076,
    lng: 72.8777,
    year: "Home base",
    note: "Chaos as teacher",
  },
  {
    name: "Pune",
    lat: 18.5204,
    lng: 73.8567,
    year: "Recurring",
    note: "Roads and resets",
  },
  {
    name: "Lonavala",
    lat: 18.7481,
    lng: 73.4072,
    year: "Weekends",
    note: "Mist and escape velocity",
  },
  {
    name: "Goa",
    lat: 15.2993,
    lng: 74.124,
    year: "Coast",
    note: "Salt air. Slow burn.",
  },
  {
    name: "Manali",
    lat: 32.2432,
    lng: 77.1892,
    year: "Mountains",
    note: "Altitude clears noise",
  },
];

export const treks: Trek[] = [
  {
    name: "Hill trails — Western Ghats",
    region: "Maharashtra",
    year: "Ongoing",
    note: "Legs, lungs, quiet views.",
  },
  {
    name: "Mountain corridors",
    region: "Himachal",
    year: "Queued / lived",
    note: "Cold air. Longer thoughts.",
  },
];

export const planned = [
  "One serious trek this year",
  "A road trip with no itinerary theater",
  "A coast + mountain contrast in the same season",
];
