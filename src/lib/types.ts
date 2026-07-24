export type Project = {
  id: string;
  title: string;
  summary: string;
  stack: string[];
  status: "active" | "paused" | "shipped";
  href: string;
  demoUrl?: string;
  featured?: boolean;
  year?: string;
  highlights?: string[];
  image?: string;
};

export type Experience = {
  id: string;
  title: string;
  company: string;
  type: string;
  start: string;
  end: string;
  location: string;
  skills: string[];
  highlights: string[];
  featuredMoment?: string;
};

export type Award = {
  id: string;
  title: string;
  org: string;
  date: string;
  description: string;
  kind: "award" | "certification";
  image?: string;
};

export type Photo = {
  src: string;
  alt: string;
  caption: string;
  location?: string;
};
