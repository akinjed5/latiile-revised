export function AboutMission() {
  const values = [
    {
      title: "Excellence",
      description: "We strive for perfection in every detail, ensuring the highest quality in our designs and craftsmanship."
    },
    {
      title: "Innovation",
      description: "We embrace new ideas and technologies to create cutting-edge, sustainable interior solutions."
    },
    {
      title: "Integrity",
      description: "We build trust through transparency, honesty, and ethical business practices in every interaction."
    },
    {
      title: "Collaboration",
      description: "We work closely with our clients, listening to their needs and bringing their visions to life."
    }
  ];

  return (
    <section className="py-16 md:py-24 bg-gradient-to-b from-black to-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Our Mission & Values
          </h2>
          <p className="text-gray-400 text-base md:text-lg max-w-3xl mx-auto">
            We're driven by a mission to create exceptional spaces that enhance lives and inspire
            communities, guided by core values that define who we are.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {values.map((value, index) => (
            <div
              key={index}
              className="bg-gray-900/50 border border-gray-800 rounded-lg p-6 md:p-8 hover:border-emerald-500/50 transition-colors"
            >
              <h3 className="text-xl md:text-2xl font-bold mb-4 text-emerald-500">
                {value.title}
              </h3>
              <p className="text-gray-400 text-sm md:text-base">{value.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
