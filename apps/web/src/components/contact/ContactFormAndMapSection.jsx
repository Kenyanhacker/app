import { ContactForm } from "./ContactForm";
import { LocationSection } from "./LocationSection";

export function ContactFormAndMapSection({ isVisible }) {
  return (
    <section className="py-20 bg-gradient-to-b from-gray-900 to-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16">
          <div
            className={`transform transition-all duration-1000 ${isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}
            id="form"
          >
            <ContactForm />
          </div>
          <div
            className={`transform transition-all duration-1000 delay-300 ${isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}
          >
            <LocationSection />
          </div>
        </div>
      </div>
    </section>
  );
}
