import type { Metadata } from "next";

export const siteConfig = {
  name: "Rohit Dolare",
  title: "Rohit Dolare — Personal Website",
  description:
    "Rohit Dolare’s personal website — coding, photography, travel, chess, fitness, and growth.",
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
  { href: "/", label: "Home" },
  { href: "/story", label: "About" },
  { href: "/becoming", label: "Growth" },
  { href: "/dashboard", label: "Now" },
  { href: "/coding", label: "Projects" },
  { href: "/photography", label: "Photos" },
  { href: "/travel", label: "Travel" },
  { href: "/habits", label: "Habits" },
  { href: "/contact", label: "Contact" },
] as const;

export const exploreLinks = [
  {
    href: "/dashboard",
    label: "What I’m doing now",
    detail: "Current focus, chess rating, and updates",
  },
  {
    href: "/story",
    label: "About me",
    detail: "Who I am and what I care about",
  },
  {
    href: "/photography",
    label: "Photography",
    detail: "My photos and Instagram @_r_vision",
  },
  {
    href: "/coding",
    label: "Projects",
    detail: "Things I’m building and learning",
  },
  {
    href: "/travel",
    label: "Travel",
    detail: "Places I’ve been and trips I want",
  },
  {
    href: "/habits",
    label: "Habits & goals",
    detail: "Gym, reading, coding, photography",
  },
] as const;
