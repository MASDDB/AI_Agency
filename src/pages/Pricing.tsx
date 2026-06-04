import React from 'react';
import { Helmet } from 'react-helmet-async';
import PricingHero from '../components/PricingHero';
import PricingGrid from '../components/PricingGrid';
import FeatureComparisonTable from '../components/FeatureComparisonTable';
import Explainers from '../components/Explainers';
import MicroFAQ from '../components/MicroFAQ';
import MobileStickyCTA from '../components/MobileStickyCTA';
import { OFFERS } from '../config/pricing';

const Pricing: React.FC = () => {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://lillianmgmt.com/" },
      { "@type": "ListItem", "position": 2, "name": "Pricing", "item": "https://lillianmgmt.com/pricing" }
    ]
  };

  const offersSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "itemListElement": OFFERS.map((offer, index) => ({
      "@type": "Service",
      "position": index + 1,
      "name": offer.name,
      "description": offer.tagline,
      "provider": {
        "@type": "Organization",
        "name": "Lillian Management LLC",
        "url": "https://lillianmgmt.com",
        "telephone": "+1-888-725-8040",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "18141 Dixie Hwy, Ste 202 #162",
          "addressLocality": "Homewood",
          "addressRegion": "IL",
          "postalCode": "60430",
          "addressCountry": "US"
        }
      },
      "areaServed": "United States",
      "offers": offer.setup && offer.monthly ? [
        { "@type": "Offer", "price": offer.setup, "priceCurrency": "USD", "description": "One-time setup" },
        { "@type": "Offer", "price": offer.monthly, "priceCurrency": "USD", "priceFrequency": "P1M", "description": "Monthly service" }
      ] : offer.price ? [{ "@type": "Offer", "price": offer.price, "priceCurrency": "USD", "description": "One-time" }] : 
      offer.monthly ? [{ "@type": "Offer", "price": offer.monthly, "priceCurrency": "USD", "priceFrequency": "P1M", "description": "Monthly" }] : []
    }))
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      { "@type": "Question", "name": "Do I have to manage these systems?", "acceptedAnswer": { "@type": "Answer", "text": "No. We deploy, configure, and optimize everything. You get a weekly report showing new leads captured and revenue recovered." } },
      { "@type": "Question", "name": "Will this replace my current marketing?", "acceptedAnswer": { "@type": "Answer", "text": "It makes it smarter—more booked calls from the same spend, without replacing your existing channels." } },
      { "@type": "Question", "name": "What if numbers don't improve?", "acceptedAnswer": { "@type": "Answer", "text": "Our plans include a results guarantee window with clear targets. If we miss, we keep working at no charge until we hit them." } },
      { "@type": "Question", "name": "What's included in the AI Receptionist setup?", "acceptedAnswer": { "@type": "Answer", "text": "Dedicated phone number, calendar integration, custom call scripts, lead qualification logic, emergency routing rules, and SMS confirmation templates." } }
    ]
  };

  return (
    <div className="min-h-screen bg-white">
      <Helmet>
        <title>Revenue Leak Fix Plans &amp; AI Receptionist Pricing | Lillian Management LLC</title>
        <meta name="description" content="Transparent pricing for AI-powered receptionist, fix sprints, hardening, and retainers. All plans include setup, training, and ongoing support. Free ShadowScanner audit." />
        <meta name="keywords" content="AI receptionist pricing, automation service pricing, HVAC automation cost, business automation ROI, Homewood IL" />
        <link rel="canonical" href="https://lillianmgmt.com/pricing" />
        <meta property="og:title" content="Revenue Leak Fix Plans &amp; AI Receptionist Pricing | Lillian Management LLC" />
        <meta property="og:description" content="Transparent pricing for AI-powered business automation services." />
        <meta property="og:url" content="https://lillianmgmt.com/pricing" />
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(offersSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
      </Helmet>

      <header>
        <nav aria-label="Main navigation">
          {/* Navigation injected by Layout */}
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
  );
};

export default Pricing;
