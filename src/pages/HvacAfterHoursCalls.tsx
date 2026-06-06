import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Phone, Moon, Sun, DollarSign, Clock, AlertTriangle, TrendingUp, ArrowRight, CheckCircle, XCircle } from 'lucide-react';

const HvacAfterHoursCalls: React.FC = () => {
  const stats = [
    { icon: Moon, number: '68%', label: 'of emergency HVAC calls happen after 6 PM', color: '#69d4ff' },
    { icon: DollarSign, number: '1.8x', label: 'Emergency rate multiplier over standard service', color: '#27ae60' },
    { icon: XCircle, number: '89%', label: 'After-hours calls that hit voicemail go unanswered', color: '#e74c3c' },
    { icon: Clock, number: '2 min', label: 'Average hold time before AI answers', color: '#f39c12' },
  ];

  const hourBreakdown = [
    { time: '5 AM \u2013 8 AM', desc: 'Furnace failures overnight are discovered at wake-up. These are FULL SYSTEM replacements, not repairs.', value: '$4,500\u2013$8,000', icon: Moon },
    { time: '8 AM \u2013 5 PM', desc: 'Routine maintenance calls. Lower urgency. Scheduled appointments. Standard pricing.', value: '$180\u2013$450', icon: Sun },
    { time: '5 PM \u2013 10 PM', desc: 'First wave after work. No heat after dark, no AC in 90\u00b0 house. Emergency rates apply.', value: '$600\u2013$1,200', icon: Moon },
    { time: '10 PM \u2013 3 AM', desc: 'True emergencies. Pipe freezes. Pump failures. These callers need immediate dispatch.', value: '$800\u2013$2,500+', icon: AlertTriangle },
    { time: '3 AM \u2013 5 AM', desc: 'Silent killer period. Compounding damage while homeowner and competitors sleep.', value: 'Unlimited compounding', icon: Moon },
  ];

  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": "After-Hours HVAC Call Answering for Contractors: Why 68% of Your Most Profitable Calls Happen At Night",
    "author": { "@type": "Organization", "name": "Lillian Management LLC", "url": "https://lillianmgmt.com" },
    "publisher": { "@type": "Organization", "name": "Lillian Management LLC", "logo": { "@type": "ImageObject", "url": "https://lillianmgmt.com/Lillian_Head_White_192x192.png" } },
    "datePublished": "2025-01-25",
    "dateModified": "2025-01-25",
    "description": "68% of emergency HVAC calls happen after 6 PM. After-hours calls pay emergency rates (1.5-2x standard). AI receptionist captures every overnight call that would otherwise go to voicemail.",
    "mainEntityOfPage": { "@type": "WebPage", "@id": "https://lillianmgmt.com/hvac-after-hours-calls" }
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      { "@type": "Question", "name": "Why do 68% of HVAC emergency calls happen after hours?", "acceptedAnswer": { "@type": "Answer", "text": "HVAC emergencies compound overnight. A furnace struggling at 4 PM is completely out by 10 PM. A weak AC during the afternoon becomes an unbearable home by 8 PM. By the time a homeowner is freezing or sweating enough to call, your office is closed." } },
      { "@type": "Question", "name": "Does the AI receptionist charge more for after-hours calls?", "acceptedAnswer": { "@type": "Answer", "text": "No. The flat $1,250/mo rate includes unlimited 24/7/365 call answering. Unlike traditional answering services, there are no after-hours surcharges, no weekend premiums, and no per-minute overages." } },
      { "@type": "Question", "name": "How does the AI handle a call at 2 AM?", "acceptedAnswer": { "@type": "Answer", "text": "The AI identifies emergency keywords, qualifies the exact issue (furnace out, AC failure, frozen pipes), and routes directly to the on-call technician via SMS with full customer details. The technician sees the message before the customer hangs up." } },
      { "@type": "Question", "name": "Will the AI wake me up for routine calls?", "acceptedAnswer": { "@type": "Answer", "text": "No. The AI triages every call against pre-configured rules. True emergencies route to your on-call cell. Routine calls (maintenance scheduling, billing questions) are logged for your morning report. You sleep. The AI works." } }
    ]
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://lillianmgmt.com/" },
      { "@type": "ListItem", "position": 2, "name": "After-Hours HVAC Call Answering", "item": "https://lillianmgmt.com/hvac-after-hours-calls" }
    ]
  };

  return (
    <div className="pb-20 md:pb-0">
      <Helmet>
        <title>After-Hours HVAC Call Answering for Contractors | Lillian Management LLC</title>
        <meta name="description" content="68% of emergency HVAC calls happen after 6 PM. After-hours calls pay 1.5-2x emergency rates. Our AI receptionist answers every overnight call, routes emergencies, and books appointments 24/7." />
        <meta name="keywords" content="after hours HVAC call answering, emergency HVAC answering service, 24/7 HVAC call answering, HVAC after hours calls, overnight HVAC call answering, HVAC emergency calls Chicago" />
        <link rel="canonical" href="https://lillianmgmt.com/hvac-after-hours-calls" />
        <meta property="og:title" content="After-Hours HVAC Call Answering for Contractors" />
        <meta property="og:description" content="Why 68% of your most profitable HVAC calls happen at night \u2014 and how to answer them." />
        <meta property="og:url" content="https://lillianmgmt.com/hvac-after-hours-calls" />
        <script type="application/ld+json">{JSON.stringify(schema)}</script>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
      </Helmet>

      <section className="bg-[#03070a] py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-[#69d4ff] font-semibold mb-4">24/7 HVAC Emergency Call Response</motion.div>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-4xl sm:text-5xl font-bold text-white mb-6">
            The 2 AM Problem
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="text-xl text-[#a5c2cf] mb-8">
            <strong className="text-white">68% of emergency HVAC calls</strong> in Chicagoland happen between 6 PM and 8 AM. These calls carry emergency rates \u2014 <strong className="text-white">1.5 to 2 times your standard pricing</strong>. But your customers reach voicemail. Your competitor answers with AI. And the $800 job walks away forever.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/book-demo" className="inline-flex items-center bg-gradient-to-r from-[#69d4ff] to-[#032636] text-white px-8 py-4 rounded-lg font-semibold text-lg hover:opacity-90 transition-all shadow-lg">
              <Phone className="mr-2 h-5 w-5" />Book 24/7 Demo
            </Link>
            <a href="tel:888-725-8040" className="inline-flex items-center bg-transparent border-2 border-[#69d4ff] text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-[#69d4ff] hover:text-[#03070a] transition-all">
              <Clock className="mr-2 h-5 w-5" />(888) 725-8040
            </a>
          </motion.div>
        </div>
      </section>

      <section className="py-12 bg-[#032636] border-b border-[#03070a]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((s, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
                <s.icon className="h-8 w-8 mx-auto mb-2" style={{ color: s.color }} />
                <div className="text-3xl font-bold text-white">{s.number}</div>
                <div className="text-[#a5c2cf] text-sm">{s.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#03070a]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white mb-4 text-center">The Real Value of Emergency Hours</h2>
          <p className="text-lg text-[#a5c2cf] mb-8 text-center">
            Not all HVAC calls pay the same. After-hours emergency calls command premium rates. Here is what one 24-hour cycle looks like for a typical Chicagoland HVAC contractor.
          </p>
          <div className="space-y-4">
            {hourBreakdown.map((slot, i) => (
              <motion.div key={i} initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }} whileInView={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }}
                className={`bg-[#032636] border border-[#69d4ff]/40 p-5 rounded-lg flex flex-col md:flex-row md:items-center gap-4 ${
                  i % 2 !== 0 ? 'border-l-4 border-l-[#69d4ff]' : ''
                }`}
              >
                <div className="flex items-center gap-3 md:w-48 flex-shrink-0">
                  <slot.icon className="h-5 w-5 text-[#69d4ff]" />
                  <span className="text-[#69d4ff] font-semibold">{slot.time}</span>
                </div>
                <div className="flex-1 text-[#a5c2cf]">{slot.desc}</div>
                <div className="md:w-56 flex-shrink-0 text-right">
                  <div className="text-white font-bold">{slot.value}</div>
                  <div className="text-xs text-[#a5c2cf]">job value range</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#032636]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">The After-Hours Revenue Equation</h2>
          <div className="bg-[#03070a] border border-[#69d4ff] rounded-lg p-8 inline-block w-full max-w-lg mb-4">
            <div className="text-[#a5c2cf] text-sm mb-2">Average overnight missed calls per week</div>
            <div className="text-2xl font-bold text-white">12 calls</div>
            <div className="text-[#a5c2cf] text-xs">(6 PM \u2013 8 AM, Jan\u2013Mar peak)</div>
          </div>
          <p className="text-xl text-[#a5c2cf]">
            \u00d7 35% conversion \u00d7 $950 avg emergency rate = <strong className="text-white">$3,990/week</strong> lost to voicemail. <strong className="text-white">$20,748/month.</strong>
          </p>
        </div>
      </section>

      <section className="py-20 bg-[#03070a]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white mb-8 text-center">How the AI Handles Your 2 AM Call</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { step: '1', title: 'First Ring', desc: 'The AI answers before the customer hangs up. No hold. No voicemail. Human voice. Immediate "This is Lillian from [Your Company Name]. What is the issue you are dealing with?"' },
              { step: '2', title: 'Emergency Triage', desc: '"Furnace" \u2192 "Heat. Can you hear the unit running? Is the thermostat lit?" Three diagnostic questions qualify the severity. A true emergency is escalated. A slow leak gets scheduled for morning.' },
              { step: '3', title: 'Instant Dispatch', desc: 'If true emergency: SMS + phone alert to your on-call technician within 10 seconds. Message includes customer name, address, phone, issue summary, and photo-ready notes.' },
            ].map((s, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.15 }} className="bg-[#032636] border border-[#69d4ff] p-6 rounded-lg">
                <div className="text-3xl font-bold text-[#69d4ff] mb-2">{s.step}</div>
                <div className="text-lg font-semibold text-white mb-2">{s.title}</div>
                <p className="text-[#a5c2cf]">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#032636]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white mb-4 text-center">Sleep Through It</h2>
          <p className="text-lg text-[#a5c2cf] mb-8 text-center">
            With a traditional answering service, you wake up to a column of vague messages. With the AI receptionist, you wake up to booked appointments.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-[#03070a] border border-red-500/30 p-6 rounded-lg">
              <div className="flex items-center mb-3"><XCircle className="h-5 w-5 text-red-400 mr-2" /><span className="text-white font-semibold">Traditional Answering Service (2 AM)</span></div>
              <div className="text-[#a5c2cf] text-sm space-y-1">
                <p>"Ms. Johnson called about heat. Please call back."</p>
                <p>Time: 2:14 AM. Urgency: Unknown. Your action: Wake up. Call back. Hope she answers.</p>
                <div className="text-red-400 font-bold mt-3">You lose the sleep. And maybe the job.</div>
              </div>
            </div>
            <div className="bg-[#03070a] border border-green-500/30 p-6 rounded-lg">
              <div className="flex items-center mb-3"><CheckCircle className="h-5 w-5 text-green-400 mr-2" /><span className="text-white font-semibold">Lillian AI Receptionist (2 AM)</span></div>
              <div className="text-[#a5c2cf] text-sm space-y-1">
                <p>"Furnace failure at 18142 Dixie. Booked emergency for 7 AM. Tech Mike dispatched via SMS."</p>
                <p>Time: 2:14 AM. Job: Secured. Calendar: Updated. Your action: Keep sleeping.</p>
                <div className="text-green-400 font-bold mt-3">You book the job. On autopilot.</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#03070a]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white mb-8 text-center">FAQ: After-Hours HVAC Calls</h2>
          <div className="space-y-4">
            {[
              { q: 'Does my technician need to wake up for every call?', a: 'No. The AI triages every call. True emergencies ONLY route to your on-call person. Maintenance calls, quote requests, and billing questions get logged for your morning dashboard. You define the rules. The AI enforces them.' },
              { q: 'Can the AI handle a confused, upset customer at 2 AM?', a: 'Yes. The AI remains calm, asks diagnostic questions, and never shows frustration. It confirms the customer\u2019s concern, books the appointment, sends a confirmation, and routes the issue. The human tech arrives prepared.' },
              { q: 'What if the issue is not an emergency?', a: 'The AI qualifies the issue. If it is a non-urgent maintenance call, it offers next-day slots and books directly into your calendar. The customer gets a confirmation text. No technician is disturbed.' },
              { q: 'How do I see what happened overnight?', a: 'Every morning you get a single email summary: total calls, emergencies dispatched, appointments booked, revenue captured. Full call transcripts are available in your dashboard if you want to review any conversation.' },
            ].map((faq, i) => (
              <div key={i} className="bg-[#032636] border border-[#69d4ff] p-6 rounded-lg">
                <h3 className="text-lg font-semibold text-white mb-2">{faq.q}</h3>
                <p className="text-[#a5c2cf]">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 bg-[#032636]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-lg font-semibold text-white mb-4">Continue Reading</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Link to="/hvac-receptionist-chicago" className="bg-[#03070a] border border-[#69d4ff] p-4 rounded-lg hover:bg-[#03070a]/80 transition-colors">
              <div className="text-[#69d4ff] font-semibold">AI Receptionist for HVAC Companies in Chicagoland \u2192</div>
              <div className="text-[#a5c2cf] text-sm">The core money page with pricing, features, and demo booking.</div>
            </Link>
            <Link to="/hvac-missed-call-cost" className="bg-[#03070a] border border-[#69d4ff] p-4 rounded-lg hover:bg-[#03070a]/80 transition-colors">
              <div className="text-[#69d4ff] font-semibold">How Much Revenue HVAC Companies Lose From Missed Calls \u2192</div>
              <div className="text-[#a5c2cf] text-sm">Interactive calculator showing your exact revenue loss.</div>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-r from-[#69d4ff] to-[#032636]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Your Best Jobs Are Calling Right Now</h2>
          <p className="text-xl text-[#a5c2cf] mb-8">
            Somebody\u2019s furnace just died. Their pipes are freezing. Their AC is out in 95\u00b0 heat. And every contractor they call \u2014 except you \u2014 sent them to voicemail. Fix that tonight.
          </p>
          <Link to="/book-demo" className="inline-flex items-center bg-white text-[#032636] px-8 py-4 rounded-lg font-semibold text-lg hover:bg-[#a5c2cf] transition-colors shadow-lg">
            Book Free 24/7 Demo<ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default HvacAfterHoursCalls;