import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import ThemeToggle from './ThemeToggle';
import { bookingUrl } from '../lib/site';

const NAV = [
  { to: '/', label: 'Home' },
  { to: '/services', label: 'Pricing' },
  { to: '/industries', label: 'Industries' },
  { to: '/about', label: 'About' },
  { to: '/blog', label: 'Blog' },
  { to: '/contact', label: 'Contact' },
];

const WORK = [
  { to: '/hidden-profit', label: 'Hidden Profit Check-Up' },
  { to: '/book-demo', label: 'Fast Response System' },
  { to: '/book-demo', label: 'Database Reactivation' },
];

const Footer: React.FC = () => {
  return (
    <footer
      className="relative border-t border-line bg-surface text-ink"
      itemScope
      itemType="https://schema.org/LocalBusiness"
    >
      <div className="mx-auto max-w-shell px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr] lg:gap-16">
          <div>
            <div className="flex items-center gap-3">
              <img
                src="/Lillian_Head_White_192x192.png"
                alt="Lillian Management LLC logo"
                width={36}
                height={36}
                itemProp="image"
                className="brand-mark h-9 w-9 object-contain"
              />
              <span className="text-lg font-semibold tracking-tighter2" itemProp="name">
                Lillian Management LLC
              </span>
            </div>

            <p className="mt-5 max-w-md text-[0.975rem] leading-relaxed text-ink-soft" itemProp="description">
              We find the money already inside a service business — slow response, quiet estimates, and past
              customers nobody called — then prove the recovery with numbers the owner can check.
            </p>

            <div
              className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm"
              itemProp="address"
              itemScope
              itemType="https://schema.org/PostalAddress"
            >
              <a
                href="tel:+18887258040"
                className="inline-flex items-center gap-2 text-ink-soft transition-colors duration-300 hover:text-accent"
              >
                <Phone className="h-4 w-4 text-accent" />
                (888) 725-8040
              </a>
              <a
                href="mailto:support@lillianmgmt.com"
                className="inline-flex items-center gap-2 text-ink-soft transition-colors duration-300 hover:text-accent"
                itemProp="email"
              >
                <Mail className="h-4 w-4 text-accent" />
                support@lillianmgmt.com
              </a>
              <span className="inline-flex items-center gap-2 text-ink-soft">
                <MapPin className="h-4 w-4 text-accent" />
                <span itemProp="addressLocality">Homewood</span>,{' '}
                <span itemProp="addressRegion">IL</span>
              </span>
              <span className="hidden" itemProp="openingHours">
                Mo-Fr 09:00-18:00, Sa 10:00-14:00
              </span>
            </div>

            <div className="mt-8 flex items-center gap-4">
              <ThemeToggle />
              <span className="text-sm text-ink-faint">Light or dark — your call.</span>
            </div>
          </div>

          <nav aria-label="Footer navigation">
            <h2 className="text-sm font-semibold text-ink">Navigate</h2>
            <ul className="mt-4 space-y-3">
              {NAV.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    className="text-sm text-ink-soft transition-colors duration-300 hover:text-accent"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-sm font-semibold text-ink">The work</h2>
            <ul className="mt-4 space-y-3">
              {WORK.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    className="text-sm text-ink-soft transition-colors duration-300 hover:text-accent"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href={bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm text-ink-soft transition-colors duration-300 hover:text-accent"
                >
                  Book a review
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* The name closes the page at full width. */}
        <div className="mt-16 border-t border-line pt-8">
          <p
            aria-hidden="true"
            className="select-none bg-gradient-to-b from-ink/35 via-ink/18 to-ink/0 bg-clip-text text-[clamp(2rem,7.4vw,5.75rem)] font-bold leading-[0.92] tracking-display text-transparent"
          >
            Lillian Management
          </p>
        </div>

        <div className="mt-8 flex flex-col gap-4 text-sm text-ink-faint md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} Lillian Management LLC. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link to="/privacy" className="transition-colors duration-300 hover:text-ink">
              Privacy Policy
            </Link>
            <Link to="/terms" className="transition-colors duration-300 hover:text-ink">
              Terms
            </Link>
            <a href="/sitemap.xml" className="transition-colors duration-300 hover:text-ink">
              Sitemap
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
