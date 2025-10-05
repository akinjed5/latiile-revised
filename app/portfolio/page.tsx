import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { PortfolioHero } from "@/components/portfolio/portfolio-hero";
import { PortfolioGrid } from "@/components/portfolio/portfolio-grid";
import { PortfolioCTA } from "@/components/portfolio/portfolio-cta";

export default function PortfolioPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <Navigation />
      <PortfolioHero />
      <PortfolioGrid />
      <PortfolioCTA />
      <Footer />
    </main>
  );
}
