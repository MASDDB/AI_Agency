import React from 'react';
import { HelmetProvider } from 'react-helmet-async';
import SEOHead from '../components/SEOHead';
import PricingHero from '../components/PricingHero';
import PricingGrid from '../components/PricingGrid';
import FeatureComparisonTable from '../components/FeatureComparisonTable';
import Explainers from '../components/Explainers';
import MicroFAQ from '../components/MicroFAQ';
import MobileStickyCTA from '../components/MobileStickyCTA';
import SiteFooter from '../components/SiteFooter';
import { SITE } from '../config/pricing';

const Pricing: React.FC = () => {
  return (
    <HelmetProvider>
      <div className="min-h-screen bg-white">
        <SEOHead
          title="AI Systems Pricing & Features | Lillian Management LLC"
          description="Assessment-first pricing for AI systems. Compare Momentum Engine, AI Closer, and Infinity Stack. Take the 2-minute assessment to get your recommended plan."
        />
        
        <header>
          <nav aria-label="Main navigation">
            {/* Navigation would go here if needed */}
          </nav>
        </header>
        
        <main>
          <PricingHero />
          <PricingGrid />
          <FeatureComparisonTable />
          <Explainers />
          <MicroFAQ />
        </main>
        
        <SiteFooter />
        <MobileStickyCTA />
      </div>
    </HelmetProvider>
    </div>
  );
};

export default Pricing;