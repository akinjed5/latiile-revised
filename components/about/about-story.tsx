import { Button } from "@/components/ui/button";

export function AboutStory() {
  return (
    <section className="py-16 md:py-24 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          <div className="relative rounded-lg overflow-hidden shadow-2xl">
            <img
              src="https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=1200"
              alt="Design studio workspace"
              className="w-full h-[400px] md:h-[600px] object-cover"
            />
          </div>

          <div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 leading-tight">
              Our Story
            </h2>
            <div className="space-y-6 text-gray-400 text-base md:text-lg">
              <p>
                Founded in 2010, Latiile began with a simple vision: to create spaces that
                inspire and transform lives. What started as a small design studio has grown into a
                comprehensive interior design and furniture manufacturing company.
              </p>
              <p>
                Over the years, we've had the privilege of working on hundreds of projects, from
                intimate residential spaces to large-scale commercial developments. Each project has
                taught us something new and strengthened our commitment to excellence.
              </p>
              <p>
                Our journey has been marked by continuous learning, innovation, and an unwavering
                dedication to our clients' visions. Today, we stand as a trusted name in the
                industry, known for our creativity, quality craftsmanship, and personalized approach.
              </p>
              <Button className="bg-emerald-500 hover:bg-emerald-600 text-black font-medium mt-4">
                Learn More
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
