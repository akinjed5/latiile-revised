import { Star } from "lucide-react";

export function AboutTestimonials() {
  const testimonials = [
    {
      text: "Latiile Designs transformed our office space beyond our expectations. Their attention to detail and understanding of our brand was exceptional.",
      author: "James Wilson",
      role: "CEO, TechCorp",
      rating: 5
    },
    {
      text: "From consultation to final installation, the team was professional, creative, and a pleasure to work with. Our restaurant looks absolutely stunning!",
      author: "Maria Garcia",
      role: "Owner, La Cuisine",
      rating: 5
    },
    {
      text: "The custom furniture pieces they created for our home are not only beautiful but incredibly functional. True craftsmanship at its finest.",
      author: "Robert Lee",
      role: "Homeowner",
      rating: 5
    }
  ];

  return (
    <section className="py-16 md:py-24 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            What Our Clients Say
          </h2>
          <p className="text-gray-400 text-base md:text-lg max-w-3xl mx-auto">
            Don't just take our word for it. Here's what our valued clients have to say about
            working with us.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-gray-900/50 border border-gray-800 rounded-lg p-6 md:p-8 hover:border-emerald-500/50 transition-colors"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-emerald-500 text-emerald-500" />
                ))}
              </div>
              <p className="text-gray-400 text-base mb-6 leading-relaxed">
                "{testimonial.text}"
              </p>
              <div className="border-t border-gray-800 pt-4">
                <p className="font-bold text-white">{testimonial.author}</p>
                <p className="text-sm text-gray-500">{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
