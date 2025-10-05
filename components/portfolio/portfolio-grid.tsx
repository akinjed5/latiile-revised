import { Button } from "@/components/ui/button";

export function PortfolioGrid() {
  const projects = [
    {
      category: "Corporate Design",
      title: "Chivita Boardroom",
      image: "https://images.pexels.com/photos/2451470/pexels-photo-2451470.jpeg?auto=compress&cs=tinysrgb&w=800"
    },
    {
      category: "Residential Design",
      title: "Contemporary Kitchen",
      image: "https://images.pexels.com/photos/2089698/pexels-photo-2089698.jpeg?auto=compress&cs=tinysrgb&w=800"
    },
    {
      category: "Hospitality Design",
      title: "Lagos Country Club",
      image: "https://images.pexels.com/photos/1797393/pexels-photo-1797393.jpeg?auto=compress&cs=tinysrgb&w=800"
    },
    {
      category: "Hospitality Design",
      title: "A Lodge in Lagos",
      image: "https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg?auto=compress&cs=tinysrgb&w=800"
    },
    {
      category: "Corporate Design",
      title: "ADM Consult",
      image: "https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=800"
    },
    {
      category: "Corporate Design",
      title: "Iroyin ITT",
      image: "https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=800"
    }
  ];

  return (
    <section className="py-8 md:py-16 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 gap-8 md:gap-12 lg:gap-16">
          {projects.map((project, index) => (
            <div key={index} className="group">
              <div className="relative overflow-hidden rounded-lg mb-6 bg-gray-900">
                <div className="aspect-square overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
              </div>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-xl md:text-2xl font-bold mb-1">{project.category}</h3>
                  <p className="text-gray-400 text-sm md:text-base">{project.title}</p>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  className="border-gray-700 text-white hover:bg-white hover:text-black transition-colors shrink-0"
                >
                  View
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
