export function AboutProcess() {
  const steps = [
    {
      number: "01",
      title: "Consultation",
      description: "We begin by understanding your vision, needs, and budget through an in-depth consultation."
    },
    {
      number: "02",
      title: "Design & Planning",
      description: "Our team creates detailed designs and plans, incorporating your feedback at every stage."
    },
    {
      number: "03",
      title: "Manufacturing",
      description: "We craft custom furniture pieces in our state-of-the-art manufacturing facility."
    },
    {
      number: "04",
      title: "Installation",
      description: "Our expert team handles installation with precision, ensuring everything is perfect."
    },
    {
      number: "05",
      title: "Final Touches",
      description: "We add the finishing details and conduct a thorough walkthrough with you."
    },
    {
      number: "06",
      title: "Aftercare",
      description: "We provide ongoing support and maintenance services to keep your space looking its best."
    }
  ];

  return (
    <section className="py-16 md:py-24 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Our Process
          </h2>
          <p className="text-gray-400 text-base md:text-lg max-w-3xl mx-auto">
            We follow a proven six-step process to ensure your project is completed on time,
            within budget, and beyond expectations.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative group">
              <div className="absolute top-0 left-0 text-6xl md:text-7xl font-bold text-emerald-500/10 group-hover:text-emerald-500/20 transition-colors">
                {step.number}
              </div>
              <div className="relative pt-12 md:pt-16">
                <h3 className="text-xl md:text-2xl font-bold mb-4">{step.title}</h3>
                <p className="text-gray-400 text-sm md:text-base">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
