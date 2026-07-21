import type { Photo } from "@/lib/types";

export const photoIntro = {
  headline: "The darkroom",
  body: "Not snapshots. Frames meant to stop someone. Light, weather, silence — preserved.",
};

/** Atmospheric placeholders — replace with your own wallpapers. */
export const photos: Photo[] = [
  {
    src: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1600&q=80",
    alt: "Mountain ridge under cold light",
    caption: "Altitude clears the noise",
    location: "High country",
  },
  {
    src: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=1600&q=80",
    alt: "Sun through forest canopy",
    caption: "Green as reset",
    location: "Forest edge",
  },
  {
    src: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=1600&q=80",
    alt: "Fog over ridgeline",
    caption: "Weather as character",
    location: "Ridgeline",
  },
  {
    src: "https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?w=1600&q=80",
    alt: "Path through misty woods",
    caption: "The road that asks for legs",
    location: "Trail",
  },
  {
    src: "https://images.unsplash.com/photo-1439066615861-d1af74d74000?w=1600&q=80",
    alt: "Lake under storm light",
    caption: "Still water, moving sky",
    location: "Lake",
  },
  {
    src: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1600&q=80",
    alt: "Mountain lake reflection",
    caption: "Reflection as discipline",
    location: "Alpine",
  },
];
