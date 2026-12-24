import React, { useState } from 'react';
import RouteMetadata from '../components/RouteMetadata';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { CheckCircle, ArrowRight, DollarSign } from 'lucide-react';
import { Link } from 'react-router-dom';
import { OFFERS, offerById, type Offer } from '../lib/offerRouting';

// Every price on this page comes from the ratified ladder (C27) through
// src/lib/offerRouting.ts. A number typed into this file would be a second
// source of truth and would drift from what the assessment routes to — the
// exact defect the decision closed. Never hardcode a price here.

const OfferCard: React.FC<{ offer: Offer; featured?: boolean; index: number }> = ({ offer, featured, index }) => (
  <motion.div
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ delay: index * 0.06 }}
    className={`relative rounded-2xl border flex flex-col ${
      featured ? 'border-accent bg-page shadow-[0_0_40px_rgba(105,212,255,0.15)]' : 'border-accent/30 bg-page'
    }`}
  >
    <div className="p-8 flex flex-col flex-1">
      <div className="mb-6">
        <h3 className="text-xl font-bold text-ink mb-1">{offer.name}</h3>
        <p className="text-ink-soft text-sm">{offer.publicBlurb}</p>
      </div>

      <div className="mb-6">
        <div className={`text-3xl font-extrabold ${featured ? 'text-accent' : 'text-ink'}`}>
          {offer.priceLabel}
        </div>
      </div>

      <ul className="space-y-3 mb-8 flex-1">
        {offer.publicBullets.map((f, i) => (
          <li key={i} className="flex items-start gap-3">
            <CheckCircle className="h-4 w-4 text-accent flex-shrink-0 mt-0.5" />
            <span className="text-ink-soft text-sm">{f}</span>
          </li>
        ))}
      </ul>

      <Link
        to="/hidden-profit"
        className={`inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-semibold transition-colors ${
          featured ? 'bg-accent text-page hover:opacity-90' : 'border border-accent/40 text-ink hover:bg-accent hover:text-page'
        }`}
      >
        {offer.track === 'front_door' ? 'Take the Check-Up' : 'Start with the Check-Up'}
        <ArrowRight className="h-4 w-4" />
      </Link>
    </div>
  </motion.div>
);

const Services: React.FC = () => {
 const checkup = offerById('checkup');
 const recoveryTrack = OFFERS.filter((o) => o.track === 'recovery');
 const freedomTrack = OFFERS.filter((o) => o.track === 'freedom');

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

    <RouteMetadata
    title="Pricing | What Recovery Costs | Lillian Management"
    description="One published price list. A free check-up routes a business to the one recovery that fits its numbers, then the review confirms it."
    robots="index, follow"
    />   <Helmet>
    <title>Pricing | One Ladder, No Surprises | Lillian Management LLC</title>
    <meta name="description" content="Simple, published pricing for service businesses. Start free with the Hidden Profit Check-Up, then buy only the recovery the numbers point at." />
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
      Start Free. Buy Only What Fits.
     </motion.h1>
     <motion.p
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="text-xl text-ink-soft max-w-2xl mx-auto"
     >
      One price list, published in full. A business is never offered a menu — the free check-up points at the one
      step its own numbers call for, and the review confirms it before anything is bought.
     </motion.p>
    </div>
   </section>

   {/* Front door */}
   <section className="pb-12 bg-page">
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
     <div className="rounded-2xl border border-accent/30 bg-surface p-8 md:flex md:items-center md:justify-between gap-8">
      <div>
       <div className="text-accent text-xs font-bold uppercase tracking-wider mb-2">Start here · free</div>
       <h2 className="text-2xl font-bold text-ink mb-2">{checkup.name}</h2>
       <p className="text-ink-soft text-sm max-w-2xl">{checkup.publicBlurb}</p>
       <p className="text-ink-soft text-sm mt-2">
        Every figure on the report is a model built from your answers, with the assumptions printed beside it.
        Nothing is claimed as measured until we have measured it.
       </p>
      </div>
      <Link
       to="/hidden-profit"
       className="mt-6 md:mt-0 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-semibold bg-accent text-page hover:opacity-90 whitespace-nowrap"
      >
       Take the Check-Up <ArrowRight className="h-4 w-4" />
      </Link>
     </div>
    </div>
   </section>

   {/* Recovery track */}
   <section className="py-16 bg-surface">
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
     <div className="max-w-3xl mb-10">
      <h2 className="text-3xl font-bold text-ink mb-3">The recovery track</h2>
      <p className="text-ink-soft">
       Find what is leaking, fix the largest one, then keep it fixed. Each rung is bought only when the check-up
       points at it — the build comes before the retainer, because a system nobody has built cannot be maintained.
      </p>
     </div>
     <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-start">
      {recoveryTrack.map((offer, index) => (
       <OfferCard key={offer.id} offer={offer} index={index} featured={offer.id === 'sprint'} />
      ))}
     </div>
    </div>
   </section>

   {/* Freedom track */}
   <section className="py-16 bg-page">
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
     <div className="max-w-3xl mb-10">
      <h2 className="text-3xl font-bold text-ink mb-3">The freedom track</h2>
      <p className="text-ink-soft">
       For an owner who wants the business to depend on them less, and to be worth more to someone else. Same idea:
       the check-up measures where the business still runs through you, and the review decides what, if anything,
       is worth changing.
      </p>
     </div>
     <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
      {freedomTrack.map((offer, index) => (
       <OfferCard key={offer.id} offer={offer} index={index} />
      ))}
     </div>
    </div>
   </section>

   {/* How the price list works */}
   <section className="pb-16 bg-page">
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
     <div className="rounded-2xl border border-accent/20 bg-surface p-8">
      <h2 className="text-xl font-bold text-ink mb-3">How to read this page</h2>
      <ul className="space-y-3">
       {[
        'Nothing here is bought from this page. The check-up is free, and it ends with one recommendation, not a choice of ten.',
        'One rung fires per business. The ladder is a sequence: the recovery comes first, the monthly system keeps it working.',
        'A business that scores healthy is told there is nothing to buy. That answer is available, and it is given.',
        'Monthly figures run month to month. The Sprint and the Accelerator are fixed-price engagements with a start and an end.',
       ].map((line, i) => (
        <li key={i} className="flex items-start gap-3">
         <CheckCircle className="h-4 w-4 text-accent flex-shrink-0 mt-0.5" />
         <span className="text-ink-soft text-sm">{line}</span>
        </li>
       ))}
      </ul>
     </div>
    </div>
   </section>

   {/* ROI Calculator */}
   <section className="py-20 bg-page">
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
     <div className="text-center mb-12">
      <h2 className="text-3xl font-bold text-ink mb-4">Calculate Your ROI</h2>
      <p className="text-xl text-ink-soft">See what unanswered calls cost you each month</p>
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
       <p className="text-ink-soft mb-2">That is what unanswered calls could be costing you</p>
       <p className="text-ink-soft text-xs mb-6">
        A calculator, not a measurement. Your own numbers replace it inside the check-up.
       </p>
       <Link
        to="/hidden-profit"
        className="inline-flex items-center gap-2 bg-accent text-page px-8 py-4 rounded-lg font-semibold text-lg hover:opacity-90 transition-all duration-200 shadow-lg"
       >
        Check for Hidden Profits <ArrowRight className="h-5 w-5" />
       </Link>
      </div>
     </div>
    </div>
   </section>

   {/* CTA */}
   <section className="cta-band py-20">
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
     <h2 className="text-3xl font-bold text-ink mb-4">Not sure where to start?</h2>
     <p className="text-xl text-ink/80 mb-8">The check-up is free, takes a few minutes, and ends with one recommendation you are free to disagree with.</p>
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
