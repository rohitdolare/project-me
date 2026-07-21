import type { Photo } from "@/lib/types";

export const photoIntro = {
  headline: "Photography",
  body: "I want to take photos so good that people would use them as wallpapers. Below are sample frames for now — my real work lives on Instagram @_r_vision.",
};

/** Temporary gallery — replace with your own photos in /public. */
export const photos: Photo[] = [
  {
    src: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1600&q=80",
    alt: "Mountain ridge under cold light",
    caption: "Mountains in cold light",
    location: "Mountains",
  },
  {
    src: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=1600&q=80",
    alt: "Sun through forest canopy",
    caption: "Light through trees",
    location: "Forest",
  },
  {
    src: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=1600&q=80",
    alt: "Fog over ridgeline",
    caption: "Fog on the ridge",
    location: "Hills",
  },
  {
    src: "https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?w=1600&q=80",
    alt: "Path through misty woods",
    caption: "A quiet trail",
    location: "Trail",
  },
  {
    src: "https://images.unsplash.com/photo-1439066615861-d1af74d74000?w=1600&q=80",
    alt: "Lake under storm light",
    caption: "Lake before the storm",
    location: "Lake",
  },
  {
    src: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1600&q=80",
    alt: "Mountain lake reflection",
    caption: "Reflection in still water",
    location: "Alpine lake",
  },
];
