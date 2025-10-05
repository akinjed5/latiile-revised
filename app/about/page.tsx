import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { AboutHero } from "@/components/about/about-hero";
import { AboutStory } from "@/components/about/about-story";
import { AboutMission } from "@/components/about/about-mission";
import { AboutProcess } from "@/components/about/about-process";
import { AboutTeam } from "@/components/about/about-team";
import { AboutTestimonials } from "@/components/about/about-testimonials";
import { AboutCTA } from "@/components/about/about-cta";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <Navigation />
      <AboutHero />
      <AboutStory />
      <AboutMission />
      <AboutProcess />
      <AboutTeam />
      <AboutTestimonials />
      <AboutCTA />
      <Footer />
    </main>
  );
}
