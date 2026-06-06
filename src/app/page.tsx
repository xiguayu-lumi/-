import { ContactCTA } from "@/components/portfolio/contact-cta";
import { FeaturedWebApp } from "@/components/portfolio/featured-web-app";
import { Footer } from "@/components/portfolio/footer";
import { Hero } from "@/components/portfolio/hero";
import { Navbar } from "@/components/portfolio/navbar";
import { PhotographyGallery } from "@/components/portfolio/photography-gallery";
import { ProfileSnapshot } from "@/components/portfolio/profile-snapshot";
import { ScrollReveal } from "@/components/portfolio/scroll-reveal";
import { SelectedWorks } from "@/components/portfolio/selected-works";
import { Skills } from "@/components/portfolio/skills";
import { Timeline } from "@/components/portfolio/timeline";
import { SpatialWorksSection } from "@/sections/spatial-works";

export default function HomePage() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-paper text-ink">
      <Navbar />
      <ScrollReveal />
      <Hero />
      <ProfileSnapshot />
      <FeaturedWebApp />
      <SelectedWorks />
      <SpatialWorksSection />
      <PhotographyGallery />
      <Skills />
      <Timeline />
      <ContactCTA />
      <Footer />
    </main>
  );
}
