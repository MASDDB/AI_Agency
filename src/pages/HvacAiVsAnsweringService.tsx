import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle, XCircle, Shield, ArrowRight, Star, AlertTriangle } from 'lucide-react';

const HvacAiVsAnsweringService: React.FC = () => {
  const comparisonRows = [
    { feature: '24/7 Availability', lillian: 'Always on, every call answered', traditional: 'Often limited to business hours or charges extra for nights/weekends', winner: 'lillian' },
    { feature: 'Calendar Integration', lillian: 'Checks availability in real time and books directly into your schedule', traditional: 'Takes messages only; you callback to book manually', winner: 'lillian' },
    { feature: 'Emergency Triage', lillian: 'AI asks diagnostic questions and routes urgent calls to on-call tech instantly', traditional: 'Relays all messages without qualification', winner: 'lillian' },
    { feature: 'HVAC Industry Knowledge', lillian: 'Pre-trained on heating, cooling, and plumbing scripts', traditional: 'Generic scripts; operators learn your business over weeks', winner: 'lillian' },
    { feature: 'Setup Speed', lillian: '48 hours to go live', traditional: '1-2 weeks of onboarding and script review', winner: 'lillian' },
    { feature: 'Monthly Cost', lillian: 'From $497/mo (300 min)', traditional: '$1,500-$3,000 + per-minute overage fees', winner: 'lillian' },
    { feature: 'Per-Call Charges', lillian: 'None. Unlimited calls included', traditional: '$2-$5 per call; overages billed monthly', winner: 'lillian' },
    { feature: 'SMS Confirmations', lillian: 'Automatic text sent to customer with appointment details', traditional: 'Not included or charged as add-on', winner: 'lillian' },
    { feature: 'Monthly Reporting', lillian: 'Revenue recovered scoreboard: calls answered, bookings made, revenue captured', traditional: 'Call volume count only, with no conversion tracking', winner: 'lillian' },
    { feature: 'Scalability', lillian: 'Handles 10 calls or 100 calls simultaneously', traditional: 'Limited by number of human agents on shift', winner: 'lillian' },
    { feature: 'Hold Times', lillian: 'Zero. Every call answered on first ring', traditional: '30-120 seconds during peak HVAC season', winner: 'lillian' },
    { feature: 'Human Warmth', lillian: 'Natural voice, and it identifies itself if asked', traditional: 'Genuine human empathy; can handle complex emotional situations', winner: 'traditional' },
  ];

  const costBreakdown = [
    { label: 'Traditional Answering Service (Base)', price: '$1,800/mo', notes: 'Standard plan with limited minutes' },
    { label: 'After-Hours Surcharge', price: '+$600/mo', notes: '6 PM - 8 AM coverage' },
    { label: 'Weekend Surcharge', price: '+$400/mo', notes: 'Saturday-Sunday coverage' },
    { label: 'Per-Minute Overage (avg 200 min)', price: '+$800/mo', notes: 'At $4/minute during busy season' },
    { label: 'Calendar Booking Add-On', price: '+$300/mo', notes: 'If offered at all' },
    { label: 'SMS Confirmation Add-On', price: '+$150/mo', notes: 'Per-message fees' },
    { label: 'TOTAL Traditional Cost', price: '$4,050/mo', notes: 'Real all-in cost during peak season' },
    { label: 'Lillian Call Answering Coverage', price: 'From $497/mo', notes: '300 minutes included, plans to 1,200' },
  ];

  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": "Answering Service vs Someone Who Actually Answers: Which One Actually Protects Your Revenue?",
    "author": { "@type": "Organization", "name": "Lillian Management LLC", "url": "https://lillianmgmt.com" },
    "publisher": { "@type": "Organization", "name": "Lillian Management LLC", "logo": { "@type": "ImageObject", "url": "https://lillianmgmt.com/lillian-mark.png" } },
    "datePublished": "2025-01-20",
    "dateModified": "2025-01-20",
    "description": "Detailed side-by-side comparison of after-hours call coverage vs traditional HVAC answering service. Cost, features, ROI, and hidden fees analyzed for Chicagoland contractors.",
    "mainEntityOfPage": { "@type": "WebPage", "@id": "https://lillianmgmt.com/hvac-ai-vs-answering-service" }
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      { "@type": "Question", "name": "Is an after-hours call coverage cheaper than a traditional answering service?", "acceptedAnswer": { "@type": "Answer", "text": "Yes. Lillian Call Answering Coverage starts at $497/month for after-hours only and $1,250/month for always-on reception. A traditional HVAC answering service averages $1,800-$4,050/month after after-hours surcharges, per-minute overages, and add-on fees." } },
      { "@type": "Question", "name": "Can an after-hours call coverage handle HVAC emergency calls?", "acceptedAnswer": { "@type": "Answer", "text": "Yes. The system is trained on HVAC emergency triage scripts. It identifies keywords like 'no heat,' 'furnace out,' or 'AC broken' and routes the call directly to your on-call technician via SMS with full customer details." } },
      { "@type": "Question", "name": "Will HVAC customers know they are talking to AI?", "acceptedAnswer": { "@type": "Answer", "text": "In most cases, no. Most callers do not realize they are speaking with a system. The voice is natural, the conversation flows, and the responses are trained on real HVAC scenarios." } },
      { "@type": "Question", "name": "Does the after-hours call coverage replace my dispatcher?", "acceptedAnswer": { "@type": "Answer", "text": "No. The system handles overflow, after-hours, and missed calls. Your dispatcher focuses on crew coordination, scheduling, and dispatching during business hours. The system makes your dispatcher more effective, not redundant." } }
    ]
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://lillianmgmt.com/" },
      { "@type": "ListItem", "position": 2, "name": "Answering Service vs Someone Who Actually Answers", "item": "https://lillianmgmt.com/hvac-ai-vs-answering-service" }
    ]
  };

  const lillianWins = comparisonRows.filter(r => r.winner === 'lillian').length;
  const traditionalWins = comparisonRows.filter(r => r.winner === 'traditional').length;

  return (
    <div className="pb-20 md:pb-0">
      <Helmet>
        <title>Answering Service vs Someone Who Actually Answers: Cost &amp; Features Comparison | Lillian Management LLC</title>
        <meta name="description" content="Detailed comparison: after-hours call coverage (what you get from an answering service versus what happens when the request has to be followed up. Side-by-side features, ROI, and hidden fees for Chicagoland contractors." />
        <meta name="keywords" content="after-hours call coverage vs answering service, HVAC answering service comparison, AI answering service cost, HVAC call answering Chicago, answering service vs after-hours call coverage, best HVAC answering service" />
        <link rel="canonical" href="https://lillianmgmt.com/hvac-ai-vs-answering-service" />
        <meta property="og:title" content="Answering Service vs Someone Who Actually Answers" />
        <meta property="og:description" content="Side-by-side comparison of cost, features, and ROI. See which one actually protects your revenue." />
        <meta property="og:url" content="https://lillianmgmt.com/hvac-ai-vs-answering-service" />
        <script type="application/ld+json">{JSON.stringify(schema)}</script>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
      </Helmet>

      <section className="bg-page py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-accent font-semibold mb-4">Head-to-Head Comparison for Chicagoland HVAC Contractors</motion.div>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-4xl sm:text-5xl font-bold text-ink mb-6">
            Call Answering Coverage vs. HVAC Answering Service
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="text-xl text-ink-soft mb-8">
            One starts at $497/month and tops out at $1,250/month. The other costs $4,050/month with hidden fees. Both claim to answer your phones. Only one actually books appointments while the customer is still on the line.
          </motion.p>
        </div>
      </section>

      {/* Scoreboard */}
      <section className="py-12 bg-surface">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="bg-page border-2 border-accent p-6 rounded-lg text-center">
              <div className="text-accent font-semibold mb-2">Lillian Call Answering Coverage</div>
              <div className="text-4xl font-bold text-ink">{lillianWins}<span className="text-xl text-ink-soft">/{comparisonRows.length}</span></div>
              <div className="text-ink-soft text-sm">Categories Won</div>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-page border-2 border-ink-soft p-6 rounded-lg text-center">
              <div className="text-ink-soft font-semibold mb-2">Traditional Answering Service</div>
              <div className="text-4xl font-bold text-ink">{traditionalWins}<span className="text-xl text-ink-soft">/{comparisonRows.length}</span></div>
              <div className="text-ink-soft text-sm">Categories Won</div>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="bg-red-900/20 border-2 border-red-500 p-6 rounded-lg text-center">
              <div className="text-red-400 font-semibold mb-2">Monthly Cost Difference</div>
              <div className="text-4xl font-bold text-ink">$2,800</div>
              <div className="text-ink-soft text-sm">More expensive vs Lillian</div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Full Comparison Table */}
      <section className="py-20 bg-page">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-ink mb-8 text-center">Feature-by-Feature Breakdown</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b-2 border-accent">
                  <th className="py-4 text-ink-soft font-semibold w-1/3">Feature</th>
                  <th className="py-4 text-accent font-semibold w-1/3">Lillian Call Answering Coverage</th>
                  <th className="py-4 text-ink-soft font-semibold w-1/3">Traditional Answering Service</th>
                </tr>
              </thead>
              <tbody className="text-ink-soft">
                {comparisonRows.map((row, i) => (
                  <tr key={i} className="border-b border-line">
                    <td className="py-4"><strong className="text-ink">{row.feature}</strong></td>
                    <td className="py-4">
                      <div className="flex items-start">
                        <CheckCircle className="h-4 w-4 text-green-400 mr-2 mt-1 flex-shrink-0" />
                        <span className={row.winner === 'lillian' ? 'text-ink' : ''}>{row.lillian}</span>
                      </div>
                    </td>
                    <td className="py-4">
                      <div className="flex items-start">
                        {row.winner === 'traditional' ? (
                          <CheckCircle className="h-4 w-4 text-green-400 mr-2 mt-1 flex-shrink-0" />
                        ) : (
                          <XCircle className="h-4 w-4 text-red-400 mr-2 mt-1 flex-shrink-0" />
                        )}
                        <span>{row.traditional}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Cost Breakdown */}
      <section className="py-20 bg-surface">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-ink mb-8 text-center">The Hidden Cost Problem</h2>
          <p className="text-lg text-ink-soft text-center mb-8">
            Most HVAC contractors do not realize how much the <strong className="text-ink">"extras"</strong> add up. Here is the real all-in cost comparison during peak season (January or July).
          </p>

          <div className="space-y-3">
            {costBreakdown.map((row, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: i % 2 === 0 ? -10 : 10 }}
                whileInView={{ opacity: 1, x: 0 }}
                className={`flex justify-between items-center p-4 rounded-lg ${
                  row.label.includes('TOTAL') ? 'bg-red-900/20 border border-red-500' : 
                  row.label.includes('Lillian') ? 'bg-green-900/20 border border-green-500' :
                  'bg-page border border-line'
                }`}
              >
                <div>
                  <div className={`font-semibold ${row.label.includes('Lillian') || row.label.includes('TOTAL') ? 'text-ink' : 'text-ink-soft'}`}>{row.label}</div>
                  <div className="text-sm text-ink-soft">{row.notes}</div>
                </div>
                <div className={`text-xl font-bold ${row.label.includes('Lillian') ? 'text-green-400' : row.label.includes('TOTAL') ? 'text-red-400' : 'text-ink-soft'}`}>{row.price}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ROI Analysis */}
      <section className="py-20 bg-page">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-ink mb-6 text-center">What happens to the call after it is answered</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-surface border border-red-500/30 p-6 rounded-lg">
              <div className="flex items-center mb-4"><AlertTriangle className="h-6 w-6 text-red-400 mr-2" /><span className="text-ink font-semibold">Traditional Answering Service</span></div>
              <ul className="space-y-3 text-ink-soft">
                <li>Takes messages. You still call back to book.</li>
                <li>No calendar integration, so double-bookings still happen.</li>
                <li>Operators ask generic "May I take a message?" scripts.</li>
                <li>After-hours calls cost 2-3x more per minute.</li>
                <li>You pay $4,050/month for a message-taking service.</li>
              </ul>
              <div className="mt-4 text-sm text-ink-soft">You pay for a message. The callback, the booking and the follow-up are still yours.</div>
            </div>
            <div className="bg-surface border border-green-500/30 p-6 rounded-lg">
              <div className="flex items-center mb-4"><Shield className="h-6 w-6 text-green-400 mr-2" /><span className="text-ink font-semibold">Lillian Call Answering Coverage</span></div>
              <ul className="space-y-3 text-ink-soft">
                <li>Books appointments directly into your calendar.</li>
                <li>Qualifies emergencies and routes instantly.</li>
                <li>Answers with HVAC-specific knowledge on first contact.</li>
                <li>24/7/365 at the same flat rate, with no surge pricing.</li>
                <li>You pay from $497/month for a revenue-capturing system.</li>
              </ul>
              <div className="mt-4 text-sm text-ink-soft">From $497/month, 300 to 1,200 AI minutes. What it returns depends on your call volume and ticket size. We work that arithmetic with your numbers on the call, and label it an estimate.</div>
            </div>
          </div>
        </div>
      </section>

      
      {/* FAQ */}
      <section className="py-20 bg-page">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-ink mb-8 text-center">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {[
              { q: 'Can I use both? after-hours call coverage plus answering service as backup?', a: 'You can, but you will not need to. The system handles unlimited calls simultaneously. In the rare edge case where a human touch is needed, the system can transfer the call to your office. Most contractors cancel their answering service entirely within the first 60 days.' },
              { q: 'What happens if the system does not understand a customer?', a: 'The system is trained on 10,000+ HVAC conversations. For the 1-2% of calls that fall outside its confidence threshold, it transfers to a pre-configured number (your cell, dispatcher, or office) with a full transcript of the conversation so far.' },
              { q: 'Does it work with my existing HVAC software?', a: 'Yes. The system integrates with Google Calendar, Outlook, and most major scheduling platforms via Zapier. For proprietary systems, we build a custom webhook during your 48-hour setup window.' },
              { q: 'How fast can I cancel my current answering service?', a: 'Most answering services require 30 days notice. Book your Lillian demo today, and we can have the system live within 48 hours of your kickoff call. Cancel your old service once you see the system handling calls.' },
            ].map((faq, i) => (
              <div key={i} className="bg-surface border border-accent p-6 rounded-lg">
                <h3 className="text-lg font-semibold text-ink mb-2">{faq.q}</h3>
                <p className="text-ink-soft">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Internal Links */}
      <section className="py-12 bg-surface">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-lg font-semibold text-ink mb-4">Continue Reading</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Link to="/hvac-receptionist-chicago" className="bg-page border border-accent p-4 rounded-lg hover:bg-page/80 transition-colors">
              <div className="text-accent font-semibold">Call Answering Coverage for HVAC Companies in Chicagoland →</div>
              <div className="text-ink-soft text-sm">The core money page with pricing, features, and demo booking.</div>
            </Link>
            <Link to="/hvac-missed-call-cost" className="bg-page border border-accent p-4 rounded-lg hover:bg-page/80 transition-colors">
              <div className="text-accent font-semibold">How Much Revenue HVAC Companies Lose From Missed Calls →</div>
              <div className="text-ink-soft text-sm">Interactive calculator showing your exact revenue loss.</div>
            </Link>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="cta-band py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-ink mb-4">See the Difference in 30 Minutes</h2>
          <p className="text-xl text-ink-soft mb-8">
            Book a free demo. We will simulate an HVAC emergency call and show you exactly how the system books the appointment while your competitor's phone rings to voicemail.
          </p>
          <Link to="/book-demo" className="inline-flex items-center bg-raise text-ink px-8 py-4 rounded-lg font-semibold text-lg hover:bg-accent hover:text-accent-ink transition-colors shadow-lg">
            Book Free HVAC Demo<ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default HvacAiVsAnsweringService;
