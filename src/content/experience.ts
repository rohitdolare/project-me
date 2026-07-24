import type { Experience } from "@/lib/types";

export const experienceIntro = {
  headline: "Experience",
  body: "Roles where I shipped product features, collaborated with teams, and grew as a full-stack engineer.",
};

export const experience: Experience[] = [
  {
    id: "sunorbit",
    title: "Software Developer",
    company: "SunOrbit",
    type: "Full-time",
    start: "Aug 2025",
    end: "Present",
    location: "Pune, Maharashtra · On-site",
    skills: ["React", "TypeScript", "Node.js"],
    highlights: [
      "Contributing to production features across the product stack.",
      "Recognized with the SpotOn Award for Gate Management functionality.",
    ],
    featuredMoment:
      "SpotOn Award for excellent contribution to Gate Management — collaborative spirit, dedication, and expert thinking.",
  },
  {
    id: "equip9",
    title: "Associate Consultant I",
    company: "EQUIP9™ — Future Digital Marketplace",
    type: "Full-time",
    start: "Nov 2023",
    end: "Jun 2025",
    location: "Pune, Maharashtra · On-site",
    skills: ["React.js", "React Native", "TypeScript"],
    highlights: [
      "Built and shipped product features for a 3-way marketplace in the heavy equipment industry.",
      "Awarded Promising Performer for consistent contribution to development velocity.",
      "Selected through campus engagement at DYP College as part of EQUIP9’s tech hiring drive.",
    ],
    featuredMoment:
      "Promising Performer Award — efforts that helped EQUIP9 move faster, signed by Founder Gaurav Bhushan.",
  },
  {
    id: "aerobotix",
    title: "Jr. Associate Engineer",
    company: "Aerobotix Techsolutions",
    type: "Internship",
    start: "Jan 2023",
    end: "May 2023",
    location: "India · Hybrid",
    skills: ["HTML", "CSS", "JavaScript", "Responsive Design"],
    highlights: [
      "Collaborated with Dattatray Bhopale to design and launch a responsive project website.",
      "Successfully hosted the first project webpage on www.aerobotix.in.",
      "Mentored by Ajinkya Dixit and Shailesh Dinde on web development fundamentals.",
    ],
    featuredMoment:
      "First live project site shipped to production domain aerobotix.in — desktop and mobile ready.",
  },
];
