import type { Metadata } from "next";

export const siteConfig = {
  name: "Rohit Dolare",
  title: "Rohit Dolare — Living Digital Home",
  description:
    "A cinematic digital home — code, glass, road, lens, mind. Not a portfolio. A world of becoming.",
  url: "https://rohitdolare.dev",
};

export const metadataBase: Metadata = {
  title: {
    default: siteConfig.title,
    template: `%s · ${siteConfig.name}`,
  },
  description: siteConfig.description,
  openGraph: {
    title: siteConfig.title,
    description: siteConfig.description,
    type: "website",
  },
};

export const navLinks = [
  { href: "/", label: "Portal" },
  { href: "/story", label: "Story" },
  { href: "/becoming", label: "Becoming" },
  { href: "/dashboard", label: "Control" },
  { href: "/coding", label: "Lab" },
  { href: "/photography", label: "Darkroom" },
  { href: "/travel", label: "Atlas" },
  { href: "/habits", label: "Forge" },
  { href: "/contact", label: "Signal" },
] as const;
