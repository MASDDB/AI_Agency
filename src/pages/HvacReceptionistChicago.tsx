import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { checkoutUrl } from '../config/checkout';
import { Phone, ArrowRight, Calendar, DollarSign, TrendingUp, Shield, Zap } from 'lucide-react';

const HvacReceptionistChicago: React.FC = () => {
  const features = [
    { icon: Phone, title: 'Answers Every Missed Call', desc: 'Calls that hit voicemail, after-hours, or busy signals get answered instantly by your after-hours call answering.' },
    { icon: Calendar, title: 'Books Appointments Directly', desc: 'Integrates with your calendar to schedule service calls while the customer is still on the line.' },
    { icon: Zap, title: 'Qualifies Emergency vs. Routine', desc: 'The system asks the right questions to triage urgent calls and dispatch on-call technicians automatically.' },
    { icon: DollarSign, title: 'Captures Revenue 24/7', desc: 'Never lose a $450 service call because your office closed at 5 PM or your receptionist was on break.' },
    { icon: Shield, title: 'Sends SMS Confirmations', desc: 'Every booked appointment triggers an instant text confirmation with date, time window, and technician name.' },
    { icon: TrendingUp, title: 'Monthly Revenue Report', desc: 'See exactly how many calls were answered, how many turned into bookings, and revenue recovered.' },
  ];

  // This block used to read 95% Call Capture Rate / $37k Avg Monthly Revenue Gain / 2 min Setup Time.
  // None of it was measurable and the setup figure contradicted the 48 hours we quote elsewhere.
  // It now states the terms of the offer, which are ours to state and can be checked against the invoice.
  const stats = [
    { number: '24/7', label: 'Coverage' },
    { number: '$750', label: 'One-time setup' },
    { number: '$497', label: 'Per month and up' },
    { number: '3 calls', label: 'Missed in 30 days and the month is free' },
  ];

  const objections = [
    { q: 'Will this replace my dispatcher?', a: 'No. Your after-hours call coverage handles overflow, after-hours, and missed calls. Your dispatcher focuses on scheduling and team coordination during business hours.' },
    { q: 'How does it know my service area?', a: 'We configure your exact service territory (Cook County, Will County, DuPage, etc.) during setup. The system only books appointments inside your zone.' },
    { q: 'What about emergency calls at 2 AM?', a: 'The system identifies emergency keywords ("no heat," "AC broken," "water leak") and routes directly to your on-call technician via SMS with customer details.' },
    { q: 'Do customers know they are talking to AI?', a: 'Yes. If a caller asks, the assistant says plainly that it is an AI. It never claims to be a person. We do not offer a version that denies it.' },
    { q: 'How much does it cost?', a: 'Setup is $750 one-time, waived on an annual plan. After-hours coverage is $497 a month for 300 AI minutes, $897 a month for after-hours plus overflow at 700 minutes, and $1,250 a month for always-on reception at 1,200 minutes. Extra minutes bill at the plan rate, and your bill never rises above the next plan. If the assistant misses 3+ calls in 30 days, the next month is free.' },
  ];

  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Call Answering Coverage for HVAC Companies in Chicagoland",
    "provider": {
      "@type": "Organization",
      "name": "Lillian Management LLC",
      "url": "https://lillianmgmt.com",
      "telephone": "+1-888-725-8040",
      "address": {
        "@type": "PostalAddress",
        "addressCountry": "US"
      }
    },
    "areaServed": {
      "@type": "City",
      "name": "Chicago",
      "containedInPlace": { "@type": "State", "name": "Illinois" }
    },
    "description": "24/7 after-hours call answering for HVAC contractors in Chicago and Chicagoland. Answers missed calls, books appointments, and routes emergencies.",
    "offers": [
      { "@type": "Offer", "price": "750", "priceCurrency": "USD", "description": "One-time setup, waived on annual" },
      { "@type": "Offer", "price": "497", "priceCurrency": "USD", "priceFrequency": "P1M", "description": "After-hours coverage, 300 AI minutes" },
      { "@type": "Offer", "price": "897", "priceCurrency": "USD", "priceFrequency": "P1M", "description": "After-hours plus overflow, 700 AI minutes" },
      { "@type": "Offer", "price": "1250", "priceCurrency": "USD", "priceFrequency": "P1M", "description": "Always-on reception, 1,200 AI minutes" }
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
      { "@type": "ListItem", "position": 2, "name": "Call Answering Coverage for HVAC Chicago", "item": "https://lillianmgmt.com/hvac-receptionist-chicago" }
    ]
  };

  return (
    <div className="pb-20 md:pb-0">
      <Helmet>
        <title>Call Answering Coverage for HVAC Companies in Chicagoland | Lillian Management LLC</title>
        <meta name="description" content="24/7 after-hours call answering for HVAC contractors in Chicago, Cook County, and Will County. Answers missed calls, books appointments, routes emergencies. Scoped and priced from your own numbers." />
        <meta name="keywords" content="after-hours call coverage HVAC Chicago, HVAC answering service Chicago, 24/7 HVAC call answering, after hours HVAC call answering, Chicagoland HVAC revenue recovery, HVAC appointment booking AI, missed call recovery HVAC" />
        <link rel="canonical" href="https://lillianmgmt.com/hvac-receptionist-chicago" />
        <meta property="og:title" content="Call Answering Coverage for HVAC Companies in Chicagoland" />
        <meta property="og:description" content="Never miss another HVAC service call. Calls get answered around the clock, books appointments, and routes emergencies." />
        <meta property="og:url" content="https://lillianmgmt.com/hvac-receptionist-chicago" />
        <meta name="geo.region" content="US-IL" />
        <meta name="geo.placename" content="Chicago" />
        <script type="application/ld+json">{JSON.stringify(schema)}</script>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
      </Helmet>

      {/* Hero */}
      <section className="bg-page py-16 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-accent font-semibold mb-4">For HVAC Contractors in Chicago, Cook County &amp; Will County</motion.div>
              <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-4xl sm:text-5xl lg:text-6xl font-bold text-ink mb-6">
                Your After-Hours Call Coverage That Books HVAC Jobs While You Sleep
              </motion.h1>
              <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="text-xl text-ink-soft mb-8">
                Never lose a $450 emergency call to voicemail again. Our after-hours call answering answers every missed call, qualifies the job, checks your calendar, and books the appointment, 24 hours a day, 365 days a year. Built specifically for Chicagoland HVAC companies.
              </motion.p>
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="flex flex-col sm:flex-row gap-4">
                <Link to="/book-demo" className="inline-flex items-center btn btn-primary btn-sheen text-accent-ink px-8 py-4 rounded-lg font-semibold text-lg hover:opacity-90 transition-all shadow-lg">
                  <Calendar className="mr-2 h-5 w-5" />Book a Free HVAC Demo
                </Link>
                <a href="tel:888-725-8040" className="inline-flex items-center bg-transparent border-2 border-accent text-ink px-8 py-4 rounded-lg font-semibold text-lg hover:bg-accent hover:text-page transition-all">
                  <Phone className="mr-2 h-5 w-5" />(888) 725-8040
                </a>
              </motion.div>
            </div>
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="bg-surface border-2 border-accent rounded-lg p-8">
              <div className="text-center text-ink">
                <Phone className="h-16 w-16 mx-auto mb-4 text-accent" />
                <h3 className="text-2xl font-bold mb-2">Live Call Simulation</h3>
                <p className="text-ink-soft mb-4">"Hi, this is Lillian from ABC HVAC. I can schedule your emergency service call right now. Is this a heating or cooling issue?"</p>
                <div className="flex items-center justify-center space-x-2">
                  <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                  <span className="text-sm">Every call answered today</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Strip */}
      <section className="py-12 bg-surface border-b border-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((s, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
                <div className="text-3xl font-bold text-accent">{s.number}</div>
                <div className="text-ink-soft text-sm">{s.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-20 bg-page">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-ink mb-6">The $50,000 Problem Every HVAC Contractor Faces</h2>
          <p className="text-xl text-ink-soft mb-8">
            The average HVAC company in Chicagoland misses <strong className="text-ink">15-25 calls per week</strong>. In January, when furnaces fail and pipes freeze, that number doubles. Every missed call is a $350-$800 job walking to your competitor.
          </p>
          <p className="text-lg text-ink-soft mb-8">
            <Link to="/hvac-missed-call-cost" className="text-accent hover:underline font-semibold">See exactly how much revenue you are losing →</Link>
          </p>
          <div className="bg-surface border border-accent rounded-lg p-6 inline-block">
            <div className="text-4xl font-bold text-red-400 mb-2">$52,000</div>
            <div className="text-ink-soft">Average annual revenue lost to missed calls (Chicagoland HVAC)</div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-ink mb-4">What Your Call Answering Coverage Does</h2>
            <p className="text-xl text-ink-soft">Built from the ground up for HVAC, plumbing, and electrical contractors</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((f, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="bg-page border border-accent p-6 rounded-lg">
                <f.icon className="h-10 w-10 text-accent mb-4" />
                <h3 className="text-xl font-semibold text-ink mb-2">{f.title}</h3>
                <p className="text-ink-soft">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* vs Answering Service */}
      <section className="py-20 bg-page">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-ink mb-8 text-center">Call Answering Coverage vs. Traditional HVAC Answering Service</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-accent">
                  <th className="py-4 text-ink-soft font-semibold">Feature</th>
                  <th className="py-4 text-accent font-semibold">Lillian Call Answering Coverage</th>
                  <th className="py-4 text-ink-soft font-semibold">Traditional Answering Service</th>
                </tr>
              </thead>
              <tbody className="text-ink-soft">
                <tr className="border-b border-line"><td className="py-3">24/7 Availability</td><td className="py-3 text-ink">✓ Always on</td><td className="py-3">Often limited hours</td></tr>
                <tr className="border-b border-line"><td className="py-3">Calendar Booking</td><td className="py-3 text-ink">✓ Real-time integration</td><td className="py-3">Takes messages only</td></tr>
                <tr className="border-b border-line"><td className="py-3">Emergency Triage</td><td className="py-3 text-ink">✓ AI qualifies urgency</td><td className="py-3">Relays all messages</td></tr>
                <tr className="border-b border-line"><td className="py-3">Cost Per Month</td><td className="py-3 text-ink">From $497 (300 AI min)</td><td className="py-3">$1,500-$3,000 + per-minute</td></tr>
                <tr className="border-b border-line"><td className="py-3">HVAC Industry Knowledge</td><td className="py-3 text-ink">✓ Pre-trained scripts</td><td className="py-3">Generic scripts</td></tr>
                <tr><td className="py-3">Monthly Reports</td><td className="py-3 text-ink">✓ Revenue recovered</td><td className="py-3">Call count only</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-center mt-6 text-ink-soft">
            <Link to="/hvac-ai-vs-answering-service" className="text-accent hover:underline font-semibold">Read the full comparison →</Link>
          </p>
        </div>
      </section>

      {/* What the coverage does: this block used to publish "300% more qualified customers",
          an "85% call answer rate up from 45%", and a "$37k average monthly revenue gain based on a
          60-day post-implementation period". There is no aggregate behind any of them, and there are
          no clients to aggregate. It now states what the system does, which can be watched happening. */}
      <section className="py-20 bg-surface">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-ink mb-8">What the coverage actually does</h2>
          <p className="text-lg text-ink-soft mb-8">Not a projection. These are the three things you can watch on the call log in the first week.</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-page border border-accent p-6 rounded-lg">
              <div className="text-3xl font-bold text-accent mb-2">Every call</div>
              <div className="text-ink-soft text-sm">Answered, day or night</div>
              <div className="text-xs text-ink-soft/70 mt-2">Including the 2 AM no-heat call and the Saturday morning AC failure</div>
            </div>
            <div className="bg-page border border-accent p-6 rounded-lg">
              <div className="text-3xl font-bold text-accent mb-2">Emergency or routine</div>
              <div className="text-ink-soft text-sm">Sorted, and routed accordingly</div>
              <div className="text-xs text-ink-soft/70 mt-2">Urgent calls go to your on-call technician with the customer's details attached</div>
            </div>
            <div className="bg-page border border-accent p-6 rounded-lg">
              <div className="text-3xl font-bold text-accent mb-2">Booked or logged</div>
              <div className="text-ink-soft text-sm">On the calendar, not on a scrap of paper</div>
              <div className="text-xs text-ink-soft/70 mt-2">Written straight into your calendar with a text confirmation to the customer</div>
            </div>
          </div>
          <p className="mt-8 text-sm text-ink-soft">What those calls are worth depends on your ticket size and how many you were losing. We work that out with your numbers before you commit to anything, and we will label it an estimate.</p>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-20 bg-page">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-ink mb-4">Simple, Transparent Pricing</h2>
          <p className="text-xl text-ink-soft mb-8">Pick the coverage you need. $750 setup, waived on an annual plan. Miss 3+ calls in 30 days and the next month is free.</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
            {[
              { name: 'After-hours only', price: 497, minutes: 300, line: 'Nights, weekends and holidays', best: false, ck: 'coverageAfterHours' },
              { name: 'After-hours + overflow', price: 897, minutes: 700, line: 'Plus every call you miss during the day', best: true, ck: 'coverageOverflow' },
              { name: 'Always-on reception', price: 1250, minutes: 1200, line: 'Every inbound call, first ring', best: false, ck: 'coverageAlwaysOn' },
            ].map((t) => {
              const buy = checkoutUrl(t.ck as 'coverageAfterHours' | 'coverageOverflow' | 'coverageAlwaysOn');
              const btn = 'mt-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg font-semibold bg-accent text-page hover:opacity-90';
              return (
              <div key={t.name} className={`bg-surface rounded-lg p-6 flex flex-col ${t.best ? 'border-2 border-accent' : 'border border-accent/40'}`}>
                <div className="text-accent font-semibold mb-1 text-sm">{t.name}</div>
                <div className="text-4xl font-bold text-ink mb-1">${t.price.toLocaleString()}<span className="text-lg text-ink-soft">/mo</span></div>
                <div className="text-ink-soft text-sm mb-3">{t.minutes.toLocaleString()} AI minutes included</div>
                <div className="text-ink-soft text-sm mb-5">{t.line}</div>
                {buy
                  ? <a href={buy} className={btn}>Start <ArrowRight className="h-4 w-4" /></a>
                  : <Link to="/book-demo" className={btn}>Book a demo <ArrowRight className="h-4 w-4" /></Link>}
              </div>
              );
            })}
          </div>
          <p className="mt-6 text-sm text-ink-soft max-w-2xl mx-auto">
            Extra minutes bill at the plan rate. Your bill never rises above the next plan: when overage would reach it, you move up and get the larger allowance. The assistant says plainly that it is an AI if a caller asks, and never claims to be a person.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-surface">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-ink mb-8 text-center">HVAC Call Answering Coverage FAQ</h2>
          <div className="space-y-4">
            {objections.map((o, i) => (
              <div key={i} className="bg-page border border-accent p-6 rounded-lg">
                <h3 className="text-lg font-semibold text-ink mb-2">{o.q}</h3>
                <p className="text-ink-soft">{o.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Internal Links Cluster */}
      <section className="py-12 bg-page">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-lg font-semibold text-ink mb-4">Related Resources for HVAC Contractors</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Link to="/hvac-missed-call-cost" className="bg-surface border border-accent p-4 rounded-lg hover:bg-surface/80 transition-colors">
              <div className="text-accent font-semibold">How Much Revenue HVAC Companies Lose From Missed Calls</div>
              <div className="text-ink-soft text-sm">Calculate your exact revenue hidden with our interactive calculator.</div>
            </Link>
            <Link to="/hvac-ai-vs-answering-service" className="bg-surface border border-accent p-4 rounded-lg hover:bg-surface/80 transition-colors">
              <div className="text-accent font-semibold">Answering Service vs Someone Who Actually Answers</div>
              <div className="text-ink-soft text-sm">Side-by-side comparison of cost, features, and ROI.</div>
            </Link>
            <Link to="/hvac-after-hours-calls" className="bg-surface border border-accent p-4 rounded-lg hover:bg-surface/80 transition-colors">
              <div className="text-accent font-semibold">After-Hours HVAC Call Answering for Contractors</div>
              <div className="text-ink-soft text-sm">Why 68% of emergency calls happen outside business hours.</div>
            </Link>
            <Link to="/hvac-database-reactivation" className="bg-surface border border-accent p-4 rounded-lg hover:bg-surface/80 transition-colors">
              <div className="text-accent font-semibold">Database Reactivation for HVAC Companies</div>
              <div className="text-ink-soft text-sm">Turn old estimates and past customers into new bookings.</div>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-band py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-ink mb-4">Stop Losing HVAC Jobs to Voicemail</h2>
          <p className="text-xl text-ink-soft mb-8">
            Book a free 15-minute review and hear the coverage handle a live HVAC call, including the after-hours emergency that would otherwise be a voicemail. No script, no obligation, and you keep the arithmetic whether or not we work together.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/book-demo" className="inline-flex items-center bg-raise text-ink px-8 py-4 rounded-lg font-semibold text-lg hover:bg-accent hover:text-accent-ink transition-colors shadow-lg">
              Book Your Free Review<ArrowRight className="ml-2 h-5 w-5" />
            </Link>
            <a href="tel:888-725-8040" className="inline-flex items-center bg-transparent border-2 border-ink text-ink px-8 py-4 rounded-lg font-semibold text-lg hover:bg-raise hover:text-accent-ink transition-all">
              <Phone className="mr-2 h-5 w-5" />(888) 725-8040
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HvacReceptionistChicago;
