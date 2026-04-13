import { HeroSection } from "@/components/Home";
import { AboutSection } from "@/components/about";
import { ContactSection } from "@/components/contact";
import { ExperienceSection } from "@/components/exp";
import { ProjectsSection } from "@/components/Projects";
import { SkillsSection } from "@/components/Skills";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <ExperienceSection />
      <ContactSection />
    </>
  );
}
