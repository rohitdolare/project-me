import type { Metadata } from "next";
import { profile } from "@/content/profile";

export const siteConfig = {
  name: "Rohit Dolare",
  shortName: "Rohit",
  title: "Rohit Dolare — Full-Stack Product Engineer",
  description:
    "Full-Stack Product Engineer in Pune specializing in React, React Native, and Node.js. Explore experience, projects, awards, and selected work.",
  url: "https://rohitdolare.dev",
  locale: "en_IN",
  keywords: [
    "Rohit Dolare",
    "Full-Stack Product Engineer",
    "React Developer",
    "React Native Developer",
    "Node.js",
    "TypeScript",
    "Pune",
    "Software Engineer",
    "Portfolio",
  ],
};

export const metadataBase: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.title,
    template: `%s · ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  authors: [{ name: profile.name, url: siteConfig.url }],
  creator: profile.name,
  publisher: profile.name,
  keywords: siteConfig.keywords,
  category: "technology",
  referrer: "origin-when-cross-origin",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: siteConfig.title,
    description: siteConfig.description,
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
    creator: "@_r_vision",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: [{ url: "/icon", type: "image/png" }],
    apple: [{ url: "/apple-icon", type: "image/png" }],
  },
  manifest: "/manifest.webmanifest",
  other: {
    "theme-color": "#05070b",
  },
};

export const navLinks = [
  { href: "/#about", label: "About" },
  { href: "/#experience", label: "Experience" },
  { href: "/#projects", label: "Projects" },
  { href: "/#awards", label: "Awards" },
  { href: "/#hobbies", label: "Hobbies" },
  { href: "/#contact", label: "Contact" },
] as const;
