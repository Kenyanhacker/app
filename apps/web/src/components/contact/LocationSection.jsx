import { MapPin, CheckCircle, Clock } from "lucide-react";

export function LocationSection() {
  return (
    <div className="bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-sm border border-white/10 rounded-2xl p-8 h-full">
      <h3 className="text-3xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">
        Our Location
      </h3>

      {/* Interactive Map Placeholder */}
      <div className="relative mb-8 rounded-xl overflow-hidden group">
        <div className="h-64 bg-gradient-to-br from-blue-900/30 to-purple-900/30 flex items-center justify-center border border-white/20 group-hover:border-blue-400/50 transition-all duration-300">
          <div className="text-center">
            <MapPin className="w-12 h-12 text-blue-400 mx-auto mb-4 group-hover:scale-110 transition-transform duration-300" />
            <p className="text-white font-semibold">
              Mfangano Street, Rainbow Hotel 
            </p>
            <p className="text-gray-300">6th Floor, Room 207</p>
          </div>
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none"></div>
      </div>

      <div className="space-y-6">
        <div className="p-6 rounded-xl bg-white/5 border border-white/10 hover:border-blue-400/30 transition-all duration-300">
          <h4 className="text-xl font-bold text-white mb-3">
            Why Choose Ceejay?
          </h4>
          <ul className="space-y-2 text-gray-300">
            <li className="flex items-center">
              <CheckCircle className="w-4 h-4 text-green-400 mr-3 flex-shrink-0" />
              5+ years of industry experience
            </li>
            <li className="flex items-center">
              <CheckCircle className="w-4 h-4 text-green-400 mr-3 flex-shrink-0" />
              500+ successful projects delivered
            </li>
            <li className="flex items-center">
              <CheckCircle className="w-4 h-4 text-green-400 mr-3 flex-shrink-0" />
              24/7 customer support
            </li>
            <li className="flex items-center">
              <CheckCircle className="w-4 h-4 text-green-400 mr-3 flex-shrink-0" />
              Competitive pricing
            </li>
          </ul>
        </div>

        <div className="p-6 rounded-xl bg-white/5 border border-white/10 hover:border-purple-400/30 transition-all duration-300">
          <h4 className="text-xl font-bold text-white mb-3">
            Quick Response
          </h4>
          <p className="text-gray-300 mb-4">
            We understand that time is crucial for your business.
            That's why we guarantee:
          </p>
          <ul className="space-y-2 text-gray-300">
            <li className="flex items-center">
              <Clock className="w-4 h-4 text-blue-400 mr-3 flex-shrink-0" />
              Response within 2 hours during business hours
            </li>
            <li className="flex items-center">
              <Clock className="w-4 h-4 text-blue-400 mr-3 flex-shrink-0" />
              Free consultation within 24 hours
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
