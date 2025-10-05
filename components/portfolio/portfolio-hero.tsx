export function PortfolioHero() {
  return (
    <section className="relative min-h-[50vh] md:min-h-[60vh] flex items-center justify-center pt-16 md:pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
        <div className="max-w-5xl">
          <div className="inline-block px-4 py-1 bg-gray-900 text-emerald-500 rounded-full text-sm mb-6">
            Portfolio
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 md:mb-8 leading-tight">
            We're excited to share our latest creations with you. Have a look!
          </h1>
          <p className="text-gray-400 text-base md:text-lg max-w-3xl">
            We carefully craft each project to match our clients' unique needs and dreams. Whether it's a small job or a big challenge, we take on every project with passion and skill.
          </p>
        </div>
      </div>
    </section>
  );
}
