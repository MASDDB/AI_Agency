import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#032636] text-white border-t border-[#032636]" itemscope itemtype="https://schema.org/LocalBusiness">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <img itemprop="image" src="/Lillian_Head_White_192x192.png" alt="Lillian Management LLC logo" className="h-7 w-7 object-contain" />
              <span className="text-xl font-bold" itemprop="name">Lillian Management LLC</span>
            </div>
            <p className="text-[#a5c2cf] mb-4" itemprop="description">
              We build infrastructure that books appointments, reactivates leads, and automates your follow-up—so you grow without burnout or adding staff.
            </p>
            <div className="space-y-2" itemprop="address" itemscope itemtype="https://schema.org/PostalAddress">
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4 text-[#69d4ff]" />
                <a href="tel:+18887258040" className="text-[#a5c2cf] hover:text-white transition-colors" itemprop="telephone">(888) 725-8040</a>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4 text-[#69d4ff]" />
                <a href="mailto:derrick@lillianmgmt.com" className="text-[#a5c2cf] hover:text-white transition-colors" itemprop="email">derrick@lillianmgmt.com</a>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4 text-[#69d4ff]" />
                <span className="text-[#a5c2cf]" itemprop="streetAddress">18141 Dixie Hwy, Ste 202 #162</span>
              </div>
              <div className="flex items-start space-x-2 ml-6">
                <span className="text-[#a5c2cf]" itemprop="addressLocality">Homewood, IL <span itemprop="postalCode">60430</span></span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link to="/" className="text-[#a5c2cf] hover:text-white transition-colors">Home</Link></li>
              <li><Link to="/about" className="text-[#a5c2cf] hover:text-white transition-colors">About</Link></li>
              <li><Link to="/services" className="text-[#a5c2cf] hover:text-white transition-colors">Services</Link></li>
              <li><Link to="/resources#latest-articles" className="text-[#a5c2cf] hover:text-white transition-colors">Blog</Link></li>
              <li><Link to="/contact" className="text-[#a5c2cf] hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Services</h3>
            <ul className="space-y-2 text-[#a5c2cf]">
              <li><Link to="/services" className="text-[#a5c2cf] hover:text-white transition-colors">24/7 AI Receptionist</Link></li>
              <li><Link to="/services" className="text-[#a5c2cf] hover:text-white transition-colors">Revenue Leak Fix Sprint</Link></li>
              <li><Link to="/services" className="text-[#a5c2cf] hover:text-white transition-colors">Hardening Sprint</Link></li>
              <li><Link to="/services" className="text-[#a5c2cf] hover:text-white transition-colors">Exit Readiness</Link></li>
              <li><Link to="/services" className="text-[#a5c2cf] hover:text-white transition-colors">AI Partnership Retainer</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-[#03070a] mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <div className="text-[#a5c2cf] text-sm">
            © 2026 Lillian Management LLC. All rights reserved.
            <span className="hidden" itemprop="openingHours">Mo-Fr 09:00-18:00, Sa 10:00-14:00</span>
          </div>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link to="/privacy" className="text-[#a5c2cf] hover:text-white text-sm transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="text-[#a5c2cf] hover:text-white text-sm transition-colors">Terms</Link>
            <a href="/sitemap.xml" className="text-[#a5c2cf] hover:text-white text-sm transition-colors">Sitemap</a>
            <a href="/llms.txt" className="text-[#a5c2cf] hover:text-white text-sm transition-colors" rel="llms">llms.txt</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
