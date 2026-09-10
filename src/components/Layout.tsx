import React from 'react';
import Header from './Header';
import Footer from './Footer';
import StickyMobileCTA from './StickyMobileCTA';
import VotelSharonWidget from './VotelSharonWidget';

interface LayoutProps {
 children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
 return (
  <div className="min-h-screen bg-[#03070a]">
   <Header />
   <main>{children}</main>
   <Footer />
   <StickyMobileCTA />
   <VotelSharonWidget />
  </div>
 );
};

export default Layout;