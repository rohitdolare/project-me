import type { Photo } from "@/lib/types";

export const photoIntro = {
  headline: "Photography",
  body: "Landscape, street, and macro from @_r_vision — selected frames from the full Instagram gallery.",
};

/** Real frames from Instagram @_r_vision, stored locally in /public/photos. */
export const photos: Photo[] = [
  {
    src: "/photos/01-DQhh0JmiKPZ.jpg",
    alt: "Foggy railway track curving into a forest — The Last Station",
    caption: "The Last Station",
    location: "Fog & rails",
  },
  {
    src: "/photos/02-DKyoOixIwQd.jpg",
    alt: "Multi-tier waterfall through dense green forest",
    caption: "Therapy",
    location: "Waterfall",
  },
  {
    src: "/photos/03-DJedzQJpo1h.jpg",
    alt: "Tree silhouettes against a soft sunset sky with a bird in flight",
    caption: "Sunset whispers",
    location: "Golden hour",
  },
  {
    src: "/photos/04-DFvicjgowQA.jpg",
    alt: "Temple island with palm trees reflected in still water",
    caption: "Temple on the water",
    location: "Ramdara Temple, Pune",
  },
  {
    src: "/photos/05-DFvhOgkIcFZ.jpg",
    alt: "Minimal beach with a lone thatched shack and red flag",
    caption: "Shoreline quiet",
    location: "Coast",
  },
  {
    src: "/photos/06-C8kFScOPbm9.jpg",
    alt: "Small building nestled in dense forest at Rajmachi Point",
    caption: "In the woods",
    location: "Rajmachi Point, Lonavala",
  },
];
