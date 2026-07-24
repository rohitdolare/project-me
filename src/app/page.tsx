import { getChessPulse } from "@/lib/chess";
import { ProfessionalHero } from "@/components/sections/ProfessionalHero";
import { AboutSection } from "@/components/sections/AboutSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { AwardsSection } from "@/components/sections/AwardsSection";
import { HobbiesSection } from "@/components/sections/HobbiesSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { SectionDivider } from "@/components/graphics/SectionDivider";
import { SkillMarquee } from "@/components/graphics/SkillMarquee";

export default async function HomePage() {
  const chess = await getChessPulse();

  return (
    <main className="relative overflow-x-hidden">
      <ProfessionalHero />
      <SkillMarquee />
      <AboutSection />
      <SectionDivider />
      <ExperienceSection />
      <SectionDivider />
      <ProjectsSection />
      <SectionDivider />
      <AwardsSection />
      <SectionDivider />
      <HobbiesSection chess={chess} />
      <SectionDivider />
      <ContactSection />
    </main>
  );
}
