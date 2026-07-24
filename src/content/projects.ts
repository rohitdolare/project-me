import type { Project } from "@/lib/types";

export const codingIntro = {
  headline: "Projects",
  body: "Selected work across React Native and web. Add a new entry to this list to publish it on the site.",
};

/**
 * Data-driven project list.
 * To add a project later, append an object with the Project shape — the UI maps this array automatically.
 */
export const projects: Project[] = [
  {
    id: "sailaundry-plus-app",
    title: "SaiLaundry Plus",
    summary:
      "React Native mobile app for laundry service workflows — orders, status, and customer-facing flows.",
    stack: ["React Native", "TypeScript", "Android", "iOS"],
    status: "shipped",
    href: "https://github.com/rohitdolare/sailaundry-plus-app",
    featured: true,
    year: "2024",
    highlights: [
      "Cross-platform mobile foundation with community CLI.",
      "Structured src layout for screens, assets, and tests.",
    ],
  },
  {
    id: "stockmate-app",
    title: "StockMate",
    summary:
      "React Native inventory companion backed by Firestore for real-time stock tracking.",
    stack: ["React Native", "TypeScript", "Firestore"],
    status: "shipped",
    href: "https://github.com/rohitdolare/stockmate-app",
    featured: true,
    year: "2024",
    highlights: [
      "Firebase/Firestore rules and indexes for data safety.",
      "Mobile-first inventory flows for day-to-day use.",
    ],
  },
  {
    id: "sentiment-analysis",
    title: "Sentiment Analysis",
    summary:
      "Web app for analyzing text sentiment with form input, SQL-backed storage, and result pages.",
    stack: ["HTML", "SQL", "JavaScript"],
    status: "shipped",
    href: "https://github.com/rohitdolare/sentiment_analysis",
    featured: false,
    year: "2022",
    highlights: [
      "End-to-end flow from input form to analyzed output.",
      "Relational schema defined in SQL for persistence.",
    ],
  },
];
