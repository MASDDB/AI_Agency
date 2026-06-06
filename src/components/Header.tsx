import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { path: '/', label: 'Home' },
    { path: '/services', label: 'Services' },
    { path: '/industries', label: 'Industries' },
    { path: '/about', label: 'About' },
    { path: '/faq', label: 'FAQ' },
    { path: '/resources', label: 'Resources' },
    { path: 'https://legacy-architect-os.netlify.app/', label: 'Business Exit', external: true },
    { path: '/contact', label: 'Contact' },
  ];

  const assessmentUrl = 'https://lillianmgt.com';

  return (
    <header className="bg-[#03070a] shadow-sm sticky top-0 z-50 border-b border-[#032636]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <img src="/Lillian_Head_White_192x192.png" alt="Lillian Management" className="h-7 w-7 object-contain" />
            <span className="text-xl font-bold text-white">Lillian Management LLC</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            {navItems.map((item) => (
              item.external ? (
                <a
                  key={item.path}
                  href={item.path}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-[#a5c2cf] hover:text-[#69d4ff] transition-colors duration-200"
                >
                  {item.label}
                </a>
              ) : (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`text-sm font-medium transition-colors duration-200 ${
                    location.pathname === item.path
                      ? 'text-[#69d4ff] border-b-2 border-[#69d4ff]'
                      : 'text-[#a5c2cf] hover:text-[#69d4ff]'
                  }`}
                >
                  {item.label}
                </Link>
              )
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden md:block">
            <a
              href={assessmentUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gradient-to-r from-[#69d4ff] to-[#032636] text-white px-6 py-2 rounded-lg font-semibold hover:from-[#69d4ff] hover:to-[#032636] hover:opacity-90 transition-all duration-200 shadow-lg hover:shadow-xl"
            >
              Take Assessment
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-[#a5c2cf] hover:text-[#69d4ff]"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-[#032636]">
            <nav className="flex flex-col space-y-4">
              {navItems.map((item) => (
                item.external ? (
                  <a
                    key={item.path}
                    href={item.path}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-[#a5c2cf] hover:text-[#69d4ff] transition-colors duration-200"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.label}
                  </a>
                ) : (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`text-sm font-medium transition-colors duration-200 ${
                      location.pathname === item.path
                        ? 'text-[#69d4ff]'
                        : 'text-[#a5c2cf] hover:text-[#69d4ff]'
                    }`}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.label}
                  </Link>
                )
              ))}
              <a
                href={assessmentUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gradient-to-r from-[#69d4ff] to-[#032636] text-white px-6 py-2 rounded-lg font-semibold text-center"
                onClick={() => setIsMenuOpen(false)}
              >
                Take Assessment
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;