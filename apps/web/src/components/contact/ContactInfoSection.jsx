import { Mail, Phone, MapPin, Clock } from "lucide-react";

const contactInfo = [
  {
    icon: <Mail className="w-6 h-6" />,
    title: "Email Us",
    details: "muthokajeff916@gmail.com",
    subtitle: "We'll respond within 24 hours",
  },
  {
    icon: <Phone className="w-6 h-6" />,
    title: "Call Us",
    details: "+254 (758) 934-463",
    subtitle: "Mon-Fri 9AM-6PM EST",
  },
  {
    icon: <MapPin className="w-6 h-6" />,
    title: "Visit Us",
    details: "Mfangano Street, Rainbow Hotel",
    subtitle: "Schedule an appointment",
  },
  {
    icon: <Clock className="w-6 h-6" />,
    title: "Business Hours",
    details: "Mon-Fri: 9AM-6PM",
    subtitle: "Weekend support available",
  },
];

export function ContactInfoSection({ isVisible }) {
  return (
    <section className="py-20 bg-gray-900">
      <div className="max-w-7xl mx-auto px-6">
        <div
          className={`text-center mb-16 transform transition-all duration-1000 ${isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}
          id="info"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">
            Contact Information
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Multiple ways to reach us. Choose what works best for you.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {contactInfo.map((info, index) => (
            <div
              key={index}
              className={`group text-center p-8 rounded-2xl bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-sm border border-white/10 hover:border-blue-400/50 transition-all duration-500 transform hover:scale-105 hover:-translate-y-2 hover:shadow-2xl hover:shadow-blue-500/20 ${isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className="text-blue-400 mb-6 flex justify-center group-hover:text-purple-400 transition-colors duration-300 group-hover:scale-110 transform">
                {info.icon}
              </div>
              <h3 className="text-xl font-bold mb-2 group-hover:text-blue-400 transition-colors duration-300">
                {info.title}
              </h3>
              <p className="text-white mb-2 font-semibold">{info.details}</p>
              <p className="text-gray-400 text-sm group-hover:text-gray-200 transition-colors duration-300">
                {info.subtitle}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
