import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#032636] text-white border-t border-[#032636]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <img src="/Lillian_Head_White_192x192.png" alt="Lillian Management" className="h-7 w-7 object-contain" />
              <span className="text-xl font-bold">Lillian Management LLC</span>
            </div>
            <p className="text-[#a5c2cf] mb-4">
              We build infrastructure that book appointments, reactivate leads, and automate your follow-up—so you grow without burnout or adding staff.
            </p>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4 text-[#69d4ff]" />
                <span className="text-[#a5c2cf]">(888) 725-8040</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4 text-[#69d4ff]" />
                <span className="text-[#a5c2cf]">derrick@lillianmgmt.com</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4 text-[#69d4ff]" />
                <span className="text-[#a5c2cf]">Cook & Will County, IL</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-[#a5c2cf] hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-[#a5c2cf] hover:text-white transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-[#a5c2cf] hover:text-white transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <a 
                  href="https://legacy-architect-os.netlify.app/" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-[#a5c2cf] hover:text-white transition-colors"
                >
                  Business Exit
                </a>
              </li>
              <li>
                <Link to="/resources" className="text-[#a5c2cf] hover:text-white transition-colors">
                  Blog
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-[#a5c2cf] hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Services</h3>
            <ul className="space-y-2 text-[#a5c2cf]">
              <li>24/7 Appointment Setter</li>
              <li>Voice Agent Re-activation</li>
              <li>Customer Service</li>
              <li>Business Exit</li>
              <li>Review Management</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-[#03070a] mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <div className="text-[#a5c2cf] text-sm">
            © 2026 Lillian Management LLC. All rights reserved.
          </div>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link to="/privacy" className="text-[#a5c2cf] hover:text-white text-sm transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="text-[#a5c2cf] hover:text-white text-sm transition-colors">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;