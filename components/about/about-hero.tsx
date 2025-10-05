export function AboutHero() {
  return (
    <section className="relative min-h-[60vh] md:min-h-[70vh] flex items-center justify-center pt-16 md:pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-block px-4 py-1 bg-gray-900 text-emerald-500 rounded-full text-sm mb-6">
            About us
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 md:mb-8 leading-tight">
            Transforming Spaces,
            <br />
            <span className="text-emerald-500">Elevating Lives</span>
          </h1>
          <p className="text-gray-400 text-base md:text-lg max-w-3xl mx-auto">
            We are passionate interior designers and furniture manufacturers dedicated to creating
            beautiful, functional spaces that reflect your unique style and enhance your daily life.
          </p>
        </div>
      </div>
    </section>
  );
}
