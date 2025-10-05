import { Button } from "@/components/ui/button";
import Link from "next/link";
export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-16 md:pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
        <div className="text-center max-w-4xl mx-auto mb-12 md:mb-16">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 md:mb-8 leading-tight">
            Furniture Manufacturing
            <br />
            & <span className="text-emerald-500">Interior Design</span> Services
          </h1>
          <p className="text-gray-400 text-base md:text-lg mb-8 md:mb-10 max-w-2xl mx-auto">
            Creating beautiful and functional interiors, find and
            tailored to your individual needs and lifestyle.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact"><Button className="bg-emerald-500 hover:bg-emerald-600 text-black font-medium px-8 py-6 text-base">
              Contact Us
            </Button></Link>
            <Link href="/portfolio"><Button variant="outline" className="border-gray-700 text-white hover:bg-gray-900 px-8 py-6 text-base">
              View Portfolio
            </Button></Link>
          </div>
        </div>

        <div className="relative rounded-lg overflow-hidden shadow-2xl">
          <img
            src="/images/portfolio/landing.jpg"
            alt="Modern restaurant interior with stylish furniture"
            className="w-full h-[300px] md:h-[500px] lg:h-[600px] object-cover"
          />
        </div>

        <div className="flex justify-center mt-8">
          <Link href="/about"><Button variant="ghost" className="text-emerald-500 hover:text-emerald-400 hover:bg-transparent">
            About us
          </Button></Link>
        </div>
      </div>
    </section>
  );
}
