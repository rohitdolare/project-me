export type PillarId =
  | "physical"
  | "mental"
  | "professional"
  | "emotional"
  | "creative"
  | "social";

export type SignalEntry = {
  date: string;
  title: string;
  note: string;
};

export type StatusField = {
  label: string;
  value: string;
  detail?: string;
};

export type Project = {
  title: string;
  status: "active" | "paused" | "shipped";
  summary: string;
  stack: string[];
  href?: string;
};

export type Place = {
  name: string;
  lat: number;
  lng: number;
  year?: string;
  note?: string;
};

export type Trek = {
  name: string;
  region: string;
  year: string;
  note: string;
};

export type Photo = {
  src: string;
  alt: string;
  caption: string;
  location?: string;
};

export type Discipline = {
  id: string;
  name: string;
  focus: string;
  ritual: string;
};
