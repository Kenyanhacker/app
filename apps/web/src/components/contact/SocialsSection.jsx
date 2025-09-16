import { Mail } from "lucide-react";
import { WhatsAppIcon, InstagramIcon, GitHubIcon, LinkedInIcon, TwitterIcon } from "./SocialIcons";

export function SocialsSection({ isVisible }) {
  return (
    <section className="py-12 bg-black">
      <div className="max-w-7xl mx-auto px-6">
        <div
          className={`text-center mb-8 transform transition-all duration-1000 ${isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}
          id="social"
        >
          <h2 className="text-3xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">
            Connect With Us
          </h2>
          <p className="text-gray-300 mb-8">
            Follow us on social media for updates, tips, and behind-the-scenes
            content.
          </p>
        </div>

        <div className="flex justify-center space-x-6">
          <a
            href="https://wa.me/0790199079"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative flex items-center justify-center w-16 h-16 bg-gradient-to-r from-green-600 to-green-500 rounded-full hover:from-green-700 hover:to-green-600 transition-all duration-300 transform hover:scale-110 hover:rotate-12 hover:shadow-2xl hover:shadow-green-500/50"
          >
            <WhatsAppIcon />
            <div className="absolute inset-0 bg-gradient-to-r from-green-400/20 to-green-500/20 rounded-full opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-300"></div>
          </a>
          <a
            href="https://instagram.com/yall_love_ceejay"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative flex items-center justify-center w-16 h-16 bg-gradient-to-r from-pink-600 via-purple-600 to-indigo-600 rounded-full hover:from-pink-700 hover:via-purple-700 hover:to-indigo-700 transition-all duration-300 transform hover:scale-110 hover:rotate-12 hover:shadow-2xl hover:shadow-pink-500/50"
          >
            <InstagramIcon />
            <div className="absolute inset-0 bg-gradient-to-r from-pink-400/20 via-purple-400/20 to-indigo-400/20 rounded-full opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-300"></div>
          </a>
          <a
            href="https://github.com/kenyanhacker"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative flex items-center justify-center w-16 h-16 bg-gradient-to-r from-gray-800 to-gray-900 rounded-full hover:from-gray-700 hover:to-gray-800 transition-all duration-300 transform hover:scale-110 hover:rotate-12 hover:shadow-2xl hover:shadow-gray-500/50"
          >
            <GitHubIcon />
            <div className="absolute inset-0 bg-gradient-to-r from-gray-400/20 to-gray-500/20 rounded-full opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-300"></div>
          </a>
          <a
            href="https://linkedin.com/company/ceejay-tech"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-700 to-blue-600 rounded-full hover:from-blue-800 hover:to-blue-700 transition-all duration-300 transform hover:scale-110 hover:rotate-12 hover:shadow-2xl hover:shadow-blue-500/50"
          >
            <LinkedInIcon />
            <div className="absolute inset-0 bg-gradient-to-r from-blue-400/20 to-blue-500/20 rounded-full opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-300"></div>
          </a>
          <a
            href="https://twitter.com/ceejay_tech"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative flex items-center justify-center w-16 h-16 bg-gradient-to-r from-black to-gray-800 rounded-full hover:from-gray-800 hover:to-gray-700 transition-all duration-300 transform hover:scale-110 hover:rotate-12 hover:shadow-2xl hover:shadow-gray-500/50"
          >
            <TwitterIcon />
            <div className="absolute inset-0 bg-gradient-to-r from-gray-400/20 to-gray-500/20 rounded-full opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-300"></div>
          </a>
        </div>

        <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="https://wa.me/15551234567?text=Hi%20Ceejay!%20I'm%20interested%20in%20your%20services."
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-center px-6 py-3 bg-gradient-to-r from-green-600 to-green-500 text-white rounded-full hover:from-green-700 hover:to-green-600 transition-all duration-300 transform hover:scale-105 hover:shadow-xl"
          >
            <WhatsAppIcon isSmall={true} />
            Chat on WhatsApp
          </a>
          <a
            href="mailto:jothammasoud@gmail.com?subject=Project Inquiry&body=Hi Ceejay Team,%0D%0A%0D%0AI'm interested in discussing a project with you.%0D%0A%0D%0APlease contact me at your earliest convenience.%0D%0A%0D%0AThank you!"
            className="group flex items-center justify-center px-6 py-3 border-2 border-blue-400/30 text-blue-400 rounded-full hover:border-blue-400 hover:bg-blue-400/10 transition-all duration-300 transform hover:scale-105"
          >
            <Mail className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform duration-300" />
            Send Email
          </a>
        </div>
      </div>
    </section>
  );
}
