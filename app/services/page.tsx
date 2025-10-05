import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { ServicesHero } from "@/components/services/services-hero";
import { ServicesGrid } from "@/components/services/services-grid";
import { ServicesCTA } from "@/components/services/services-cta";

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <Navigation />
      <ServicesHero />
      <ServicesGrid />
      <ServicesCTA />
      <Footer />
    </main>
  );
}
