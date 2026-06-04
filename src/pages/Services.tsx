import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Phone, MessageSquare, Settings, Star, CheckCircle, ArrowRight, DollarSign, Calendar, BarChart3, LogOut, Database } from 'lucide-react';
import { Link } from 'react-router-dom';

const Services: React.FC = () => {
  const mainServices = [
    { icon: Phone, title: '24/7 AI Receptionist', setup: '$750', monthly: '$1,250/mo', description: 'Your AI voice agent answers every missed call, books appointments, and routes emergencies—24/7/365.', features: ['Answers every call that hits voicemail or after-hours', 'Qualifies leads and books into your calendar', 'Routes emergencies to on-call staff via SMS', 'Sends confirmation to customer within 60 seconds', 'Monthly report: calls answered, revenue recovered', 'Dedicated local phone number'], highlight: 'Anchor Product', color: 'blue' },
    { icon: Settings, title: 'Revenue Leak Fix Sprint', price: '$3,500', description: 'Fix your top 3 revenue leaks in 30 days. Includes AI Receptionist setup.', features: ['AI Receptionist deployed (setup included)', 'CTA / landing page cleanup based on audit', 'Quote follow-up sequence (24h / 72h / 7d)', 'SOP documentation for all 3 fixes', '30-day metrics dashboard', 'Results review call with action plan'], highlight: 'Most Popular', color: 'orange' },
    { icon: Database, title: 'Exit Readiness + Hidden Profit', price: '$2,000', description: 'Find database reactivation gold and build your buyer-ready data room.', features: ['Database Reactivation Playbook', 'Buyer-Ready Data Room (digital)', 'Exit Readiness Scorecard (6 dimensions)', 'Financial normalization summary', 'Owner-dependence assessment', 'Systems maturity scan report'], highlight: 'For Sellers', color: 'green' },
    { icon: BarChart3, title: 'Hardening Sprint', price: '$5,500', description: 'Systematize what works. Build the machine that scales.', features: ['Everything in Fix Sprint', 'Live KPI dashboard (5 metrics, hourly)', '5 core SOPs documented in Canopy', 'Review auto-solicitation system', 'Database reactivation calendar', 'Monthly profit pulse report'], highlight: 'Scale Up', color: 'purple' },
    { icon: Star, title: 'AI Partnership Retainer', price: '$2,500/mo', description: 'AI agents running your ops. You focus on growth.', features: ['AI Receptionist (always included)', 'Weekly profit pulse call (15 min)', 'Monthly improvement deployment', 'Quarterly strategic review deck', 'Buyer-ready data room maintained', 'Territory expansion research', 'Priority agent access'], highlight: 'Ongoing', color: 'teal' }
  ];

  const addOns = [
    { icon: Star, title: 'Review Management', description: 'Automated review requests sent after every job. Monitor your reputation across platforms and respond to feedback before it hurts your ranking.' },
    { icon: LogOut, title: 'Exit Readiness Check-up', description: "A structured assessment of your business's sellability score. We identify gaps in systems, documentation, and transferability before you go to market." },
    { icon: Database, title: 'Buyer Ready Data Room', description: 'We organize and present your financials, ops docs, and growth metrics in a secure data room that makes serious buyers move faster and offer more.' }
  ];

  const [jobValue, setJobValue] = useState(500);
  const [missedCalls, setMissedCalls] = useState(15);
  const [conversionRate, setConversionRate] = useState(25);
  const serviceCost = 297; // Legacy pricing in calculator, keep as-is
  const captureRate = 0.95;
  const monthlyMissed = missedCalls * 4.33;
  const monthlyLost = Math.round(monthlyMissed * (conversionRate / 100) * jobValue);
  const additionalRevenue = Math.round(monthlyLost * captureRate);
  const monthlyProfit = additionalRevenue - serviceCost;
  const roi = Math.round((monthlyProfit / serviceCost) * 100);

  const servicesSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "itemListElement": [
      { "@type": "Service", "position": 1, "name": "24/7 AI Receptionist", "provider": { "@type": "Organization", "name": "Lillian Management LLC", "url": "https://lillianmgmt.com", "telephone": "+1-888-725-8040", "address": { "@type": "PostalAddress", "streetAddress": "18141 Dixie Hwy, Ste 202 #162", "addressLocality": "Homewood", "addressRegion": "IL", "postalCode": "60430", "addressCountry": "US" } }, "description": "Your AI voice agent answers every missed call, books appointments, and routes emergencies—24/7/365." , "areaServed": "United States", "offers": [{"@type":"Offer","price":"750","priceCurrency":"USD","description":"One-time setup"},{"@type":"Offer","price":"1250","priceCurrency":"USD","description":"Monthly service","priceFrequency":"P1M"}] },
      { "@type": "Service", "position": 2, "name": "Revenue Leak Fix Sprint", "provider": { "@type": "Organization", "name": "Lillian Management LLC", "url": "https://lillianmgmt.com", "telephone": "+1-888-725-8040", "address": { "@type": "PostalAddress", "streetAddress": "18141 Dixie Hwy, Ste 202 #162", "addressLocality": "Homewood", "addressRegion": "IL", "postalCode": "60430", "addressCountry": "US" } }, "description": "Fix your top 3 revenue leaks in 30 days. Includes AI Receptionist setup.", "areaServed": "United States", "offers": {"@type":"Offer","price":"3500","priceCurrency":"USD","description":"One-time sprint"} },
      { "@type": "Service", "position": 3, "name": "Hidden Profit + Exit Readiness Check", "provider": { "@type": "Organization", "name": "Lillian Management LLC", "url": "https://lillianmgmt.com", "telephone": "+1-888-725-8040", "address": { "@type": "PostalAddress", "streetAddress": "18141 Dixie Hwy, Ste 202 #162", "addressLocality": "Homewood", "addressRegion": "IL", "postalCode": "60430", "addressCountry": "US" } }, "description": "Find database reactivation gold and build your buyer-ready data room.", "areaServed": "United States", "offers": {"@type":"Offer","price":"2000","priceCurrency":"USD","description":"One-time check"} },
      { "@type": "Service", "position": 4, "name": "Hardening Sprint", "provider": { "@type": "Organization", "name": "Lillian Management LLC", "url": "https://lillianmgmt.com", "telephone": "+1-888-725-8040", "address": { "@type": "PostalAddress", "streetAddress": "18141 Dixie Hwy, Ste 202 #162", "addressLocality": "Homewood", "addressRegion": "IL", "postalCode": "60430", "addressCountry": "US" } }, "description": "Systematize what works. Build the machine that scales.", "areaServed": "United States", "offers": {"@type":"Offer","price":"5500","priceCurrency":"USD","description":"One-time sprint"} },
      { "@type": "Service", "position": 5, "name": "AI Partnership Retainer", "provider": { "@type": "Organization", "name": "Lillian Management LLC", "url": "https://lillianmgmt.com", "telephone": "+1-888-725-8040", "address": { "@type": "PostalAddress", "streetAddress": "18141 Dixie Hwy, Ste 202 #162", "addressLocality": "Homewood", "addressRegion": "IL", "postalCode": "60430", "addressCountry": "US" } }, "description": "AI agents running your ops. You focus on growth.", "areaServed": "United States", "offers": [{"@type":"Offer","price":"2500","priceCurrency":"USD","description":"Monthly Scale Retainer","priceFrequency":"P1M"},{"@type":"Offer","price":"4500","priceCurrency":"USD","description":"Monthly Exit Retainer","priceFrequency":"P1M"}] }
    ]
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://lillianmgmt.com/" },
      { "@type": "ListItem", "position": 2, "name": "Services", "item": "https://lillianmgmt.com/services" }
    ]
  };

  return (
    <div className="pb-20 md:pb-0">
      <Helmet>
        <title>AI Services for Service Businesses | 24/7 Receptionist &amp; Revenue Sprints | Lillian Management LLC</title>
        <meta name="description" content="AI-powered receptionist ($750 setup + $1,250/mo), revenue leak fix sprints ($3,500), exit readiness checks ($2,000), and hardening sprints ($5,500). All plans include setup, training, and support." />
        <meta name="keywords" content="AI receptionist pricing, revenue leak fix, business automation services, HVAC AI, plumbing AI, electrical AI, Homewood IL" />
        <link rel="canonical" href="https://lillianmgmt.com/services" />
        <meta property="og:title" content="AI Services for Service Businesses | 24/7 Receptionist &amp; Revenue Sprints" />
        <meta property="og:description" content="AI-powered services with transparent pricing. Get your free assessment today." />
        <meta property="og:url" content="https://lillianmgmt.com/services" />
        <meta property="og:type" content="website" />
        <script type="application/ld+json">{JSON.stringify(servicesSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
      </Helmet>

      {/* Hero */}
      <section className="bg-[#03070a] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-4xl sm:text-5xl font-bold text-white mb-6">Pick Your Growth Engine</motion.h1>
            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="text-xl text-[#a5c2cf] max-w-3xl mx-auto mb-8">Choose the AI solution that fits your business needs and budget. All plans include setup, training, and ongoing support.</motion.p>
          </div>
        </div>
      </section>

      {/* Main Services */}
      <section className="py-20 bg-[#032636]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {mainServices.map((service, index) => (
              <motion.div key={index} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.1 }}
                className={`relative bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-200 border-2 ${service.color === 'blue' ? 'border-[#69d4ff] bg-[#03070a]' : service.color === 'green' ? 'border-[#69d4ff] bg-[#03070a]' : 'border-[#69d4ff] bg-[#03070a]'}`}>
                {service.highlight && <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2"><div className="px-4 py-1 rounded-full text-sm font-semibold text-white bg-[#69d4ff]">{service.highlight}</div></div>}
                <div className="p-8">
                  <div className="text-center mb-6">
                    <service.icon className="h-12 w-12 mx-auto mb-4 text-[#69d4ff]" />
                    <h3 className="text-2xl font-bold text-white mb-2">{service.title}</h3>
                    <div className="text-3xl font-bold mb-2 text-[#69d4ff]">{service.price || `${service.setup} setup + ${service.monthly}`}</div>
                    <p className="text-[#a5c2cf]">{service.description}</p>
                  </div>
                  <ul className="space-y-3 mb-8">
                    {service.features.map((feature, idx) => (<li key={idx} className="flex items-start"><CheckCircle className="h-5 w-5 text-[#69d4ff] mr-3 flex-shrink-0 mt-0.5" /><span className="text-[#a5c2cf]">{feature}</span></li>))}
                  </ul>
                  <Link to="/book-demo" className="w-full inline-flex items-center justify-center px-6 py-3 rounded-lg font-semibold bg-[#69d4ff] hover:opacity-90 text-[#03070a]">Get Started<ArrowRight className="ml-2 h-5 w-5" /></Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Add-ons */}
      <section className="py-20 bg-[#03070a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">Supercharge Your Results</h2>
            <p className="text-xl text-[#a5c2cf]">Optional add-ons to maximize your AI investment</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {addOns.map((addon, index) => (
              <motion.div key={index} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.1 }} className="bg-[#032636] border border-[#69d4ff] p-6 rounded-lg shadow-lg hover:shadow-xl">
                <addon.icon className="h-10 w-10 text-[#69d4ff] mb-4" />
                <h3 className="text-xl font-semibold text-white mb-2">{addon.title}</h3>
                <p className="text-[#a5c2cf]">{addon.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ROI Calculator */}
      <section className="py-20 bg-[#032636]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">Calculate Your ROI</h2>
            <p className="text-xl text-[#a5c2cf]">See how much our services can save and earn for your business</p>
          </div>
          <div className="bg-[#03070a] border border-[#69d4ff] p-8 rounded-lg">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
              <div className="bg-[#032636] border border-[#69d4ff] p-6 rounded-lg">
                <h3 className="text-xl font-semibold text-white mb-6 flex items-center"><DollarSign className="h-6 w-6 text-red-400 mr-2" />Cost of Missed Calls</h3>
                <div className="space-y-5">
                  <div><div className="flex justify-between mb-1"><label className="text-[#a5c2cf] text-sm">Average Job Value</label><span className="font-semibold text-white">${jobValue.toLocaleString()}</span></div><input type="range" min={100} max={5000} step={50} value={jobValue} onChange={e => setJobValue(Number(e.target.value))} className="w-full accent-[#69d4ff]" /><div className="flex justify-between text-xs text-[#a5c2cf] mt-1"><span>$100</span><span>$5,000</span></div></div>
                  <div><div className="flex justify-between mb-1"><label className="text-[#a5c2cf] text-sm">Missed Calls Per Week</label><span className="font-semibold text-white">{missedCalls}</span></div><input type="range" min={1} max={50} step={1} value={missedCalls} onChange={e => setMissedCalls(Number(e.target.value))} className="w-full accent-[#69d4ff]" /><div className="flex justify-between text-xs text-[#a5c2cf] mt-1"><span>1</span><span>50</span></div></div>
                  <div><div className="flex justify-between mb-1"><label className="text-[#a5c2cf] text-sm">Conversion Rate</label><span className="font-semibold text-white">{conversionRate}%</span></div><input type="range" min={5} max={80} step={5} value={conversionRate} onChange={e => setConversionRate(Number(e.target.value))} className="w-full accent-[#69d4ff]" /><div className="flex justify-between text-xs text-[#a5c2cf] mt-1"><span>5%</span><span>80%</span></div></div>
                  <div className="border-t border-[#69d4ff]/30 pt-4 flex justify-between text-lg font-bold"><span className="text-red-400">Monthly lost revenue:</span><span className="text-white">${monthlyLost.toLocaleString()}</span></div>
                </div>
              </div>
              <div className="bg-[#032636] border border-[#69d4ff] p-6 rounded-lg">
                <h3 className="text-xl font-semibold text-white mb-6 flex items-center"><CheckCircle className="h-6 w-6 text-[#69d4ff] mr-2" />24/7 Receptionist ROI</h3>
                <div className="space-y-5">
                  <div className="flex justify-between"><span className="text-[#a5c2cf]">Monthly service cost:</span><span className="font-semibold text-white">${serviceCost}</span></div>
                  <div className="flex justify-between"><span className="text-[#a5c2cf]">Calls captured:</span><span className="font-semibold text-white">95%</span></div>
                  <div className="flex justify-between"><span className="text-[#a5c2cf]">Additional revenue:</span><span className="font-semibold text-white">${additionalRevenue.toLocaleString()}</span></div>
                  <div className="border-t border-[#69d4ff]/30 pt-4 flex justify-between text-lg font-bold"><span className="text-white">Monthly profit:</span><span className="text-[#69d4ff]">${monthlyProfit.toLocaleString()}</span></div>
                </div>
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-[#69d4ff] mb-2">{roi.toLocaleString()}% ROI</div>
              <p className="text-[#a5c2cf] mb-6">Your 24/7 Receptionist pays for itself in the first week</p>
              <Link to="/book-demo" className="inline-flex items-center bg-gradient-to-r from-[#69d4ff] to-[#032636] text-white px-8 py-4 rounded-lg font-semibold text-lg hover:opacity-90 transition-all duration-200 shadow-lg hover:shadow-xl">Start Saving Money Today<ArrowRight className="ml-2 h-5 w-5" /></Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-[#69d4ff] to-[#032636]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to Transform Your Business?</h2>
          <p className="text-xl text-[#a5c2cf] mb-8">Book a demo to see exactly how our AI systems will work for your business</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/book-demo" className="inline-flex items-center bg-white text-[#032636] px-8 py-4 rounded-lg font-semibold text-lg hover:bg-[#a5c2cf] transition-colors duration-200 shadow-lg hover:shadow-xl">Book Your Demo<ArrowRight className="ml-2 h-5 w-5" /></Link>
            <Link to="/pricing" className="inline-flex items-center bg-transparent border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white hover:text-[#032636] transition-all duration-200">View All Plans</Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
