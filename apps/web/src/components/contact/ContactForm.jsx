import {
  Mail,
  Send,
  CheckCircle,
  User,
  MessageSquare,
  Building,
} from "lucide-react";
import { useContactForm } from "../../hooks/useContactForm";

const services = [
  "Mobile Application Design",
  "Website Design",
  "Internet Provision Services",
  "IT Equipment Check-ups",
  "Programming & Maintenance",
  "Custom Solution",
];

export function ContactForm() {
  const {
    formData,
    isSubmitting,
    isSubmitted,
    error,
    handleInputChange,
    handleSubmit,
  } = useContactForm();

  return (
    <div className="bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-sm border border-white/10 rounded-2xl p-8">
      <h3 className="text-3xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">
        Send Us a Message
      </h3>
      <p className="text-gray-300 mb-8">
        Fill out the form below and we'll get back to you within 24
        hours.
      </p>

      {isSubmitted ? (
        <div className="text-center py-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-green-500/20 rounded-full mb-6">
            <CheckCircle className="w-8 h-8 text-green-400" />
          </div>
          <h4 className="text-2xl font-bold text-white mb-4">
            Message Sent!
          </h4>
          <p className="text-gray-300">
            Thank you for contacting us. We'll be in touch soon.
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="relative">
              <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="Your Name"
                required
                className="w-full pl-12 pr-4 py-4 bg-white/5 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:border-blue-400 focus:outline-none transition-all duration-300 hover:border-white/40"
              />
            </div>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="Your Email"
                required
                className="w-full pl-12 pr-4 py-4 bg-white/5 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:border-blue-400 focus:outline-none transition-all duration-300 hover:border-white/40"
              />
            </div>
          </div>

          <div className="relative">
            <Building className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              name="company"
              value={formData.company}
              onChange={handleInputChange}
              placeholder="Company Name (Optional)"
              className="w-full pl-12 pr-4 py-4 bg-white/5 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:border-blue-400 focus:outline-none transition-all duration-300 hover:border-white/40"
            />
          </div>

          <div>
            <select
              name="service"
              value={formData.service}
              onChange={handleInputChange}
              required
              className="w-full px-4 py-4 bg-white/5 border border-white/20 rounded-xl text-white focus:border-blue-400 focus:outline-none transition-all duration-300 hover:border-white/40"
            >
              <option value="" className="bg-gray-800">
                Select a Service
              </option>
              {services.map((service, index) => (
                <option
                  key={index}
                  value={service}
                  className="bg-gray-800"
                >
                  {service}
                </option>
              ))}
            </select>
          </div>

          <div className="relative">
            <MessageSquare className="absolute left-3 top-4 w-5 h-5 text-gray-400" />
            <textarea
              name="message"
              value={formData.message}
              onChange={handleInputChange}
              placeholder="Tell us about your project..."
              rows="6"
              required
              className="w-full pl-12 pr-4 py-4 bg-white/5 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:border-blue-400 focus:outline-none transition-all duration-300 hover:border-white/40 resize-none"
            ></textarea>
          </div>

          {error && (
            <p className="text-red-400 text-sm">{error}</p>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 px-8 py-4 rounded-xl text-lg font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-2xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
          >
            {isSubmitting ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-3"></div>
                Sending...
              </>
            ) : (
              <>
                Send Message
                <Send className="w-5 h-5 ml-2" />
              </>
            )}
          </button>
        </form>
      )}
    </div>
  );
}
