import { Mail, Phone } from "lucide-react";

export function CtaSection({ isVisible }) {
  return (
    <section className="py-20 bg-gradient-to-r from-blue-900 to-purple-900">
      <div className="max-w-4xl mx-auto px-6">
        <div
          className={`transform transition-all duration-1000 ${isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}
          id="cta"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
            Let's Build Something Amazing
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Ready to take your business to the next level? Get in touch today
            and let's discuss your project.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:+15551234567"
              className="bg-white text-blue-900 px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl flex items-center justify-center"
            >
              <Phone className="w-5 h-5 mr-2" />
              Call Now
            </a>
            <a
              href="mailto:info@ceejay.com"
              className="border-2 border-white/30 px-8 py-4 rounded-full text-lg font-semibold text-white hover:border-white hover:bg-white/10 transition-all duration-300 transform hover:scale-105 flex items-center justify-center"
            >
              <Mail className="w-5 h-5 mr-2" />
              Email Us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
