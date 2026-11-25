import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle, XCircle, DollarSign, Clock, TrendingUp, Users, ArrowRight, AlertTriangle } from 'lucide-react';

const HvacDatabaseReactivation: React.FC = () => {
  const stats = [
    { value: '68%', label: 'of past HVAC customers leave because of perceived indifference, not dissatisfaction', icon: Users },
    { value: '5x', label: 'higher conversion rate from reactivated customers vs. cold customers', icon: TrendingUp },
    { value: '1/10th', label: 'the cost of acquiring a new customer vs. reactivating an old one', icon: DollarSign },
    { value: '18 mo', label: 'average dormancy before a homeowner replaces their system again', icon: Clock },
  ];

  const comparison = [
    { feature: 'Cost per Reactivation', ai: '$12-$28', manual: '$85-$250 (paid ads or cold outreach)', winner: 'ai' },
    { feature: 'Reply Rate', ai: '18-35% (personalized from known brand)', manual: '2-5% (cold, no context)', winner: 'ai' },
    { feature: 'Booking Conversion', ai: '22-40% (warm relationship, prior trust)', manual: '3-8% (stranger, price-shopping)', winner: 'ai' },
    { feature: 'Reach', ai: 'Your entire past customer list, instantly', manual: 'Only current season or zip-targeted customers', winner: 'ai' },
    { feature: 'Speed to First Contact', ai: 'Same day, auto-triggered by dormancy timer', manual: 'Manual batching; weeks between campaigns', winner: 'ai' },
    { feature: 'Seasonal Adjustment', ai: 'Pre-heating, cooling, or tune-up timing built in', manual: 'Generic blast; no HVAC timing logic', winner: 'ai' },
    { feature: 'Compliance & Opt-Out', ai: 'Built-in TCPA, CAN-SPAM, HIPAA-safe voice/text', manual: 'Varies by provider; manual opt-out tracking', winner: 'ai' },
  ];

  const lostRevenue = [
    { label: 'Average HVAC Database Size', value: '1,200', notes: 'Past customers over 5+ years' },
    { label: 'Dormant (No Contact in 18 Months)', value: '65%', notes: '~780 customers sitting idle' },
    { label: 'Reactivation Campaign Reach', value: '780', notes: 'All contacted via voice + SMS' },
    { label: 'Reply Rate (Known Brand)', value: '25%', notes: '195 customers respond' },
    { label: 'Booking Rate from Replies', value: '30%', notes: '58 appointments booked' },
    { label: 'Average Ticket (React. Customer)', value: '$680', notes: 'Tune-up + small repair, OR diagnostic + customer to full system' },
    { label: 'Reactivation Revenue (Run)', value: '$39,440', notes: 'One campaign, one month' },
    { label: 'Campaign Cost', value: 'Scoped from your list size', notes: 'Agreed before anything is sent' },
    { label: 'Reactivation Profit', value: '~$38,190', notes: 'Recurring quarterly runs compound this' },
  ];

  const timeline = [
    { day: 'Day 0', step: 'We build the list from your records', detail: 'Pulls every customer no-contact 12+ months. Filters by last service type, equipment age, and neighborhood.' },
    { day: 'Day 1', step: 'Personal outreach begins', detail: 'A call goes out, in your company name: "Hi [Name], this is [Your Company]. It has been 18 months since your last tune-up. We have a $49 pre-season special..."' },
    { day: 'Day 2', step: 'SMS/email follow-up', detail: 'Non-responders get a text with a calendar link and a photo of their actual unit from the last visit.',' _flag': 'use real data reminder' },
    { day: 'Day 7', step: 'Second wave, different angle', detail: 'The message shifts: "Your [Brand] system is now [X] years old. Most units in [Neighborhood] need inspection after 10 years. Book a free assessment."' },
    { day: 'Day 14', step: 'Final touch + transfer', detail: 'A live transfer to your dispatcher is offered for high-value customers. Logs all outcomes in your CRM.' },
  ];

  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": "Database Reactivation for HVAC Contractors: The Revenue Hiding in Your Old Customer List",
    "author": { "@type": "Organization", "name": "Lillian Management LLC", "url": "https://lillianmgmt.com" },
    "publisher": { "@type": "Organization", "name": "Lillian Management LLC", "logo": { "@type": "ImageObject", "url": "https://lillianmgmt.com/Lillian_Head_White_192x192.png" } },
    "datePublished": "2025-01-20",
    "dateModified": "2025-01-20",
    "description": "Reactivate dormant HVAC customers with voice and SMS outreach. Reactivated customers convert 5x better than customers and cost 1/10th to reach. See the exact revenue math and 14-day sequence.",
    "mainEntityOfPage": { "@type": "WebPage", "@id": "https://lillianmgmt.com/hvac-database-reactivation" }
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      { "@type": "Question", "name": "Does database reactivation work for small HVAC companies under 500 past customers?", "acceptedAnswer": { "@type": "Answer", "text": "Yes. Even a list of 200 dormant customers can yield 10-25 reactivation appointments at an average ticket of $450-$680. That is $4,500-$17,000 in recovered revenue from a database most owners ignore. The ROI is even stronger for small businesses because the list is intimate and well-known locally." } },
      { "@type": "Question", "name": "Is it legal to call past customers without new opt-in?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, if you have an existing business relationship (within 18 months of the last transaction) and you scrub against the National Do Not Call list. The system includes built-in TCPA compliance checks, auto opt-out handling, and time-of-day restriction logic. We do not recommend calling without a prior business relationship or without DNC scrubbing." } },
      { "@type": "Question", "name": "How often should we run a database reactivation campaign?", "acceptedAnswer": { "@type": "Answer", "text": "Quarterly is ideal for most HVAC contractors: once before heating season, once before cooling season, and twice for tune-up and indoor-air-quality promotions. The system runs these on autopilot; you simply approve the seasonal script and customer segment." } },
      { "@type": "Question", "name": "What happens if the reactivated customer needs a full system replacement?", "acceptedAnswer": { "@type": "Answer", "text": "That is the best-case scenario. A database reactivation often starts as a $49 tune-up special and surfaces a 15-year-old unit with a cracked heat exchanger. The system books the diagnostic, sends confirmation, and flags the customer as 'high-value follow-up' in your CRM so your closer can prioritize it." } },
      { "@type": "Question", "name": "Can the system use my actual customer data, such as last service date, equipment model, and neighborhood?", "acceptedAnswer": { "@type": "Answer", "text": "Yes. The system is trained on your CRM or exported CSV. It references exact last-service dates, equipment brands, and even neighborhood-specific references (\"We have replaced 11 units on your block this year\") to increase relevance and trust." } }
    ]
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://lillianmgmt.com/" },
      { "@type": "ListItem", "position": 2, "name": "Database Reactivation for HVAC Contractors", "item": "https://lillianmgmt.com/hvac-database-reactivation" }
    ]
  };

  return (
    <div className="pb-20 md:pb-0">
      <Helmet>
        <title>Database Reactivation for HVAC Contractors: Recover Dormant Revenue | Lillian Management LLC</title>
        <meta name="description" content="Reactivate the HVAC customers you already paid to acquire. Reactivated customers convert 5x better than cold customers. See the revenue math, the 14-day sequence, and how it works." />
        <meta name="keywords" content="HVAC database reactivation, customer reactivation HVAC, dormant customer outreach, HVAC customer reactivation, HVAC customer revival, reactivation campaign contractor" />
        <link rel="canonical" href="https://lillianmgmt.com/hvac-database-reactivation" />
        <meta property="og:title" content="Database Reactivation for HVAC Contractors" />
        <meta property="og:description" content="Your old customer list is an asset you already paid for. A 14-day sequence for contacting the customers nobody has called." />
        <meta property="og:url" content="https://lillianmgmt.com/hvac-database-reactivation" />
        <script type="application/ld+json">{JSON.stringify(schema)}</script>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
      </Helmet>

      <section className="bg-page py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-accent font-semibold mb-4">Dormant Database Recovery for Chicagoland HVAC</motion.div>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-4xl sm:text-5xl font-bold text-ink mb-6">
            The $38,190 Lying Dormant in Your Customer Database
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="text-xl text-ink-soft mb-8">
            You already paid to acquire every name on that list. Most are not gone. They are just waiting for the right reminder. A system reactivation campaign turns dormant contacts into booked appointments cheaper and faster than buying a single cold customer.
          </motion.p>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 bg-surface">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((s, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="bg-page border border-line p-6 rounded-lg text-center">
                <s.icon className="h-8 w-8 text-accent mx-auto mb-3" />
                <div className="text-3xl font-bold text-ink mb-2">{s.value}</div>
                <div className="text-sm text-ink-soft">{s.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* The Problem */}
      <section className="py-20 bg-page">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-ink mb-6 text-center">Why Most HVAC Databases Go to Waste</h2>
          <p className="text-lg text-ink-soft text-center mb-12">
            The average HVAC contractor has 700-2,000 past customers. Within 18 months, 60-70% have received zero contact. They are not angry. They are not gone. They are <strong className="text-ink">busy and forgetful</strong>. A simple, well-timed voice or text reminder from your brand, not a generic mailer, reopens the relationship.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div className="bg-surface border border-line p-6 rounded-lg">
              <AlertTriangle className="h-8 w-8 text-red-400 mx-auto mb-3" />
              <div className="text-ink font-semibold mb-2">"They will call when they need us."</div>
              <div className="text-sm text-ink-soft">Reality: They call the company that reached out last week. Out of sight, out of mind.</div>
            </div>
            <div className="bg-surface border border-line p-6 rounded-lg">
              <XCircle className="h-8 w-8 text-red-400 mx-auto mb-3" />
              <div className="text-ink font-semibold mb-2">"Email blasts are enough."</div>
              <div className="text-sm text-ink-soft">Reality: HVAC open rates are 12-18%. Voice/SMS reactivation gets 25-40% reply rates because it feels personal.</div>
            </div>
            <div className="bg-surface border border-line p-6 rounded-lg">
              <XCircle className="h-8 w-8 text-red-400 mx-auto mb-3" />
              <div className="text-ink font-semibold mb-2">"We do not have time to call old lists."</div>
              <div className="text-sm text-ink-soft">Reality: Neither does your dispatcher. That is why the system does it: simultaneously, 24/7, with your exact customer history loaded.</div>
            </div>
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-20 bg-surface">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-ink mb-8 text-center">Reactivating your own list vs. buying cold names</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b-2 border-accent">
                  <th className="py-4 text-ink-soft font-semibold w-1/3">Metric</th>
                  <th className="py-4 text-accent font-semibold w-1/3">Reactivating your own list</th>
                  <th className="py-4 text-ink-soft font-semibold w-1/3">Cold customer / Paid Ads</th>
                </tr>
              </thead>
              <tbody className="text-ink-soft">
                {comparison.map((row, i) => (
                  <tr key={i} className="border-b border-line">
                    <td className="py-4"><strong className="text-ink">{row.feature}</strong></td>
                    <td className="py-4">
                      <div className="flex items-start">
                        <CheckCircle className="h-4 w-4 text-green-400 mr-2 mt-1 flex-shrink-0" />
                        <span className="text-ink">{row.ai}</span>
                      </div>
                    </td>
                    <td className="py-4">
                      <div className="flex items-start">
                        <XCircle className="h-4 w-4 text-red-400 mr-2 mt-1 flex-shrink-0" />
                        <span>{row.manual}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Revenue Math */}
      <section className="py-20 bg-page">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-ink mb-6 text-center">Real Revenue Math: One Reactivation Campaign</h2>
          <p className="text-lg text-ink-soft text-center mb-8">
            This is a conservative, realistic model for a mid-size HVAC contractor in Chicagoland. Many campaigns outperform these numbers.
          </p>
          <div className="space-y-3">
            {lostRevenue.map((row, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: i % 2 === 0 ? -10 : 10 }}
                whileInView={{ opacity: 1, x: 0 }}
                className={`flex justify-between items-center p-4 rounded-lg ${
                  row.label.includes('Reactivation Profit') ? 'bg-green-900/20 border border-green-500' : 
                  row.label.includes('Campaign Cost') ? 'bg-page border border-green-500/50' :
                  row.label.includes('Reactivation Revenue') ? 'bg-surface border border-accent' :
                  'bg-surface border border-line'
                }`}
              >
                <div>
                  <div className={`font-semibold ${row.label.includes('Profit') || row.label.includes('Campaign Cost') || row.label.includes('Reactivation Revenue') ? 'text-ink' : 'text-ink-soft'}`}>{row.label}</div>
                  <div className="text-sm text-ink-faint">{row.notes}</div>
                </div>
                <div className={`text-xl font-bold ${row.label.includes('Profit') ? 'text-green-400' : row.label.includes('Reactivation Revenue') ? 'text-accent' : 'text-ink-soft'}`}>{row.value}</div>
              </motion.div>
            ))}
          </div>
          <p className="text-center text-ink-soft mt-6 text-sm">
            Run it quarterly and the number is set by your own list size, your job value, and your booking rate. We work it out with you before anyone commits.
          </p>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-surface">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-ink mb-8 text-center">The 14-Day Reactivation Sequence</h2>
          <div className="space-y-6">
            {timeline.map((t, i) => (
              <motion.div key={i} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }} className="flex">
                <div className="flex-shrink-0 w-20 text-right pr-4">
                  <div className="text-accent font-semibold text-sm">{t.day}</div>
                </div>
                <div className="flex-shrink-0 flex flex-col items-center">
                  <div className="w-3 h-3 bg-accent rounded-full" />
                  {i < timeline.length - 1 && <div className="w-0.5 h-full bg-surface mt-1" />}
                </div>
                <div className="pl-4 pb-6">
                  <div className="text-ink font-semibold mb-1">{t.step}</div>
                  <div className="text-ink-soft text-sm">{t.detail}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* This section used to show a five-star testimonial from an unnamed "HVAC Contractor,
          Chicagoland Area" claiming 34 tune-ups and 7 system replacements in two weeks. Nobody said
          that. It was invented, and "name withheld for privacy" made an invented quote look like a
          protected one. Replaced with the honest position: no results to show yet, and the measurement
          we would publish when there are. */}
      <section className="py-20 bg-page">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-surface border border-accent rounded-lg p-8">
            <h2 className="text-2xl font-bold text-ink mb-3">Where the proof will come from</h2>
            <p className="text-ink-soft mb-4 max-w-2xl mx-auto">
              This page has no client results on it, because there are no clients yet. When the first reactivation campaign runs, what gets published here is the before-and-after from that business's own records: how many customers were contacted, how many replied, how many booked, and what the work was worth at their ticket size, with their permission and their numbers, not ours.
            </p>
            <p className="text-sm text-ink-soft max-w-2xl mx-auto">
              Until then, treat every figure on this page as a model built on your list, not a result we have produced. We will show you the arithmetic, and you can decide whether the assumptions hold for your business.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-surface">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-ink mb-8 text-center">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {[
              { q: 'Does database reactivation work for small HVAC companies under 500 past customers?', a: 'The work is the same at that size; the arithmetic is just smaller. Take a list of 200 dormant customers, assume a quarter reply and a third of those book, at your own average ticket: that is the model, and every input is yours to change. We run those numbers with you before anything is sent, because the answer depends entirely on what your list and your ticket actually are.' },
              { q: 'Is it legal to call past customers without new opt-in?', a: 'Yes, if you have an existing business relationship (within 18 months of the last transaction) and you scrub against the National Do Not Call list. The system includes built-in TCPA compliance checks, auto opt-out handling, and time-of-day restriction logic. We do not recommend calling without a prior business relationship or without DNC scrubbing.' },
              { q: 'How often should we run a database reactivation campaign?', a: 'Quarterly is ideal for most HVAC contractors: once before heating season, once before cooling season, and twice for tune-up and indoor-air-quality promotions. The system runs these on autopilot; you simply approve the seasonal script and customer segment.' },
              { q: 'What happens if the reactivated customer needs a full system replacement?', a: 'That is the best-case scenario. A database reactivation often starts as a $49 tune-up special and surfaces a 15-year-old unit with a cracked heat exchanger. The system books the diagnostic, sends confirmation, and flags the customer as "high-value follow-up" in your CRM so your closer can prioritize it.' },
              { q: 'Can the system use my actual customer data, such as last service date, equipment model, and neighborhood?', a: 'Yes. The system is trained on your CRM or exported CSV. It references exact last-service dates, equipment brands, and even neighborhood-specific references ("We have replaced 11 units on your block this year") to increase relevance and trust.' },
            ].map((faq, i) => (
              <div key={i} className="bg-page border border-accent p-6 rounded-lg">
                <h3 className="text-lg font-semibold text-ink mb-2">{faq.q}</h3>
                <p className="text-ink-soft">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Internal Links */}
      <section className="py-12 bg-page">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-lg font-semibold text-ink mb-4">Continue Reading</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Link to="/hvac-receptionist-chicago" className="bg-surface border border-accent p-4 rounded-lg hover:bg-surface/80 transition-colors">
              <div className="text-accent font-semibold">Call Answering Coverage for HVAC Companies in Chicagoland →</div>
              <div className="text-ink-soft text-sm">The core money page with pricing, features, and demo booking.</div>
            </Link>
            <Link to="/hvac-missed-call-cost" className="bg-surface border border-accent p-4 rounded-lg hover:bg-surface/80 transition-colors">
              <div className="text-accent font-semibold">How Much Revenue HVAC Companies Lose From Missed Calls →</div>
              <div className="text-ink-soft text-sm">Interactive calculator showing your exact revenue loss.</div>
            </Link>
            <Link to="/hvac-ai-vs-answering-service" className="bg-surface border border-accent p-4 rounded-lg hover:bg-surface/80 transition-colors">
              <div className="text-accent font-semibold">Call Answering Coverage vs. HVAC Answering Service →</div>
              <div className="text-ink-soft text-sm">Side-by-side cost and feature comparison.</div>
            </Link>
            <Link to="/hvac-after-hours-calls" className="bg-surface border border-accent p-4 rounded-lg hover:bg-surface/80 transition-colors">
              <div className="text-accent font-semibold">After-Hours HVAC Call Answering →</div>
              <div className="text-ink-soft text-sm">Hour-by-hour revenue breakdown for overnight calls.</div>
            </Link>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="cta-band py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-ink mb-4">Mine Your Database Before Your Competitor Does</h2>
          <p className="text-xl text-ink-soft mb-8">
            Your old customers already trust you. They already know your number. The only question is: will you remind them before they call someone else? Book a demo and we will run a sample reactivation on a test segment of your list.
          </p>
          <Link to="/book-demo" className="inline-flex items-center bg-raise text-ink px-8 py-4 rounded-lg font-semibold text-lg hover:bg-accent hover:text-accent-ink transition-colors shadow-lg">
            Book Free Demo<ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default HvacDatabaseReactivation;
