import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import StickyMobileCTA from './StickyMobileCTA';
import VotelSharonWidget from './VotelSharonWidget';
import MotionRuntime from './MotionRuntime';
import AnalyticsPageViews from './AnalyticsPageViews';

interface LayoutProps {
  children: React.ReactNode;
}

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const location = useLocation();

  // Route changes should feel like a scene change, not a reload. Web Animations
  // keeps this out of the JS bundle entirely.
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const el = document.getElementById('main-content');
    el?.animate(
      [
        { opacity: 0, transform: 'translate3d(0, 10px, 0)' },
        { opacity: 1, transform: 'translate3d(0, 0, 0)' },
      ],
      { duration: 420, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
    );
  }, [location.pathname]);

  return (
    <div className="relative flex min-h-screen flex-col bg-page">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-accent-ink"
      >
        Skip to content
      </a>

      <Header />

      <main id="main-content" className="relative flex-1">
        {children}
      </main>

      <Footer />
      <StickyMobileCTA />
      <AnalyticsPageViews />
      <MotionRuntime />
      <VotelSharonWidget />
    </div>
  );
};

export default Layout;
