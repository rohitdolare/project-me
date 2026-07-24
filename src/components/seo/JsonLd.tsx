import { profile } from "@/content/profile";
import { siteConfig } from "@/content/site";
import { projects } from "@/content/projects";
import { experience } from "@/content/experience";

/** Person + WebSite JSON-LD for Google rich results. */
export function JsonLd() {
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    url: siteConfig.url,
    image: `${siteConfig.url}${profile.photo}`,
    jobTitle: profile.role,
    description: siteConfig.description,
    email: profile.email,
    telephone: profile.phoneE164,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Pune",
      addressRegion: "Maharashtra",
      addressCountry: "IN",
    },
    sameAs: [profile.linkedin, profile.github, profile.instagramUrl, profile.chessUrl],
    knowsAbout: profile.skills,
    worksFor: experience.slice(0, 1).map((job) => ({
      "@type": "Organization",
      name: job.company.split("—")[0].trim(),
    })),
    alumniOf: experience.slice(1).map((job) => ({
      "@type": "Organization",
      name: job.company.split("—")[0].trim(),
    })),
  };

  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
    inLanguage: "en",
    author: { "@type": "Person", name: profile.name },
  };

  const creativeWorks = projects.map((project) => ({
    "@context": "https://schema.org",
    "@type": "SoftwareSourceCode",
    name: project.title,
    description: project.summary,
    codeRepository: project.href,
    programmingLanguage: project.stack,
    author: { "@type": "Person", name: profile.name },
  }));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(website) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(creativeWorks) }}
      />
    </>
  );
}
