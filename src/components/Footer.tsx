import { Mail, Phone, MapPin, Flame } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="text-slate-400 bg-[#02111b] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {/* Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-2 mb-3">
              <div className="bg-blue-600 p-2 rounded-lg">
                <Flame className="h-5 w-5 text-white" />
              </div>
              <div>
                <h3 className="font-bold text-base sm:text-lg">Feton Alkalej</h3>
                <p className="text-[11px] text-gray-400">Contracting Ltd.</p>
              </div>
            </div>
            <p className="text-[12px] text-gray-400 leading-relaxed">
              Specialists in Firefighting, HVAC, Electrical & Mechanical Systems since 2005.
            </p>
          </div>

          {/* Quick Links + Services */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <h4 className="font-semibold mb-3 text-sm sm:text-base">Quick Links</h4>
              <ul className="space-y-1 text-[13px] text-gray-400">
                <li><Link to="/about" className="hover:text-blue-400 transition-colors">About Us</Link></li>
                <li><Link to="/services" className="hover:text-blue-400 transition-colors">Services</Link></li>
                <li><Link to="/projects" className="hover:text-blue-400 transition-colors">Projects</Link></li>
                <li><Link to="/clients" className="hover:text-blue-400 transition-colors">Clients</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-3 text-sm sm:text-base">Services</h4>
              <ul className="space-y-1 text-[13px] text-gray-400">
                <li>Firefighting Systems</li>
                <li>Fire Alarm Systems</li>
                <li>HVAC Systems</li>
                <li>Electrical Systems</li>
                <li>Security & Access Control</li>
              </ul>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold mb-3 text-sm sm:text-base">Contact Info</h4>
            <ul className="space-y-2 text-[13px] text-gray-400">
              <li className="flex items-start space-x-2">
                <MapPin className="h-4 w-4 mt-1 flex-shrink-0" />
                <span>Al Naseem District, Riyadh, PO-320392, Saudi Arabia</span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone className="h-4 w-4 flex-shrink-0" />
                <span>+966 545453249 / +966 550460501</span>
              </li>
              <li className="flex items-center space-x-2">
                <Mail className="h-4 w-4 flex-shrink-0" />
                <span>shaheedmeya46@gmail.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-5 pt-4 text-center text-[11px] sm:text-xs text-gray-400">
          <p>&copy; {new Date().getFullYear()} Feton Alkalej Company for Contracting Ltd. All rights reserved.</p>
        </div>  
      </div>
    </footer>
  );
}
