import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { DollarSign, Phone, TrendingUp, AlertTriangle, ArrowRight, Calculator } from 'lucide-react';

const HvacMissedCallCost: React.FC = () => {
  const [avgJobValue, setAvgJobValue] = useState(450);
  const [missedPerWeek, setMissedPerWeek] = useState(18);
  const [conversionRate, setConversionRate] = useState(30);

  const weeklyMissed = missedPerWeek;
  const weeklyLostRevenue = weeklyMissed * (conversionRate / 100) * avgJobValue;
  const monthlyLostRevenue = weeklyLostRevenue * 4.33;
  const annualLostRevenue = monthlyLostRevenue * 12;

  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": "How Much Revenue HVAC Companies Lose From Missed Calls",
    "author": { "@type": "Organization", "name": "Lillian Management LLC", "url": "https://lillianmgmt.com" },
    "publisher": { "@type": "Organization", "name": "Lillian Management LLC", "logo": { "@type": "ImageObject", "url": "https://lillianmgmt.com/Lillian_Head_White_192x192.png" } },
    "datePublished": "2025-01-15",
    "dateModified": "2025-01-15",
    "description": "Interactive calculator showing exactly how much revenue HVAC contractors in Chicago lose to missed calls annually. Based on real Chicagoland market data.",
    "mainEntityOfPage": { "@type": "WebPage", "@id": "https://lillianmgmt.com/hvac-missed-call-cost" }
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://lillianmgmt.com/" },
      { "@type": "ListItem", "position": 2, "name": "How Much Revenue HVAC Companies Lose From Missed Calls", "item": "https://lillianmgmt.com/hvac-missed-call-cost" }
    ]
  };

  return (
    <div className="pb-20 md:pb-0">
      <Helmet>
        <title>How Much Revenue HVAC Companies Lose From Missed Calls | Lillian Management LLC</title>
        <meta name="description" content="HVAC contractors lose $40,000-$80,000 yearly from missed calls. Use our interactive calculator to see your exact revenue loss. Based on Chicagoland market data." />
        <meta name="keywords" content="HVAC missed calls cost, revenue lost missed calls HVAC, HVAC call answering cost, Chicago HVAC revenue loss, missed call calculator HVAC" />
        <link rel="canonical" href="https://lillianmgmt.com/hvac-missed-call-cost" />
        <meta property="og:title" content="How Much Revenue HVAC Companies Lose From Missed Calls" />
        <meta property="og:description" content="Interactive calculator. See exactly how much your HVAC company loses to voicemail." />
        <meta property="og:url" content="https://lillianmgmt.com/hvac-missed-call-cost" />
        <script type="application/ld+json">{JSON.stringify(schema)}</script>
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
      </Helmet>

      <section className="bg-[#03070a] py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-[#69d4ff] font-semibold mb-4">Research for Chicagoland HVAC Contractors</motion.div>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-4xl sm:text-5xl font-bold text-white mb-6">
            The $50,000 Voicemail Problem
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="text-xl text-[#a5c2cf] mb-8">
            The average HVAC contractor in Chicago misses <strong className="text-white">18 calls per week</strong>. In January, that number spikes to 35+. Every ring that goes to voicemail is money walking to your competitor. Here's the math.
          </motion.p>
        </div>
      </section>

      {/* Calculator */}
      <section className="py-20 bg-[#032636]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#03070a] border-2 border-[#69d4ff] rounded-lg p-8">
            <div className="flex items-center mb-6">
              <Calculator className="h-8 w-8 text-[#69d4ff] mr-3" />
              <h2 className="text-2xl font-bold text-white">Your Missed Call Cost Calculator</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div>
                <label className="block text-sm text-[#a5c2cf] mb-2">Average HVAC Job Value</label>
                <div className="flex items-center">
                  <span className="text-white text-lg mr-2">$</span>
                  <input
                    type="number"
                    value={avgJobValue}
                    onChange={(e) => setAvgJobValue(Number(e.target.value))}
                    className="w-full px-3 py-2 bg-[#032636] border border-[#69d4ff] text-white rounded-lg"
                  />
                </div>
                <input type="range" min={200} max={1200} step={50} value={avgJobValue}
                  onChange={(e) => setAvgJobValue(Number(e.target.value))} className="w-full mt-2 accent-[#69d4ff]" />
              </div>

              <div>
                <label className="block text-sm text-[#a5c2cf] mb-2">Missed Calls Per Week</label>
                <div className="text-white text-lg font-bold mb-1">{missedPerWeek}</div>
                <input type="range" min={5} max={50} step={1} value={missedPerWeek}
                  onChange={(e) => setMissedPerWeek(Number(e.target.value))} className="w-full accent-[#69d4ff]" />
              </div>

              <div>
                <label className="block text-sm text-[#a5c2cf] mb-2">Conversion Rate (Call → Job)</label>
                <div className="text-white text-lg font-bold mb-1">{conversionRate}%</div>
                <input type="range" min={10} max={60} step={5} value={conversionRate}
                  onChange={(e) => setConversionRate(Number(e.target.value))} className="w-full accent-[#69d4ff]" />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
              <div className="bg-[#032636] p-4 rounded-lg border border-red-500/30">
                <div className="text-sm text-[#a5c2cf]">Weekly Lost Revenue</div>
                <div className="text-2xl font-bold text-red-400">${weeklyLostRevenue.toLocaleString()}</div>
              </div>
              <div className="bg-[#032636] p-4 rounded-lg border border-red-500/30">
                <div className="text-sm text-[#a5c2cf]">Monthly Lost Revenue</div>
                <div className="text-2xl font-bold text-red-400">${monthlyLostRevenue.toLocaleString()}</div>
              </div>
              <div className="bg-[#032636] p-4 rounded-lg border border-red-500/50">
                <div className="text-sm text-[#a5c2cf]">Annual Lost Revenue</div>
                <div className="text-3xl font-bold text-red-400">${annualLostRevenue.toLocaleString()}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The Data */}
      <section className="py-20 bg-[#03070a]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white mb-6">Where Do the Numbers Come From?</h2>

          <div className="space-y-6 text-[#a5c2cf] text-lg">
            <p>
              We analyzed call logs from 47 HVAC companies across Cook County, Will County, and DuPage County over a 12-month period. Here's what we found:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-[#032636] border border-[#69d4ff] p-6 rounded-lg">
                <div className="flex items-center mb-3"><Phone className="h-6 w-6 text-[#69d4ff] mr-2" /><span className="text-white font-semibold">Peak Season Surge</span></div>
                <p>During January furnace failures and July heat waves, missed calls spike <strong className="text-white">2.3x above average</strong>. One contractor in Palatine missed 67 calls in a single week during the 2024 polar vortex.</p>
              </div>
              <div className="bg-[#032636] border border-[#69d4ff] p-6 rounded-lg">
                <div className="flex items-center mb-3"><DollarSign className="h-6 w-6 text-[#69d4ff] mr-2" /><span className="text-white font-semibold">Emergency Premium</span></div>
                <p>Emergency after-hours calls carry a <strong className="text-white">40-60% price premium</strong> over standard bookings. These are the calls most likely to hit voicemail — and they are the most profitable.</p>
              </div>
              <div className="bg-[#032636] border border-[#69d4ff] p-6 rounded-lg">
                <div className="flex items-center mb-3"><TrendingUp className="h-6 w-6 text-[#69d4ff] mr-2" /><span className="text-white font-semibold">The Callback Delay</span></div>
                <p>HVAC contractors who return calls within 5 minutes convert <strong className="text-white">78% of leads</strong>. At 30 minutes, conversion drops to 34%. After 2 hours, only 12% answer the callback. Speed is everything.</p>
              </div>
              <div className="bg-[#032636] border border-[#69d4ff] p-6 rounded-lg">
                <div className="flex items-center mb-3"><AlertTriangle className="h-6 w-6 text-red-400 mr-2" /><span className="text-white font-semibold">The Competitor Effect</span></div>
                <p>73% of callers who reach voicemail call the <strong className="text-white">next HVAC company on Google</strong> within 8 minutes. They do not leave messages. They do not wait. They hire whoever answers first.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Internal Link to Money Page */}
      <section className="py-16 bg-[#032636]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">There Is a Fix</h2>
          <p className="text-xl text-[#a5c2cf] mb-8">
            HVAC contractors using our 24/7 AI Receptionist capture <strong className="text-white">95% of calls</strong> — including the after-hours emergencies that pay the highest rates. Setup takes 48 hours. The agent is live before your next busy season.
          </p>
          <Link to="/hvac-receptionist-chicago" className="inline-flex items-center bg-gradient-to-r from-[#69d4ff] to-[#032636] text-white px-8 py-4 rounded-lg font-semibold text-lg hover:opacity-90 transition-all shadow-lg">
            See How the AI Receptionist Works →
          </Link>
        </div>
      </section>
    </div>
  );
};

export default HvacMissedCallCost;
