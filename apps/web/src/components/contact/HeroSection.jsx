export function HeroSection({ isVisible }) {
  return (
    <section className="pt-32 pb-20 bg-gradient-to-br from-blue-900/20 to-purple-900/20">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <div
          className={`transform transition-all duration-1000 ${isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}
          id="hero"
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">
            Get In Touch
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Ready to transform your business? Let's discuss your project and
            create something amazing together.
          </p>
        </div>
      </div>
    </section>
  );
}
