import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Phone, Database, CheckCircle, ArrowRight, DollarSign, Search } from 'lucide-react';
import { Link } from 'react-router-dom';

const Services: React.FC = () => {
 const plans = [
  {
   icon: Search,
   name: 'Hidden Profit Check-Up',
   badge: 'Free',
   price: 'Free',
   sub: 'No credit card required',
   description: 'Find what the business is already losing, with the assumptions shown.',
   features: [
    'Scored assessment, goal-routed',
    'Report the owner keeps',
    'Modelled range, labelled an estimate',
    'Free 15-minute review with Derrick',
    'No obligation at any point',
    'Paid work starts only after the review',
   ],
   cta: 'Check for Hidden Profits',
   ctaHref: '/hidden-profit',
   external: false,
   highlight: null,
   featured: false,
  },
  {
   icon: Phone,
   name: 'Speed-to-Customer',
   badge: 'Start here',
   price: '$297',
   sub: 'per month · 100 callbacks included',
   description: 'Every new customer request called back within about a minute, with a record of what happened.',
   features: [
    'AI callback in about a minute',
    '100 callbacks a month included',
    '$2.50 per additional callback',
    'Done-for-you $497/mo with a custom script',
    'Forms, Meta and TikTok inquiries supported',
    'Optional $199 setup, waived on annual',
   ],
   cta: 'Book a Demo',
   ctaHref: '/book-demo',
   external: false,
   highlight: 'Start here',
   featured: true,
  },
  {
   icon: Database,
   name: 'After-Hours Call Coverage',
   badge: null,
   price: '$497',
   sub: 'per month and up',
   description: 'The phone answered when the office is closed, and the job booked.',
   features: [
    'After-hours only: $497/mo, 300 AI minutes',
    'After-hours + overflow: $897/mo, 700 minutes',
    'Always-on reception: $1,250/mo, 1,200 minutes',
    '$750 one-time setup, waived on annual',
    'Books appointments, takes messages, transfers',
    'Extra minutes billed at the plan rate',
   ],
   cta: 'See coverage plans',
   ctaHref: '/hvac-receptionist-chicago',
   external: false,
   highlight: null,
   featured: false,
  },
 ];

 const [jobValue, setJobValue] = useState(500);
 const [missedCalls, setMissedCalls] = useState(15);
 const [conversionRate, setConversionRate] = useState(25);
 const monthlyMissed = missedCalls * 4.33;
 const monthlyLost = Math.round(monthlyMissed * (conversionRate / 100) * jobValue);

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
    <title>Pricing | Call Answering Coverage &amp; Business Recovery | Lillian Management LLC</title>
    <meta name="description" content="Simple, transparent pricing. Start free with our 30-second audit, then choose the follow-up system that fits your business." />
    <link rel="canonical" href="https://lillianmgmt.com/services" />
    <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
   </Helmet>

   {/* Hero */}
   <section className="bg-page py-20">
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
     <motion.p
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="text-accent text-sm font-semibold  mb-4"
     >
      Simple Pricing
     </motion.p>
     <motion.h1
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
      className="text-4xl sm:text-5xl font-bold text-ink mb-6"
     >
      Start Free. Scale When Ready.
     </motion.h1>
     <motion.p
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="text-xl text-ink-soft max-w-2xl mx-auto"
     >
      No contracts, no surprises. Run your free audit in 30 seconds and see exactly where you're losing money.
     </motion.p>
    </div>
   </section>

   {/* Pricing Cards */}
   <section className="py-20 bg-surface">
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
          ? 'border-accent bg-page shadow-[0_0_40px_rgba(105,212,255,0.15)] scale-105'
          : 'border-accent/30 bg-page'
        }`}
       >
        {plan.highlight && (
         <div className="absolute -top-4 left-0 right-0 flex justify-center">
          <span className="bg-accent text-page text-xs font-bold uppercase tracking-wider px-4 py-1.5 rounded-full">
           {plan.highlight}
          </span>
         </div>
        )}

        <div className="p-8 flex flex-col flex-1">
         <div className="mb-6">
          <plan.icon className={`h-10 w-10 mb-4 ${plan.featured ? 'text-accent' : 'text-ink-soft'}`} />
          <h3 className="text-xl font-bold text-ink mb-1">{plan.name}</h3>
          <p className="text-ink-soft text-sm">{plan.description}</p>
         </div>

         <div className="mb-8">
          <div className={`text-4xl font-extrabold mb-1 ${plan.featured ? 'text-accent' : 'text-ink'}`}>
           {plan.price}
          </div>
          <div className="text-ink-soft text-sm">{plan.sub}</div>
         </div>

         <ul className="space-y-3 mb-8 flex-1">
          {plan.features.map((f, i) => (
           <li key={i} className="flex items-start gap-3">
            <CheckCircle className="h-4 w-4 text-accent flex-shrink-0 mt-0.5" />
            <span className="text-ink-soft text-sm">{f}</span>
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
             ? 'bg-accent text-page hover:opacity-90'
             : 'bg-surface border border-accent/50 text-ink hover:border-accent hover:bg-accent/10'
           }`}
          >
           {plan.cta} <ArrowRight className="h-4 w-4" />
          </a>
         ) : (
          <Link
           to={plan.ctaHref}
           className={`w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all duration-200 ${
            plan.featured
             ? 'bg-accent text-page hover:opacity-90'
             : 'bg-surface border border-accent/50 text-ink hover:border-accent hover:bg-accent/10'
           }`}
          >
           {plan.cta} <ArrowRight className="h-4 w-4" />
          </Link>
         )}
        </div>
       </motion.div>
      ))}
     </div>

     {/* Recovery Sprint — one-time engagement */}
     <div className="mt-12 rounded-2xl border border-accent/30 bg-page p-8 md:flex md:items-center md:justify-between gap-8">
      <div>
       <h3 className="text-xl font-bold text-ink mb-2">Recovery Sprint — $3,500, one mission</h3>
       <p className="text-ink-soft text-sm max-w-2xl">
        A baseline taken before we start, one recovery executed inside your systems, and a verified win
        or an honest non-win. Starts only after the free review.
       </p>
      </div>
      <Link to="/hidden-profit" className="mt-6 md:mt-0 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-semibold bg-accent text-page hover:opacity-90 whitespace-nowrap">
       Take the Check-Up <ArrowRight className="h-4 w-4" />
      </Link>
     </div>
    </div>
   </section>

   {/* ROI Calculator */}
   <section className="py-20 bg-page">
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
     <div className="text-center mb-12">
      <h2 className="text-3xl font-bold text-ink mb-4">Calculate Your ROI</h2>
      <p className="text-xl text-ink-soft">See how much the After-Hours Call Coverage earns back each month</p>
     </div>
     <div className="bg-surface border border-accent/30 p-8 rounded-2xl">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
       <div className="bg-page border border-accent/20 p-6 rounded-xl">
        <h3 className="text-lg font-semibold text-ink mb-6 flex items-center gap-2">
         <DollarSign className="h-5 w-5 text-red-400" />Cost of Missed Calls
        </h3>
        <div className="space-y-5">
         <div>
          <div className="flex justify-between mb-1">
           <label className="text-ink-soft text-sm">Average Job Value</label>
           <span className="font-semibold text-ink">${jobValue.toLocaleString()}</span>
          </div>
          <input type="range" min={100} max={5000} step={50} value={jobValue} onChange={e => setJobValue(Number(e.target.value))} className="w-full accent-accent" />
          <div className="flex justify-between text-xs text-ink-soft mt-1"><span>$100</span><span>$5,000</span></div>
         </div>
         <div>
          <div className="flex justify-between mb-1">
           <label className="text-ink-soft text-sm">Missed Calls Per Week</label>
           <span className="font-semibold text-ink">{missedCalls}</span>
          </div>
          <input type="range" min={1} max={50} step={1} value={missedCalls} onChange={e => setMissedCalls(Number(e.target.value))} className="w-full accent-accent" />
          <div className="flex justify-between text-xs text-ink-soft mt-1"><span>1</span><span>50</span></div>
         </div>
         <div>
          <div className="flex justify-between mb-1">
           <label className="text-ink-soft text-sm">Conversion Rate</label>
           <span className="font-semibold text-ink">{conversionRate}%</span>
          </div>
          <input type="range" min={5} max={80} step={5} value={conversionRate} onChange={e => setConversionRate(Number(e.target.value))} className="w-full accent-accent" />
          <div className="flex justify-between text-xs text-ink-soft mt-1"><span>5%</span><span>80%</span></div>
         </div>
         <div className="border-t border-accent/20 pt-4 flex justify-between text-base font-bold">
          <span className="text-red-400">Monthly lost revenue:</span>
          <span className="text-ink">${monthlyLost.toLocaleString()}</span>
         </div>
        </div>
       </div>

       <div className="bg-page border border-accent/20 p-6 rounded-xl">
        <h3 className="text-lg font-semibold text-ink mb-6 flex items-center gap-2">
         <CheckCircle className="h-5 w-5 text-accent" /> The Cost of Inaction
        </h3>
        <div className="space-y-5">
         <div className="flex justify-between"><span className="text-ink-soft">Missed calls per month:</span><span className="font-semibold text-ink">{Math.round(monthlyMissed)}</span></div>
         <div className="flex justify-between"><span className="text-ink-soft">Revenue lost per month:</span><span className="font-semibold text-ink">${monthlyLost.toLocaleString()}</span></div>
         <div className="flex justify-between"><span className="text-ink-soft">Revenue lost per year:</span><span className="font-semibold text-red-400">${(monthlyLost * 12).toLocaleString()}</span></div>
         <div className="border-t border-accent/20 pt-4 text-sm text-ink-soft">
          Every week you wait, you lose another ${Math.round(monthlyLost / 4).toLocaleString()} in hidden profit.
         </div>
        </div>
       </div>
      </div>

      <div className="text-center">
       <div className="text-4xl font-bold text-accent mb-2">${(monthlyLost * 12).toLocaleString()}/yr</div>
       <p className="text-ink-soft mb-6">That's how much profit is hiding in your business right now</p>
       <Link
        to="/book-demo"
        className="inline-flex items-center gap-2 bg-accent text-page px-8 py-4 rounded-lg font-semibold text-lg hover:opacity-90 transition-all duration-200 shadow-lg"
       >
        Book a Demo <ArrowRight className="h-5 w-5" />
       </Link>
      </div>
     </div>
    </div>
   </section>

   {/* CTA */}
   <section className="cta-band py-20">
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
     <h2 className="text-3xl font-bold text-ink mb-4">Not sure where to start?</h2>
     <p className="text-xl text-ink/80 mb-8">Take the free 2-minute Hidden Profit Scorecard. No credit card, no sales call required.</p>
     <Link
      to="/hidden-profit"
      className="inline-flex items-center gap-2 bg-raise text-ink px-8 py-4 rounded-lg font-semibold text-lg hover:bg-accent hover:text-accent-ink transition-colors duration-200 shadow-lg"
     >
      Check for Hidden Profits <ArrowRight className="h-5 w-5" />
     </Link>
    </div>
   </section>
  </div>
 );
};

export default Services;
