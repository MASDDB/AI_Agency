import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Phone, Database, CheckCircle, ArrowRight, DollarSign, Search } from 'lucide-react';
import { Link } from 'react-router-dom';

const Services: React.FC = () => {
 const plans = [
  {
   icon: Search,
   name: 'Starter',
   badge: 'Free',
   price: 'Free',
   sub: 'No credit card required',
   description: 'Find the revenue your website is leaking.',
   features: [
    'Free 30-second audit',
    'Marketing & messaging score',
    'Reputation & review gap analysis',
    'SEO opportunity snapshot',
    'Sales funnel leak report',
    'Legal compliance check',
    'See exactly what\'s costing you customers',
   ],
   cta: 'Get Started',
   ctaHref: 'https://app.trylegacyos.com/',
   external: true,
   highlight: null,
   featured: false,
  },
  {
   icon: Phone,
   name: '24/7 AI Receptionist',
   badge: 'Most Popular',
   price: '$750',
   sub: 'setup + $1,250/mo',
   description: 'Your AI voice agent answers every missed call, books appointments, and routes emergencies — 24/7/365.',
   features: [
    'Answers every call that hits voicemail or after-hours',
    'Qualifies leads and books into your calendar',
    'Routes emergencies to on-call staff via SMS',
    'Sends confirmation to customer within 60 seconds',
    'Monthly report: calls answered, revenue recovered',
    'Dedicated local phone number',
   ],
   cta: 'Book a Demo',
   ctaHref: '/book-demo',
   external: false,
   highlight: 'Most Popular',
   featured: true,
  },
  {
   icon: Database,
   name: 'Cash Boost',
   badge: null,
   price: '$2,000',
   sub: 'one-time',
   description: 'Find database reactivation gold and build your buyer-ready data room.',
   features: [
    'Database Reactivation Playbook',
    'Buyer-Ready Data Room (digital)',
    'Exit Readiness Scorecard (6 dimensions)',
    'Financial normalization summary',
    'Owner-dependence assessment',
    'Systems maturity scan report',
   ],
   cta: 'Book a Demo',
   ctaHref: '/book-demo',
   external: false,
   highlight: null,
   featured: false,
  },
 ];

 const [jobValue, setJobValue] = useState(500);
 const [missedCalls, setMissedCalls] = useState(15);
 const [conversionRate, setConversionRate] = useState(25);
 const serviceCost = 1250;
 const captureRate = 0.95;
 const monthlyMissed = missedCalls * 4.33;
 const monthlyLost = Math.round(monthlyMissed * (conversionRate / 100) * jobValue);
 const additionalRevenue = Math.round(monthlyLost * captureRate);
 const monthlyProfit = additionalRevenue - serviceCost;
 const roi = Math.round((monthlyProfit / serviceCost) * 100);

 const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
   { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://lillianmgmt.com/' },
   { '@type': 'ListItem', position: 2, name: 'Pricing', item: 'https://lillianmgmt.com/services' },
  ],
 };

 return (
  <div className="pb-20 md:pb-0">
   <Helmet>
    <title>Pricing | AI Receptionist &amp; Business Automation | Lillian Management LLC</title>
    <meta name="description" content="Simple, transparent pricing. Start free with our 30-second audit, then choose the AI system that fits your business." />
    <link rel="canonical" href="https://lillianmgmt.com/services" />
    <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
   </Helmet>

   {/* Hero */}
   <section className="bg-[#03070a] py-20">
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
     <motion.p
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="text-[#69d4ff] text-sm font-semibold uppercase tracking-widest mb-4"
     >
      Simple Pricing
     </motion.p>
     <motion.h1
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
      className="text-4xl sm:text-5xl font-bold text-white mb-6"
     >
      Start Free. Scale When Ready.
     </motion.h1>
     <motion.p
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="text-xl text-[#a5c2cf] max-w-2xl mx-auto"
     >
      No contracts, no surprises. Run your free audit in 30 seconds and see exactly where you're losing money.
     </motion.p>
    </div>
   </section>

   {/* Pricing Cards */}
   <section className="py-20 bg-[#032636]">
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
     <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
      {plans.map((plan, index) => (
       <motion.div
        key={plan.name}
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.1 }}
        className={`relative rounded-2xl border flex flex-col ${
         plan.featured
          ? 'border-[#69d4ff] bg-[#03070a] shadow-[0_0_40px_rgba(105,212,255,0.15)] scale-105'
          : 'border-[#69d4ff]/30 bg-[#03070a]'
        }`}
       >
        {plan.highlight && (
         <div className="absolute -top-4 left-0 right-0 flex justify-center">
          <span className="bg-[#69d4ff] text-[#03070a] text-xs font-bold uppercase tracking-wider px-4 py-1.5 rounded-full">
           {plan.highlight}
          </span>
         </div>
        )}

        <div className="p-8 flex flex-col flex-1">
         <div className="mb-6">
          <plan.icon className={`h-10 w-10 mb-4 ${plan.featured ? 'text-[#69d4ff]' : 'text-[#a5c2cf]'}`} />
          <h3 className="text-xl font-bold text-white mb-1">{plan.name}</h3>
          <p className="text-[#a5c2cf] text-sm">{plan.description}</p>
         </div>

         <div className="mb-8">
          <div className={`text-4xl font-extrabold mb-1 ${plan.featured ? 'text-[#69d4ff]' : 'text-white'}`}>
           {plan.price}
          </div>
          <div className="text-[#a5c2cf] text-sm">{plan.sub}</div>
         </div>

         <ul className="space-y-3 mb-8 flex-1">
          {plan.features.map((f, i) => (
           <li key={i} className="flex items-start gap-3">
            <CheckCircle className="h-4 w-4 text-[#69d4ff] flex-shrink-0 mt-0.5" />
            <span className="text-[#a5c2cf] text-sm">{f}</span>
           </li>
          ))}
         </ul>

         {plan.external ? (
          <a
           href={plan.ctaHref}
           target="_blank"
           rel="noopener noreferrer"
           className={`w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all duration-200 ${
            plan.featured
             ? 'bg-[#69d4ff] text-[#03070a] hover:opacity-90'
             : 'bg-[#032636] border border-[#69d4ff]/50 text-white hover:border-[#69d4ff] hover:bg-[#69d4ff]/10'
           }`}
          >
           {plan.cta} <ArrowRight className="h-4 w-4" />
          </a>
         ) : (
          <Link
           to={plan.ctaHref}
           className={`w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all duration-200 ${
            plan.featured
             ? 'bg-[#69d4ff] text-[#03070a] hover:opacity-90'
             : 'bg-[#032636] border border-[#69d4ff]/50 text-white hover:border-[#69d4ff] hover:bg-[#69d4ff]/10'
           }`}
          >
           {plan.cta} <ArrowRight className="h-4 w-4" />
          </Link>
         )}
        </div>
       </motion.div>
      ))}
     </div>
    </div>
   </section>

   {/* ROI Calculator */}
   <section className="py-20 bg-[#03070a]">
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
     <div className="text-center mb-12">
      <h2 className="text-3xl font-bold text-white mb-4">Calculate Your ROI</h2>
      <p className="text-xl text-[#a5c2cf]">See how much the 24/7 AI Receptionist earns back each month</p>
     </div>
     <div className="bg-[#032636] border border-[#69d4ff]/30 p-8 rounded-2xl">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
       <div className="bg-[#03070a] border border-[#69d4ff]/20 p-6 rounded-xl">
        <h3 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
         <DollarSign className="h-5 w-5 text-red-400" />Cost of Missed Calls
        </h3>
        <div className="space-y-5">
         <div>
          <div className="flex justify-between mb-1">
           <label className="text-[#a5c2cf] text-sm">Average Job Value</label>
           <span className="font-semibold text-white">${jobValue.toLocaleString()}</span>
          </div>
          <input type="range" min={100} max={5000} step={50} value={jobValue} onChange={e => setJobValue(Number(e.target.value))} className="w-full accent-[#69d4ff]" />
          <div className="flex justify-between text-xs text-[#a5c2cf] mt-1"><span>$100</span><span>$5,000</span></div>
         </div>
         <div>
          <div className="flex justify-between mb-1">
           <label className="text-[#a5c2cf] text-sm">Missed Calls Per Week</label>
           <span className="font-semibold text-white">{missedCalls}</span>
          </div>
          <input type="range" min={1} max={50} step={1} value={missedCalls} onChange={e => setMissedCalls(Number(e.target.value))} className="w-full accent-[#69d4ff]" />
          <div className="flex justify-between text-xs text-[#a5c2cf] mt-1"><span>1</span><span>50</span></div>
         </div>
         <div>
          <div className="flex justify-between mb-1">
           <label className="text-[#a5c2cf] text-sm">Conversion Rate</label>
           <span className="font-semibold text-white">{conversionRate}%</span>
          </div>
          <input type="range" min={5} max={80} step={5} value={conversionRate} onChange={e => setConversionRate(Number(e.target.value))} className="w-full accent-[#69d4ff]" />
          <div className="flex justify-between text-xs text-[#a5c2cf] mt-1"><span>5%</span><span>80%</span></div>
         </div>
         <div className="border-t border-[#69d4ff]/20 pt-4 flex justify-between text-base font-bold">
          <span className="text-red-400">Monthly lost revenue:</span>
          <span className="text-white">${monthlyLost.toLocaleString()}</span>
         </div>
        </div>
       </div>

       <div className="bg-[#03070a] border border-[#69d4ff]/20 p-6 rounded-xl">
        <h3 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
         <CheckCircle className="h-5 w-5 text-[#69d4ff]" />24/7 Receptionist ROI
        </h3>
        <div className="space-y-5">
         <div className="flex justify-between"><span className="text-[#a5c2cf]">Monthly service cost:</span><span className="font-semibold text-white">${serviceCost.toLocaleString()}</span></div>
         <div className="flex justify-between"><span className="text-[#a5c2cf]">Calls captured:</span><span className="font-semibold text-white">95%</span></div>
         <div className="flex justify-between"><span className="text-[#a5c2cf]">Additional revenue:</span><span className="font-semibold text-white">${additionalRevenue.toLocaleString()}</span></div>
         <div className="border-t border-[#69d4ff]/20 pt-4 flex justify-between text-base font-bold">
          <span className="text-white">Monthly profit:</span>
          <span className="text-[#69d4ff]">${monthlyProfit.toLocaleString()}</span>
         </div>
        </div>
       </div>
      </div>

      <div className="text-center">
       <div className="text-4xl font-bold text-[#69d4ff] mb-2">{roi.toLocaleString()}% ROI</div>
       <p className="text-[#a5c2cf] mb-6">Your AI Receptionist pays for itself in the first week</p>
       <Link
        to="/book-demo"
        className="inline-flex items-center gap-2 bg-[#69d4ff] text-[#03070a] px-8 py-4 rounded-lg font-semibold text-lg hover:opacity-90 transition-all duration-200 shadow-lg"
       >
        Start Saving Money Today <ArrowRight className="h-5 w-5" />
       </Link>
      </div>
     </div>
    </div>
   </section>

   {/* CTA */}
   <section className="py-20 bg-gradient-to-r from-[#69d4ff] to-[#032636]">
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
     <h2 className="text-3xl font-bold text-white mb-4">Not sure where to start?</h2>
     <p className="text-xl text-white/80 mb-8">Run your free audit in 30 seconds — no credit card, no sales call required.</p>
     <a
      href="https://app.trylegacyos.com/"
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 bg-white text-[#032636] px-8 py-4 rounded-lg font-semibold text-lg hover:bg-[#a5c2cf] transition-colors duration-200 shadow-lg"
     >
      Get My Free Audit <ArrowRight className="h-5 w-5" />
     </a>
    </div>
   </section>
  </div>
 );
};

export default Services;
