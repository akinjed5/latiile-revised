import { Button } from "@/components/ui/button";

export function PortfolioCTA() {
  return (
    <section className="py-16 md:py-24 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-center mb-8">
          <Button variant="ghost" className="text-emerald-500 hover:text-emerald-400 hover:bg-transparent">
            Contact us
          </Button>
        </div>

        <div className="text-center mb-8 md:mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Get in touch with us
            <br />
            today to discuss your
            <br />
            interior design needs!
          </h2>
          <p className="text-gray-400 text-base md:text-lg mb-8 max-w-xl mx-auto">
            Our team of experienced designers is ready
            to help you create your dream space.
          </p>
          <Button className="bg-emerald-500 hover:bg-emerald-600 text-black font-medium px-8 py-6 text-base">
            Contact Us
          </Button>
        </div>

        <div className="relative rounded-lg overflow-hidden shadow-2xl mt-12">
          <img
            src="https://images.pexels.com/photos/1974596/pexels-photo-1974596.jpeg?auto=compress&cs=tinysrgb&w=1200"
            alt="Bright modern interior space"
            className="w-full h-[300px] md:h-[500px] object-cover"
          />
        </div>
      </div>
    </section>
  );
}
