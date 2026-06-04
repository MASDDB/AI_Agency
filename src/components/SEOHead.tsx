import React from 'react';
import { Helmet } from 'react-helmet-async';
import { SITE, PLANS } from '../config/pricing';

interface SEOHeadProps {
  title: string;
  description: string;
  canonical?: string;
  ogImage?: string;
}

const SEOHead: React.FC<SEOHeadProps> = ({ 
  title, 
  description, 
  canonical = SITE.pricingUrl,
  ogImage = `${SITE.url}/og-pricing.jpg`
}) => {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": SITE.name,
    "url": SITE.url,
    "logo": `${SITE.url}/logo.png`,
    "telephone": "888-725-8040",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "18141 Dixie Hwy, Ste 202 #162",
      "addressLocality": "Homewood",
      "addressRegion": "IL",
      "postalCode": "60430",
      "addressCountry": "US"
    },
    "sameAs": [
      "https://linkedin.com/company/lillian-management",
      "https://twitter.com/lillianmgmt"
    ]
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": SITE.url
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Pricing",
        "item": SITE.pricingUrl
      }
    ]
  };

  const servicesSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "itemListElement": PLANS.map((plan, index) => ({
      "@type": "Service",
      "position": index + 1,
      "name": plan.name,
      "brand": SITE.name,
      "description": plan.tagline,
      "areaServed": "United States",
      "offers": [
        {
          "@type": "Offer",
          "name": `${plan.name} Setup`,
          "price": plan.setup,
          "priceCurrency": "USD",
          "description": "One-time setup fee"
        },
        {
          "@type": "Offer",
          "name": `${plan.name} Monthly`,
          "price": plan.monthly,
          "priceCurrency": "USD",
          "description": "Monthly service fee"
        }
      ]
    }))
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Do I have to manage these tests?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "No. We run them, keep winners, and send a short weekly note with changes."
        }
      },
      {
        "@type": "Question",
        "name": "Will this replace my current marketing?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "It makes it smarter—more booked calls from the same spend."
        }
      },
      {
        "@type": "Question",
        "name": "What if numbers don't improve?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Our plans include a results guarantee window with clear targets and fixes if we miss."
        }
      },
      {
        "@type": "Question",
        "name": "What's CAC/LTV in simple terms?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "CAC is what it costs to win a customer. LTV is what that customer is worth over time."
        }
      },
      {
        "@type": "Question",
        "name": "What's payback time?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "How many months to earn CAC back. Shorter is better."
        }
      }
    ]
  };

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="robots" content="index, follow" />
      <link rel="canonical" href={canonical} />
      
      {/* Open Graph */}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={canonical} />
      <meta property="og:site_name" content={SITE.name} />
      <meta property="og:image" content={ogImage} />
      
      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />
      
      {/* JSON-LD Schemas */}
      <script type="application/ld+json">
        {JSON.stringify(organizationSchema)}
      </script>
      <script type="application/ld+json">
        {JSON.stringify(breadcrumbSchema)}
      </script>
      <script type="application/ld+json">
        {JSON.stringify(servicesSchema)}
      </script>
      <script type="application/ld+json">
        {JSON.stringify(faqSchema)}
      </script>
    </Helmet>
  );
};

export default SEOHead;