import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { AboutSection } from "@/sections/about";
import { ContactSection } from "@/sections/contact";
import { HeroSection } from "@/sections/hero";
import { ResumeSection } from "@/sections/resume";
import { SkillsSection } from "@/sections/skills";
import { WorksSection } from "@/sections/works";

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <SiteHeader />
      <HeroSection />
      <AboutSection />
      <WorksSection />
      <SkillsSection />
      <ResumeSection />
      <ContactSection />
      <SiteFooter />
    </main>
  );
}
