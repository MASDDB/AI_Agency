import React from 'react';
import { Helmet } from 'react-helmet-async';
import { SEO } from '../config/seo';

interface PageSEOProps {
  page: keyof typeof SEO.PAGES;
  path: string;
  ogImage?: string;
  ogType?: string;
  schema?: Record<string, unknown>[];
  noindex?: boolean;
}

const PageSEO: React.FC<PageSEOProps> = ({
  page,
  path,
  ogImage = SEO.defaultImage,
  ogType = "website",
  schema = [],
  noindex = false
}) => {
  const pageData = PAGES[page];
  const canonical = `${SEO.siteUrl}${path}`;

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": SEO.siteName,
    "url": SEO.siteUrl,
    "logo": `${SEO.siteUrl}/Lillian_Head_White_192x192.png`,
    "telephone": SEO.phoneRaw,
    "email": SEO.email,
    "address": {
      "@type": "PostalAddress",
      "streetAddress": `${SEO.address.street}, ${SEO.address.suite}`,
      "addressLocality": SEO.address.city,
      "addressRegion": SEO.address.state,
      "postalCode": SEO.address.zip,
      "addressCountry": SEO.address.country
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": SEO.address.lat,
      "longitude": SEO.address.lng
    },
    "sameAs": SEO.sameAs,
    "description": SEO.defaultDescription,
    "areaServed": "US",
    "foundingDate": SEO.founded,
    "industry": SEO.industry
  };

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": SEO.siteName,
    "url": SEO.siteUrl,
    "logo": `${SEO.siteUrl}/Lillian_Head_White_192x192.png`,
    "image": `${SEO.siteUrl}/Lillian_Head_White_192x192.png`,
    "telephone": SEO.phoneRaw,
    "email": SEO.email,
    "address": {
      "@type": "PostalAddress",
      "streetAddress": `${SEO.address.street}, ${SEO.address.suite}`,
      "addressLocality": SEO.address.city,
      "addressRegion": SEO.address.state,
      "postalCode": SEO.address.zip,
      "addressCountry": SEO.address.country
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": SEO.address.lat,
      "longitude": SEO.address.lng
    },
    "openingHoursSpecification": [
      { "@type": "OpeningHoursSpecification", "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday"], "opens": "09:00", "closes": "18:00" },
      { "@type": "OpeningHoursSpecification", "dayOfWeek": "Saturday", "opens": "10:00", "closes": "14:00" }
    ],
    "priceRange": "$$$",
    "areaServed": {
      "@type": "Country",
      "name": "United States"
    },
    " sameAs": SEO.sameAs
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": SEO.siteName,
    "url": SEO.siteUrl,
    "potentialAction": {
      "@type": "SearchAction",
      "target": {
        "@type": "EntryPoint",
        "urlTemplate": `${SEO.siteUrl}/search?q={search_term_string}`
      },
      "query-input": "required name=search_term_string"
    }
  };

  const allSchemas = [organizationSchema, localBusinessSchema, websiteSchema, ...schema]
    .filter(s => s && Object.keys(s).length > 0)
    .map(s => JSON.stringify(s));

  return (
    <Helmet>
      <title>{pageData.title}</title>
      <meta name="description" content={pageData.description} />
      {pageData.keywords && <meta name="keywords" content={pageData.keywords} />}
      <meta name="robots" content={noindex ? "noindex, nofollow" : "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1"} />
      <link rel="canonical" href={canonical} />

      {/* GEO / ICBM */}
      <meta name="geo.region" content={SEO.geo.region} />
      <meta name="geo.placename" content={SEO.geo.placename} />
      <meta name="geo.position" content={SEO.geo.position} />
      <meta name="ICBM" content={SEO.geo.icbm} />
      <meta name="DC.title" content={pageData.title} />
      <meta name="DC.description" content={pageData.description} />
      <meta name="DC.language" content="en-US" />

      {/* Open Graph */}
      <meta property="og:title" content={pageData.title} />
      <meta property="og:description" content={pageData.description} />
      <meta property="og:type" content={ogType} />
      <meta property="og:url" content={canonical} />
      <meta property="og:site_name" content={SEO.siteName} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:locale" content="en_US" />
      <meta property="og:locale:alternate" content="en_US" />

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:site" content={SEO.twitterHandle} />
      <meta name="twitter:title" content={pageData.title} />
      <meta name="twitter:description" content={pageData.description} />
      <meta name="twitter:image" content={ogImage} />
      <meta name="twitter:creator" content={SEO.twitterHandle} />

      {/* Contact cards */}
      <meta name="contact:email" content={SEO.email} />
      <meta name="contact:phone_number" content={SEO.phoneRaw} />
      <meta name="contact:address" content={SEO.address.short} />

      {/* Author / Publisher */}
      <link rel="publisher" href={SEO.sameAs[0]} />
      <meta name="author" content={SEO.siteName} />

      {/* JSON-LD Schemas */}
      {allSchemas.map((json, i) => (
        <script key={i} type="application/ld+json">{json}</script>
      ))}
    </Helmet>
  );
};

import { PAGES } from '../config/seo';
export default PageSEO;
