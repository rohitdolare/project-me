import type { Award } from "@/lib/types";

export const awardsIntro = {
  headline: "Awards & Certifications",
  body: "Recognition for delivery impact and credentials that sharpened the engineering craft.",
};

export const awards: Award[] = [
  {
    id: "spoton",
    title: "SpotOn Award",
    org: "SunOrbit",
    date: "Sep 2025",
    description:
      "Recognized for excellent contribution to Gate Management functionality — collaborative spirit, unrelenting dedication, and expert thinking.",
    kind: "award",
    image: "/awards/spoton-award.png",
  },
  {
    id: "promising-performer",
    title: "Promising Performer Award",
    org: "EQUIP9™",
    date: "2024",
    description:
      "Awarded for contributing consistently to the development process and helping EQUIP9 move faster.",
    kind: "award",
    image: "/awards/promising-performer.png",
  },
  {
    id: "aicte-java",
    title: "Application Development (Java EE) Virtual Internship",
    org: "AICTE · EduSkills · Red Hat Academy",
    date: "Mar–May 2022",
    description:
      "10-week virtual internship in Java EE application development, completed through AICTE–NEAT / EduSkills with Red Hat Academy support.",
    kind: "certification",
    image: "/awards/aicte-java-ee.png",
  },
  {
    id: "aws-analytics",
    title: "Getting Started with Data Analytics on AWS",
    org: "Coursera · AWS",
    date: "2022",
    description:
      "Completion certificate for foundational data analytics on AWS via Coursera.",
    kind: "certification",
    image: "/awards/aws-data-analytics.png",
  },
];
