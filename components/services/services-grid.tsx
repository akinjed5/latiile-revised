export function ServicesGrid() {
  const services = [
    {
      number: "1.",
      title: "Interior design Consultancy",
      items: [
        "Space planning",
        "Furniture Selection",
        "Colour selection",
        "Finishes/Material Selection",
        "Concept Boards",
        "Detailed Technical drawings for interiors",
        "Scheme presentation with 3d imagery",
        "Control book and furniture listing"
      ],
      image: "https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg?auto=compress&cs=tinysrgb&w=800"
    },
    {
      number: "2.",
      title: "Furniture manufacturing and fit out",
      items: [
        "Residential furniture fit-out",
        "Commercial furniture fit-out",
        "Hospitality furniture fit-out",
        "Corporate furniture fit-out"
      ],
      image: "https://images.pexels.com/photos/1648776/pexels-photo-1648776.jpeg?auto=compress&cs=tinysrgb&w=800"
    },
    {
      number: "3.",
      title: "Project management of interior projects",
      items: [
        "Management of design professional activities",
        "Management of contractor activities on site",
        "Project purchasing activities including time and material contracts, furniture purchasing and coordination of installation",
        "Corporate furniture fit-out",
        "In-house work order accounting and payment"
      ],
      image: "https://images.pexels.com/photos/6585760/pexels-photo-6585760.jpeg?auto=compress&cs=tinysrgb&w=800"
    }
  ];

  return (
    <section className="py-8 md:py-16 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-16 md:space-y-24">
          {services.map((service, index) => (
            <div
              key={index}
              className={`grid lg:grid-cols-2 gap-8 lg:gap-12 items-center ${
                index % 2 === 1 ? 'lg:grid-flow-dense' : ''
              }`}
            >
              <div className={index % 2 === 1 ? 'lg:col-start-2' : ''}>
                <h2 className="text-5xl md:text-6xl font-bold text-gray-800 mb-4">
                  {service.number}
                </h2>
                <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-6 md:mb-8 leading-tight">
                  {service.title}
                </h3>
                <ul className="space-y-3">
                  {service.items.map((item, itemIndex) => (
                    <li key={itemIndex} className="flex items-start">
                      <span className="text-emerald-500 mr-3 mt-1">•</span>
                      <span className="text-gray-400 text-sm md:text-base">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className={`relative rounded-lg overflow-hidden shadow-2xl ${
                index % 2 === 1 ? 'lg:col-start-1 lg:row-start-1' : ''
              }`}>
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-[300px] md:h-[400px] lg:h-[500px] object-cover"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
