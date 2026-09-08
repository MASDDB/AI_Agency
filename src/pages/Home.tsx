import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Phone, CheckCircle, ArrowRight, Calendar, Gauge, Database, Search } from 'lucide-react';

const Home: React.FC = () => {

  // Two real pillars — no fake Review Management, no fake AI Receptionist
  const pillars = [
    {
      icon: Gauge,
      title: 'Fast Response Tracking',
      description: 'See how fast your business responds to new customer inquiries. We instrument your intake so you know exactly where customer requests stall, slip, or go cold — and where revenue is hidden undiscovered.',
      features: [
        'Customer response time measurement',
        'Intake funnel instrumentation',
        'Visibility into missed opportunities',
        'Baseline you can actually improve',
      ],
    },
    {
      icon: Database,
      title: 'Database Reactivation',
      description: 'Old customer requests in your CRM and past-customer list are unrecovered revenue. We run reactivation campaigns that reconnect with those contacts and surface jobs that are already sitting in your database.',
      features: [
        'Reactivation campaign setup',
        'SMS + email outreach to past customer requests',
        'Re-engagement of cold contacts',
        'Campaign reporting you can verify',
      ],
    },
  ];

  // Real problems contractors face — reframed as hidden profits you can find and recover,
  // not oversold promises about a product that doesn't exist yet.
  const hiddenProfits = [
    { problem: 'Slow Customer Response', insight: 'Customers contacted 5+ minutes after inquiry convert dramatically lower. Every minute past the first response hides revenue.', icon: Phone },
    { problem: 'Customer Requests in Your Database', insight: 'Contacts who said "not now" months ago are still sitting unreached. That\'s jobs you already paid to generate.', icon: Database },
    { problem: 'No Visibility Into What\'s Slipping', insight: 'If you can\'t see where customer requests stall or drop off, you can\'t fix what you can\'t see. Most contractors are flying blind on their own funnel.', icon: Search },
  ];

  const homeSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Revenue Recovery for HVAC, Plumbing & Electrical Contractors | Lillian Management LLC",
    "description": "Lillian Management LLC helps HVAC, plumbing, and electrical contractors find and recover hidden profit with a free Hidden Profit Check-Up, Fast Response tracking, and database reactivation campaigns.",
    "url": "https://lillianmgmt.com/",
    "breadcrumb": {
      "@type": "BreadcrumbList",
      "itemListElement": [{ "@type": "ListItem", "position": 1, "name": "Home", "item": "https://lillianmgmt.com/" }]
    }
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "itemListElement": [
      {
        "@type": "Service",
        "position": 1,
        "name": "Hidden Profit Check-Up",
        "brand": "Lillian Management LLC",
        "description": "A free assessment that surfaces where your service business is leaving hidden profit undiscovered — from slow customer requests to unreached past customer requests.",
        "areaServed": "United States",
        "provider": { "@type": "Organization", "name": "Lillian Management LLC" },
        "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD", "description": "Free assessment" }
      },
      {
        "@type": "Service",
        "position": 2,
        "name": "Fast Response Tracking",
        "brand": "Lillian Management LLC",
        "description": "Instrument your customer requests so you can see response times, drop-off points, and where hidden profits out of your funnel.",
        "areaServed": "United States",
        "provider": { "@type": "Organization", "name": "Lillian Management LLC" }
      },
      {
        "@type": "Service",
        "position": 3,
        "name": "Database Reactivation Campaigns",
        "brand": "Lillian Management LLC",
        "description": "Reactivate old customer requests and past customers with targeted SMS and email campaigns that surface jobs already sitting in your database.",
        "areaServed": "United States",
        "provider": { "@type": "Organization", "name": "Lillian Management LLC" }
      }
    ]
  };

  return (
    <div className="pb-20 md:pb-0">
      <Helmet>
        <title>Revenue Recovery for HVAC, Plumbing & Electrical Contractors | Lillian Management LLC</title>
        <meta name="description" content="Lillian Management LLC helps HVAC, plumbing, and electrical contractors find and recover hidden profit with a free Hidden Profit Check-Up, Fast Response tracking, and database reactivation campaigns." />
        <meta name="keywords" content="hidden profit, speed to customer, database reactivation, HVAC customer recovery, plumbing customer recovery, electrical contractor revenue, revenue scorecard, missed revenue, contractor customer funnel" />
        <link rel="canonical" href="https://lillianmgmt.com/" />
        <meta property="og:title" content="Revenue Recovery for HVAC, Plumbing & Electrical Contractors | Lillian Management LLC" />
        <meta property="og:description" content="Find and recover revenue your service business is leaving hidden. Free Hidden Profit Check-Up, Fast Response tracking, and database reactivation campaigns." />
        <meta property="og:url" content="https://lillianmgmt.com/" />
        <script type="application/ld+json">{JSON.stringify(homeSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(serviceSchema)}</script>
      </Helmet>

      {/* Hero */}
      <section className="bg-[#03070a] py-16 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="inline-block mb-6">
              <span className="inline-flex items-center bg-[#032636] border border-[#69d4ff]/40 text-[#69d4ff] px-4 py-1.5 rounded-full text-sm font-medium">
                <Search className="h-4 w-4 mr-2" /> Free Hidden Profit Check-Up
              </span>
            </motion.div>
            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
              Find the Hidden Profits in Your Service Business
            </motion.h1>
            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="text-xl text-[#a5c2cf] mb-8">
              Lillian Management helps HVAC, plumbing, and electrical contractors recover revenue from slow customer requests and unreached past customer requests. Start with our free Hidden Profit Check-Up — no fluff, just the hidden profits you can actually recover.
            </motion.p>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="flex flex-col sm:flex-row gap-4">
              <Link to="/hidden-profit" className="inline-flex items-center bg-gradient-to-r from-[#69d4ff] to-[#032636] text-white px-8 py-4 rounded-lg font-semibold text-lg hover:opacity-90 transition-all duration-200 shadow-lg hover:shadow-xl">
                <Search className="mr-2 h-5 w-5" />Check for Hidden Profits
              </Link>
              <Link to="/book-demo" className="inline-flex items-center bg-white text-[#032636] px-8 py-4 rounded-lg font-semibold text-lg border-2 border-[#69d4ff] hover:bg-[#69d4ff] hover:text-white transition-all duration-200">
                <Calendar className="mr-2 h-5 w-5" />Book a Demo
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Problem → Hidden Profits */}
      <section className="py-20 bg-[#03070a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">Where Service Businesses Hide Profit</h2>
            <p className="text-xl text-[#a5c2cf] max-w-2xl mx-auto">Most contractors don't need more customer requests — they need to stop losing the ones they already have. Here's where the money slips through.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {hiddenProfits.map((item, index) => (
              <motion.div key={index} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.1 }} className="text-center">
                <div className="bg-[#032636] p-6 rounded-lg shadow-lg border border-[#69d4ff] h-full">
                  <item.icon className="h-12 w-12 text-[#69d4ff] mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-white mb-3">{item.problem}</h3>
                  <p className="text-[#a5c2cf] text-sm">{item.insight}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* What We Do — Real Pillars Only */}
      <section className="py-20 bg-[#032636]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">What We're Building</h2>
            <p className="text-xl text-[#a5c2cf] max-w-2xl mx-auto">Two focused tools to help you find and recover hidden profit. No bloated platform — just what moves the needle.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {pillars.map((pillar, index) => (
              <motion.div key={index} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.1 }} className="bg-[#03070a] p-6 rounded-lg border border-[#69d4ff]">
                <pillar.icon className="h-12 w-12 text-[#69d4ff] mb-4" />
                <h3 className="text-xl font-semibold text-white mb-2">{pillar.title}</h3>
                <p className="text-[#a5c2cf] mb-4">{pillar.description}</p>
                <ul className="space-y-2">
                  {pillar.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-sm text-[#a5c2cf]">
                      <CheckCircle className="h-4 w-4 text-[#69d4ff] mr-2" />{feature}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link to="/hidden-profit" className="inline-flex items-center text-[#69d4ff] hover:text-white font-semibold transition-colors">
              Find Your Hidden Profits <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Strip — honest, no "hundreds of clients" */}
      <section className="py-20 bg-[#03070a]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Be Among the First to Recover Your Hidden Profits</h2>
          <p className="text-xl text-[#a5c2cf] mb-8">
            We're working with a small group of HVAC, plumbing, and electrical contractors in early access. If you want help finding and fixing your hidden profits, we'd like to hear from you.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/hidden-profit" className="inline-flex items-center bg-gradient-to-r from-[#69d4ff] to-[#032636] text-white px-8 py-4 rounded-lg font-semibold text-lg hover:opacity-90 transition-all duration-200 shadow-lg hover:shadow-xl">
              <Search className="mr-2 h-5 w-5" />Check for Hidden Profits
            </Link>
            <Link to="/book-demo" className="inline-flex items-center bg-transparent border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white hover:text-[#032636] transition-all duration-200">
              <Calendar className="mr-2 h-5 w-5" />Book a Demo
            </Link>
          </div>
        </div>
      </section>

      {/* Blog Links */}
      <section className="py-16 bg-[#03070a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold text-white mb-3">From the Blog</h2>
            <p className="text-[#a5c2cf]">Latest insights for service contractors</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Link to="/blog/missed-calls-cost-service-business-revenue-analysis" className="bg-[#032636] border border-[#69d4ff]/30 hover:border-[#69d4ff] p-5 rounded-lg transition-all duration-300 group">
              <span className="text-xs text-[#69d4ff] font-semibold">Business Growth</span>
              <h3 className="text-white group-hover:text-[#69d4ff] font-semibold mt-1 mb-2 transition-colors">The $50,000 Problem: How Missed Calls Kill Revenue</h3>
              <span className="text-sm text-[#a5c2cf]">6 min read</span>
            </Link>
            <Link to="/blog/database-reactivation-strategy-dead-customers-30k-monthly-revenue" className="bg-[#032636] border border-[#69d4ff]/30 hover:border-[#69d4ff] p-5 rounded-lg transition-all duration-300 group">
              <span className="text-xs text-[#69d4ff] font-semibold">Customer Acquisition</span>
              <h3 className="text-white group-hover:text-[#69d4ff] font-semibold mt-1 mb-2 transition-colors">Database Reactivation: Turn Customer Requests into $30k/mo</h3>
              <span className="text-sm text-[#a5c2cf]">10 min read</span>
            </Link>
            <Link to="/blog" className="bg-[#032636] border border-[#69d4ff]/30 hover:border-[#69d4ff] p-5 rounded-lg transition-all duration-300 group">
              <span className="text-xs text-[#69d4ff] font-semibold">More Articles</span>
              <h3 className="text-white group-hover:text-[#69d4ff] font-semibold mt-1 mb-2 transition-colors">Browse all posts on revenue recovery</h3>
              <span className="text-sm text-[#a5c2cf]">View archive</span>
            </Link>
          </div>
          <div className="text-center mt-8">
            <Link to="/blog" className="inline-flex items-center text-[#69d4ff] hover:text-white font-semibold transition-colors">
              View All Articles <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;