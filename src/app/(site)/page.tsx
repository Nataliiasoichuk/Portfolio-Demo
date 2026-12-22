import Hero from "@/components/hero/Hero";
import { ScrollReveal } from "@/components/scroll-reveal/ScrollReveal";
import { ProjectsSection } from "@/components/projects/ProjectsSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { Footer } from "@/components/sections/Footer";
import { HowIThinkSection } from "@/components/sections/HowIThinkSection";
import { getPublishedWork, toCard } from "@/lib/work";

export default async function Home() {
  // The three first published cases, sorted by their Order field.
  const work = (await getPublishedWork()).slice(0, 3).map(toCard);
  return (
    <ScrollReveal>
      <main>
        <Hero />
        <ProjectsSection projects={work.length > 0 ? work : undefined} />
        <HowIThinkSection />
        <ExperienceSection />
        <AboutSection />
        <ContactSection />
      </main>
      <Footer />
    </ScrollReveal>
  );
}
