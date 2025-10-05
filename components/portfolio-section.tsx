import { Button } from "@/components/ui/button";

export function PortfolioSection() {
  const projects = [
    {
      title: "Corporate Design",
      subtitle: "Creative Boardroom",
      image: "https://images.pexels.com/photos/2451470/pexels-photo-2451470.jpeg?auto=compress&cs=tinysrgb&w=800"
    },
    {
      title: "Residential Design",
      subtitle: "Contemporary Kitchen",
      image: "https://images.pexels.com/photos/2089698/pexels-photo-2089698.jpeg?auto=compress&cs=tinysrgb&w=800"
    },
    {
      title: "Hospitality Design",
      subtitle: "Luxury Meeting Room",
      image: "https://images.pexels.com/photos/1797393/pexels-photo-1797393.jpeg?auto=compress&cs=tinysrgb&w=800"
    },
    {
      title: "Hospitality Design",
      subtitle: "5 stars Hotels",
      image: "https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg?auto=compress&cs=tinysrgb&w=800"
    }
  ];

  return (
    <section className="py-16 md:py-24 bg-gradient-to-b from-black to-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            We're excited to share
            <br />
            our latest creations
            <br />
            with you. Have a look!
          </h2>
          <p className="text-gray-400 text-base md:text-lg max-w-2xl mx-auto">
            We carefully craft each project to match the requirements of each space based on
            several factors and try to keep up challenges, we take on
            any project irrespective of size and complexity.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-6 md:gap-8 mb-12">
          {projects.map((project, index) => (
            <div key={index} className="group relative overflow-hidden rounded-lg bg-gray-900">
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                <h3 className="text-xl md:text-2xl font-bold mb-1">{project.title}</h3>
                <p className="text-gray-400 mb-4">{project.subtitle}</p>
                <Button
                  variant="outline"
                  size="sm"
                  className="border-white text-white hover:bg-white hover:text-black opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                >
                  View
                </Button>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center">
          <Button className="bg-white hover:bg-gray-200 text-black font-medium px-8">
            View Portfolio
          </Button>
        </div>
      </div>
    </section>
  );
}
