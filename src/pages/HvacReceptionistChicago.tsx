import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Phone, CheckCircle, ArrowRight, Star, Calendar, DollarSign, TrendingUp, Clock, Shield, Zap, Users } from 'lucide-react';

const HvacReceptionistChicago: React.FC = () => {
  const features = [
    { icon: Phone, title: 'Answers Every Missed Call', desc: 'Calls that hit voicemail, after-hours, or busy signals get answered instantly by your AI voice agent.' },
    { icon: Calendar, title: 'Books Appointments Directly', desc: 'Integrates with your calendar to schedule service calls while the customer is still on the line.' },
    { icon: Zap, title: 'Qualifies Emergency vs. Routine', desc: 'The AI asks the right questions to triage urgent calls and dispatch on-call technicians automatically.' },
    { icon: DollarSign, title: 'Captures Revenue 24/7', desc: 'Never lose a $450 service call because your office closed at 5 PM or your receptionist was on break.' },
    { icon: Shield, title: 'Sends SMS Confirmations', desc: 'Every booked appointment triggers an instant text confirmation with date, time window, and technician name.' },
    { icon: TrendingUp, title: 'Monthly Revenue Report', desc: 'See exactly how many calls were answered, how many turned into bookings, and revenue recovered.' },
  ];

  const stats = [
    { number: '95%', label: 'Call Capture Rate' },
    { number: '$37k', label: 'Avg Monthly Revenue Gain' },
    { number: '2 min', label: 'Setup Time' },
    { number: '24/7', label: 'Coverage' },
  ];

  const objections = [
    { q: 'Will this replace my dispatcher?', a: 'No. Your AI receptionist handles overflow, after-hours, and missed calls. Your dispatcher focuses on scheduling and team coordination during business hours.' },
    { q: 'How does it know my service area?', a: 'We configure your exact service territory (Cook County, Will County, DuPage, etc.) during setup. The AI only books appointments inside your zone.' },
    { q: 'What about emergency calls at 2 AM?', a: 'The AI identifies emergency keywords ("no heat," "AC broken," "water leak") and routes directly to your on-call technician via SMS with customer details.' },
    { q: 'Do customers know they are talking to AI?', a: 'The voice is natural and conversational. Most callers assume it is a professional answering service. Transparency is optional — we can add "This is Lillian, your scheduling assistant" if you prefer.' },
    { q: 'How much does it cost?', a: '$750 one-time setup + $1,250/month. No hidden fees. No per-minute charges. Unlimited calls. If the agent misses 3+ calls in 30 days, the next month is free.' },
  ];

  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "AI Receptionist for HVAC Companies in Chicagoland",
    "provider": {
      "@type": "Organization",
      "name": "Lillian Management LLC",
      "url": "https://lillianmgmt.com",
      "telephone": "+1-888-725-8040",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "18141 Dixie Hwy, Ste 202 #246",
        "addressLocality": "Homewood",
        "addressRegion": "IL",
        "postalCode": "60430",
        "addressCountry": "US"
      }
    },
    "areaServed": {
      "@type": "City",
      "name": "Chicago",
      "containedInPlace": { "@type": "State", "name": "Illinois" }
    },
    "description": "24/7 AI voice receptionist for HVAC contractors in Chicago and Chicagoland. Answers missed calls, books appointments, and routes emergencies.",
    "offers": [
      { "@type": "Offer", "price": "750", "priceCurrency": "USD", "description": "One-time setup" },
      { "@type": "Offer", "price": "1250", "priceCurrency": "USD", "priceFrequency": "P1M", "description": "Monthly service" }
    ]
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": objections.map((o) => ({
      "@type": "Question",
      "name": o.q,
      "acceptedAnswer": { "@type": "Answer", "text": o.a }
    }))
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://lillianmgmt.com/" },
      { "@type": "ListItem", "position": 2, "name": "AI Receptionist for HVAC Chicago", "item": "https://lillianmgmt.com/hvac-receptionist-chicago" }
    ]
  };

  return (
    <div className="pb-20 md:pb-0">
      <Helmet>
        <title>AI Receptionist for HVAC Companies in Chicagoland | Lillian Management LLC</title>
        <meta name="description" content="24/7 AI voice receptionist for HVAC contractors in Chicago, Cook County, and Will County. Answers missed calls, books appointments, routes emergencies. $750 setup + $1,250/mo." />
        <meta name="keywords" content="AI receptionist HVAC Chicago, HVAC answering service Chicago, 24/7 HVAC call answering, AI phone answering HVAC, Chicagoland HVAC automation, HVAC appointment booking AI, missed call recovery HVAC" />
        <link rel="canonical" href="https://lillianmgmt.com/hvac-receptionist-chicago" />
        <meta property="og:title" content="AI Receptionist for HVAC Companies in Chicagoland" />
        <meta property="og:description" content="Never miss another HVAC service call. AI answers 24/7, books appointments, and routes emergencies." />
        <meta property="og:url" content="https://lillianmgmt.com/hvac-receptionist-chicago" />
        <meta name="geo.region" content="US-IL" />
        <meta name="geo.placename" content="Chicago" />
        <script type="application/ld+json">{JSON.stringify(schema)}</script>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
      </Helmet>

      {/* Hero */}
      <section className="bg-[#03070a] py-16 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-[#69d4ff] font-semibold mb-4">For HVAC Contractors in Chicago, Cook County &amp; Will County</motion.div>
              <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
                Your 24/7 AI Receptionist That Books HVAC Jobs While You Sleep
              </motion.h1>
              <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="text-xl text-[#a5c2cf] mb-8">
                Never lose a $450 emergency call to voicemail again. Our AI voice agent answers every missed call, qualifies the job, checks your calendar, and books the appointment — 24 hours a day, 365 days a year. Built specifically for Chicagoland HVAC companies.
              </motion.p>
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="flex flex-col sm:flex-row gap-4">
                <Link to="/book-demo" className="inline-flex items-center bg-gradient-to-r from-[#69d4ff] to-[#032636] text-white px-8 py-4 rounded-lg font-semibold text-lg hover:opacity-90 transition-all shadow-lg">
                  <Calendar className="mr-2 h-5 w-5" />Book a Free HVAC Demo
                </Link>
                <a href="tel:888-725-8040" className="inline-flex items-center bg-transparent border-2 border-[#69d4ff] text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-[#69d4ff] hover:text-[#03070a] transition-all">
                  <Phone className="mr-2 h-5 w-5" />(888) 725-8040
                </a>
              </motion.div>
            </div>
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="bg-[#032636] border-2 border-[#69d4ff] rounded-lg p-8">
              <div className="text-center text-white">
                <Phone className="h-16 w-16 mx-auto mb-4 text-[#69d4ff]" />
                <h3 className="text-2xl font-bold mb-2">Live Call Simulation</h3>
                <p className="text-[#a5c2cf] mb-4">"Hi, this is Lillian from ABC HVAC. I can schedule your emergency service call right now. Is this a heating or cooling issue?"</p>
                <div className="flex items-center justify-center space-x-2">
                  <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                  <span className="text-sm">AI Agent Active — 0 Calls Missed Today</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Strip */}
      <section className="py-12 bg-[#032636] border-b border-[#03070a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((s, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
                <div className="text-3xl font-bold text-[#69d4ff]">{s.number}</div>
                <div className="text-[#a5c2cf] text-sm">{s.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-20 bg-[#03070a]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-6">The $50,000 Problem Every HVAC Contractor Faces</h2>
          <p className="text-xl text-[#a5c2cf] mb-8">
            The average HVAC company in Chicagoland misses <strong className="text-white">15-25 calls per week</strong>. In January, when furnaces fail and pipes freeze, that number doubles. Every missed call is a $350-$800 job walking to your competitor.
          </p>
          <p className="text-lg text-[#a5c2cf] mb-8">
            <Link to="/hvac-missed-call-cost" className="text-[#69d4ff] hover:underline font-semibold">See exactly how much revenue you are losing →</Link>
          </p>
          <div className="bg-[#032636] border border-[#69d4ff] rounded-lg p-6 inline-block">
            <div className="text-4xl font-bold text-red-400 mb-2">$52,000</div>
            <div className="text-[#a5c2cf]">Average annual revenue lost to missed calls (Chicagoland HVAC)</div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-[#032636]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">What Your AI Receptionist Does</h2>
            <p className="text-xl text-[#a5c2cf]">Built from the ground up for HVAC, plumbing, and electrical contractors</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((f, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="bg-[#03070a] border border-[#69d4ff] p-6 rounded-lg">
                <f.icon className="h-10 w-10 text-[#69d4ff] mb-4" />
                <h3 className="text-xl font-semibold text-white mb-2">{f.title}</h3>
                <p className="text-[#a5c2cf]">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* vs Answering Service */}
      <section className="py-20 bg-[#03070a]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white mb-8 text-center">AI Receptionist vs. Traditional HVAC Answering Service</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-[#69d4ff]">
                  <th className="py-4 text-[#a5c2cf] font-semibold">Feature</th>
                  <th className="py-4 text-[#69d4ff] font-semibold">Lillian AI Receptionist</th>
                  <th className="py-4 text-[#a5c2cf] font-semibold">Traditional Answering Service</th>
                </tr>
              </thead>
              <tbody className="text-[#a5c2cf]">
                <tr className="border-b border-[#032636]"><td className="py-3">24/7 Availability</td><td className="py-3 text-white">✓ Always on</td><td className="py-3">Often limited hours</td></tr>
                <tr className="border-b border-[#032636]"><td className="py-3">Calendar Booking</td><td className="py-3 text-white">✓ Real-time integration</td><td className="py-3">Takes messages only</td></tr>
                <tr className="border-b border-[#032636]"><td className="py-3">Emergency Triage</td><td className="py-3 text-white">✓ AI qualifies urgency</td><td className="py-3">Relays all messages</td></tr>
                <tr className="border-b border-[#032636]"><td className="py-3">Cost Per Month</td><td className="py-3 text-white">$1,250 flat</td><td className="py-3">$1,500-$3,000 + per-minute</td></tr>
                <tr className="border-b border-[#032636]"><td className="py-3">HVAC Industry Knowledge</td><td className="py-3 text-white">✓ Pre-trained scripts</td><td className="py-3">Generic scripts</td></tr>
                <tr><td className="py-3">Monthly Reports</td><td className="py-3 text-white">✓ Revenue recovered</td><td className="py-3">Call count only</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-center mt-6 text-[#a5c2cf]">
            <Link to="/hvac-ai-vs-answering-service" className="text-[#69d4ff] hover:underline font-semibold">Read the full comparison →</Link>
          </p>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-20 bg-[#032636]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-8">What Chicagoland HVAC Contractors Say</h2>
          <div className="bg-[#03070a] border border-[#69d4ff] rounded-lg p-8 mb-8">
            <div className="flex justify-center mb-4">{[...Array(5)].map((_, i) => <Star key={i} className="h-6 w-6 text-[#69d4ff] fill-current" />)}</div>
            <blockquote className="text-xl text-[#a5c2cf] italic mb-4">"We were missing 40% of after-hours emergency calls during the January freeze. Lillian's AI receptionist captured every single one. We booked $37,000 in additional revenue the first 60 days. I wish I had done this two years ago."</blockquote>
            <div className="text-white font-semibold">Mike Thompson</div>
            <div className="text-[#a5c2cf]">Comfort Masters HVAC — Orland Park, IL</div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[#03070a] border border-[#69d4ff] p-4 rounded-lg">
              <div className="text-2xl font-bold text-[#69d4ff]">300%</div>
              <div className="text-[#a5c2cf] text-sm">More qualified leads captured</div>
            </div>
            <div className="bg-[#03070a] border border-[#69d4ff] p-4 rounded-lg">
              <div className="text-2xl font-bold text-[#69d4ff]">85%</div>
              <div className="text-[#a5c2cf] text-sm">Call answer rate (was 45%)</div>
            </div>
            <div className="bg-[#03070a] border border-[#69d4ff] p-4 rounded-lg">
              <div className="text-2xl font-bold text-[#69d4ff]">15 hrs</div>
              <div className="text-[#a5c2cf] text-sm">Saved per week on follow-up</div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-20 bg-[#03070a]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Simple, Transparent Pricing</h2>
          <p className="text-xl text-[#a5c2cf] mb-8">No per-minute charges. No hidden fees. One flat rate for unlimited calls.</p>
          <div className="bg-[#032636] border-2 border-[#69d4ff] rounded-lg p-8 inline-block w-full max-w-md">
            <div className="text-[#69d4ff] font-semibold mb-2">AI Receptionist for HVAC</div>
            <div className="text-5xl font-bold text-white mb-2">$1,250<span className="text-xl text-[#a5c2cf]">/mo</span></div>
            <div className="text-[#a5c2cf] mb-4">+ $750 one-time setup</div>
            <ul className="text-left space-y-2 mb-6 text-[#a5c2cf]">
              <li className="flex items-center"><CheckCircle className="h-4 w-4 text-[#69d4ff] mr-2" />Unlimited calls answered 24/7</li>
              <li className="flex items-center"><CheckCircle className="h-4 w-4 text-[#69d4ff] mr-2" />Calendar integration (Google/Outlook)</li>
              <li className="flex items-center"><CheckCircle className="h-4 w-4 text-[#69d4ff] mr-2" />Emergency routing to on-call tech</li>
              <li className="flex items-center"><CheckCircle className="h-4 w-4 text-[#69d4ff] mr-2" />SMS confirmations to customers</li>
              <li className="flex items-center"><CheckCircle className="h-4 w-4 text-[#69d4ff] mr-2" />Monthly revenue recovery report</li>
              <li className="flex items-center"><CheckCircle className="h-4 w-4 text-[#69d4ff] mr-2" />Dedicated Chicagoland phone number</li>
            </ul>
            <div className="text-sm text-[#a5c2cf] mb-4 italic">Guarantee: Miss 3+ calls in 30 days, next month is free.</div>
            <Link to="/book-demo" className="w-full inline-flex items-center justify-center bg-gradient-to-r from-[#69d4ff] to-[#032636] text-white px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition-all">
              Book Free HVAC Demo<ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-[#032636]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white mb-8 text-center">HVAC AI Receptionist FAQ</h2>
          <div className="space-y-4">
            {objections.map((o, i) => (
              <div key={i} className="bg-[#03070a] border border-[#69d4ff] p-6 rounded-lg">
                <h3 className="text-lg font-semibold text-white mb-2">{o.q}</h3>
                <p className="text-[#a5c2cf]">{o.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Internal Links Cluster */}
      <section className="py-12 bg-[#03070a]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-lg font-semibold text-white mb-4">Related Resources for HVAC Contractors</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Link to="/hvac-missed-call-cost" className="bg-[#032636] border border-[#69d4ff] p-4 rounded-lg hover:bg-[#032636]/80 transition-colors">
              <div className="text-[#69d4ff] font-semibold">How Much Revenue HVAC Companies Lose From Missed Calls</div>
              <div className="text-[#a5c2cf] text-sm">Calculate your exact revenue leakage with our interactive calculator.</div>
            </Link>
            <Link to="/hvac-ai-vs-answering-service" className="bg-[#032636] border border-[#69d4ff] p-4 rounded-lg hover:bg-[#032636]/80 transition-colors">
              <div className="text-[#69d4ff] font-semibold">AI Receptionist vs HVAC Answering Service</div>
              <div className="text-[#a5c2cf] text-sm">Side-by-side comparison of cost, features, and ROI.</div>
            </Link>
            <Link to="/hvac-after-hours-calls" className="bg-[#032636] border border-[#69d4ff] p-4 rounded-lg hover:bg-[#032636]/80 transition-colors">
              <div className="text-[#69d4ff] font-semibold">After-Hours HVAC Call Answering for Contractors</div>
              <div className="text-[#a5c2cf] text-sm">Why 68% of emergency calls happen outside business hours.</div>
            </Link>
            <Link to="/hvac-database-reactivation" className="bg-[#032636] border border-[#69d4ff] p-4 rounded-lg hover:bg-[#032636]/80 transition-colors">
              <div className="text-[#69d4ff] font-semibold">Database Reactivation for HVAC Companies</div>
              <div className="text-[#a5c2cf] text-sm">Turn old estimates and past customers into new bookings.</div>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-[#69d4ff] to-[#032636]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Stop Losing HVAC Jobs to Voicemail</h2>
          <p className="text-xl text-[#a5c2cf] mb-8">
            Join 200+ Chicagoland contractors who never miss another call. Book your free 30-minute demo and see the AI handle a live HVAC scenario.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/book-demo" className="inline-flex items-center bg-white text-[#032636] px-8 py-4 rounded-lg font-semibold text-lg hover:bg-[#a5c2cf] transition-colors shadow-lg">
              Book Your Free Demo<ArrowRight className="ml-2 h-5 w-5" />
            </Link>
            <a href="tel:888-725-8040" className="inline-flex items-center bg-transparent border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white hover:text-[#032636] transition-all">
              <Phone className="mr-2 h-5 w-5" />(888) 725-8040
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HvacReceptionistChicago;
