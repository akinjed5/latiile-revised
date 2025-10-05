import { Button } from "@/components/ui/button";
import Link from "next/link";

export function ServicesSection() {
  return (
    <section className="py-16 md:py-24 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center mb-16 md:mb-24">
          <div>
            <div className="inline-block px-4 py-1 bg-gray-900 text-emerald-500 rounded-full text-sm mb-6">
              About us
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 leading-tight">
              We offer Interior Design
              services, Furniture
              manufacturing, Project
              management and
              Consulting regarding
              interior works.
            </h2>
          </div>
          <div className="space-y-6">
            <p className="text-gray-400 text-base md:text-lg">
              We are a fast-rising interior design company that has successfully
              transformed many ordinary residences, restaurants, commercial
              complexes or large stores into extraordinary spaces. We offer
              complete or on-demand quality project work.
            </p>
            <p className="text-gray-400 text-base md:text-lg">
              We work closely with our clients from the initial consultation to the
              final installation, tailoring space, delivering final products that exceed
              expectations and reflect your unique vision.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button className="bg-white hover:bg-gray-200 text-black font-medium">
                Read more
              </Button>
              <Button variant="outline" className="border-gray-700 text-white hover:bg-gray-900">
                View Portfolio
              </Button>
            </div>
          </div>
        </div>

        <div className="relative rounded-lg overflow-hidden shadow-2xl mb-16">
          <img
            src="https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=1200"
            alt="Modern office interior with glass partitions"
            className="w-full h-[300px] md:h-[500px] object-cover"
          />
        </div>

        <div className="flex justify-center">
          <Button variant="ghost" className="text-emerald-500 hover:text-emerald-400 hover:bg-transparent">
            Explore more
          </Button>
        </div>
      </div>
    </section>
  );
}
