export function ContactHeader() {
  return (
    <nav className="fixed top-0 w-full bg-black/90 backdrop-blur-md z-50 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">
            CEEJAY
          </div>
          <div className="hidden md:flex space-x-8">
            <a
              href="/"
              className="hover:text-blue-400 transition-colors duration-300"
            >
              Home
            </a>
            <a
              href="/pricing"
              className="hover:text-blue-400 transition-colors duration-300"
            >
              Pricing
            </a>
            <a href="/contact" className="text-blue-400">
              Contact
            </a>
          </div>
          <a
            href="/contact"
            className="bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-2 rounded-full hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105"
          >
            Get Started
          </a>
        </div>
      </div>
    </nav>
  );
}
