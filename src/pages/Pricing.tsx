import React from 'react';
import { HelmetProvider } from 'react-helmet-async';
import SEOHead from '../components/SEOHead';
import PricingHero from '../components/PricingHero';
import PricingGrid from '../components/PricingGrid';
import FeatureComparisonTable from '../components/FeatureComparisonTable';
import Explainers from '../components/Explainers';
import MicroFAQ from '../components/MicroFAQ';
import MobileStickyCTA from '../components/MobileStickyCTA';
import { OFFERS } from '../config/pricing';

const Pricing: React.FC = () => {
  return (
    <HelmetProvider>
      <div className="min-h-screen bg-white">
        <SEOHead
          title="Revenue Leak Fix Plans | Lillian Management LLC"
          description="AI-powered receptionist, fix sprints, hardening, and retainers for service businesses. Get your free ShadowScanner audit at app.trylegacyos.com"
        />
        
        <header>
          <nav aria-label="Main navigation">
            {/* Navigation would go here if needed */}
          </nav>
        </header>
        
        <main>
          <PricingHero offers={OFFERS} />
          <PricingGrid offers={OFFERS} />
          <FeatureComparisonTable />
          <Explainers />
          <MicroFAQ />
        </main>
        
        <MobileStickyCTA />
      </div>
    </HelmetProvider>
  );
};

export default Pricing;