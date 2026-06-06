import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Phone, CheckCircle, XCircle, DollarSign, Clock, TrendingUp, Shield, Users, ArrowRight, Star, AlertTriangle } from 'lucide-react';

const HvacAiVsAnsweringService: React.FC = () => {
  const comparisonRows = [
    { feature: '24/7 Availability', lillian: 'Always on — every call answered', traditional: 'Often limited to business hours or charges extra for nights/weekends', winner: 'lillian' },
    { feature: 'Calendar Integration', lillian: 'Checks availability in real time and books directly into your schedule', traditional: 'Takes messages only; you callback to book manually', winner: 'lillian' },
    { feature: 'Emergency Triage', lillian: 'AI asks diagnostic questions and routes urgent calls to on-call tech instantly', traditional: 'Relays all messages without qualification', winner: 'lillian' },
    { feature: 'HVAC Industry Knowledge', lillian: 'Pre-trained on heating, cooling, and plumbing scripts', traditional: 'Generic scripts; operators learn your business over weeks', winner: 'lillian' },
    { feature: 'Setup Speed', lillian: '48 hours to go live', traditional: '1-2 weeks of onboarding and script review', winner: 'lillian' },
    { feature: 'Monthly Cost', lillian: '$1,250 flat (unlimited calls)', traditional: '$1,500-$3,000 + per-minute overage fees', winner: 'lillian' },
    { feature: 'Per-Call Charges', lillian: 'None — unlimited calls included', traditional: '$2-$5 per call; overages billed monthly', winner: 'lillian' },
    { feature: 'SMS Confirmations', lillian: 'Automatic text sent to customer with appointment details', traditional: 'Not included or charged as add-on', winner: 'lillian' },
    { feature: 'Monthly Reporting', lillian: 'Revenue recovered dashboard: calls answered, bookings made, revenue captured', traditional: 'Call volume count only — no conversion tracking', winner: 'lillian' },
    { feature: 'Scalability', lillian: 'Handles 10 calls or 100 calls simultaneously', traditional: 'Limited by number of human agents on shift', winner: 'lillian' },
    { feature: 'Hold Times', lillian: 'Zero — every call answered on first ring', traditional: '30-120 seconds during peak HVAC season', winner: 'lillian' },
    { feature: 'Human Warmth', lillian: 'Natural voice; 85% of callers do not realize it is AI', traditional: 'Genuine human empathy; can handle complex emotional situations', winner: 'traditional' },
  ];

  const costBreakdown = [
    { label: 'Traditional Answering Service (Base)', price: '$1,800/mo', notes: 'Standard plan with limited minutes' },
    { label: 'After-Hours Surcharge', price: '+$600/mo', notes: '6 PM - 8 AM coverage' },
    { label: 'Weekend Surcharge', price: '+$400/mo', notes: 'Saturday-Sunday coverage' },
    { label: 'Per-Minute Overage (avg 200 min)', price: '+$800/mo', notes: 'At $4/minute during busy season' },
    { label: 'Calendar Booking Add-On', price: '+$300/mo', notes: 'If offered at all' },
    { label: 'SMS Confirmation Add-On', price: '+$150/mo', notes: 'Per-message fees' },
    { label: 'TOTAL Traditional Cost', price: '$4,050/mo', notes: 'Real all-in cost during peak season' },
    { label: 'Lillian AI Receptionist', price: '$1,250/mo', notes: 'Everything included. Unlimited calls.' },
  ];

  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": "AI Receptionist vs HVAC Answering Service: Which One Actually Protects Your Revenue?",
    "author": { "@type": "Organization", "name": "Lillian Management LLC", "url": "https://lillianmgmt.com" },
    "publisher": { "@type": "Organization", "name": "Lillian Management LLC", "logo": { "@type": "ImageObject", "url": "https://lillianmgmt.com/Lillian_Head_White_192x192.png" } },
    "datePublished": "2025-01-20",
    "dateModified": "2025-01-20",
    "description": "Detailed side-by-side comparison of AI receptionist vs traditional HVAC answering service. Cost, features, ROI, and hidden fees analyzed for Chicagoland contractors.",
    "mainEntityOfPage": { "@type": "WebPage", "@id": "https://lillianmgmt.com/hvac-ai-vs-answering-service" }
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      { "@type": "Question", "name": "Is an AI receptionist cheaper than a traditional answering service?", "acceptedAnswer": { "@type": "Answer", "text": "Yes. The Lillian AI Receptionist is $1,250/month with unlimited calls. A traditional HVAC answering service averages $1,800-$4,050/month after after-hours surcharges, per-minute overages, and add-on fees." } },
      { "@type": "Question", "name": "Can an AI receptionist handle HVAC emergency calls?", "acceptedAnswer": { "@type": "Answer", "text": "Yes. The AI is trained on HVAC emergency triage scripts. It identifies keywords like 'no heat,' 'furnace out,' or 'AC broken' and routes the call directly to your on-call technician via SMS with full customer details." } },
      { "@type": "Question", "name": "Will HVAC customers know they are talking to AI?", "acceptedAnswer": { "@type": "Answer", "text": "In most cases, no. 85% of callers do not realize they are speaking with an AI. The voice is natural, the conversation flows, and the responses are trained on real HVAC scenarios." } },
      { "@type": "Question", "name": "Does the AI receptionist replace my dispatcher?", "acceptedAnswer": { "@type": "Answer", "text": "No. The AI handles overflow, after-hours, and missed calls. Your dispatcher focuses on crew coordination, scheduling, and dispatching during business hours. The AI makes your dispatcher more effective, not redundant." } }
    ]
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://lillianmgmt.com/" },
      { "@type": "ListItem", "position": 2, "name": "AI Receptionist vs HVAC Answering Service", "item": "https://lillianmgmt.com/hvac-ai-vs-answering-service" }
    ]
  };

  const lillianWins = comparisonRows.filter(r => r.winner === 'lillian').length;
  const traditionalWins = comparisonRows.filter(r => r.winner === 'traditional').length;

  return (
    <div className="pb-20 md:pb-0">
      <Helmet>
        <title>AI Receptionist vs HVAC Answering Service: Cost &amp; Features Comparison | Lillian Management LLC</title>
        <meta name="description" content="Detailed comparison: AI receptionist ($1,250/mo unlimited) vs traditional HVAC answering service ($4,050/mo with overages). Side-by-side features, ROI, and hidden fees for Chicagoland contractors." />
        <meta name="keywords" content="AI receptionist vs answering service, HVAC answering service comparison, AI answering service cost, HVAC call answering Chicago, answering service vs AI receptionist, best HVAC answering service" />
        <link rel="canonical" href="https://lillianmgmt.com/hvac-ai-vs-answering-service" />
        <meta property="og:title" content="AI Receptionist vs HVAC Answering Service" />
        <meta property="og:description" content="Side-by-side comparison of cost, features, and ROI. See which one actually protects your revenue." />
        <meta property="og:url" content="https://lillianmgmt.com/hvac-ai-vs-answering-service" />
        <script type="application/ld+json">{JSON.stringify(schema)}</script>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
      </Helmet>

      <section className="bg-[#03070a] py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-[#69d4ff] font-semibold mb-4">Head-to-Head Comparison for Chicagoland HVAC Contractors</motion.div>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-4xl sm:text-5xl font-bold text-white mb-6">
            AI Receptionist vs. HVAC Answering Service
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="text-xl text-[#a5c2cf] mb-8">
            One costs $1,250/month with unlimited calls. The other costs $4,050/month with hidden fees. Both claim to answer your phones. Only one actually books appointments while the customer is still on the line.
          </motion.p>
        </div>
      </section>

      {/* Scoreboard */}
      <section className="py-12 bg-[#032636]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="bg-[#03070a] border-2 border-[#69d4ff] p-6 rounded-lg text-center">
              <div className="text-[#69d4ff] font-semibold mb-2">Lillian AI Receptionist</div>
              <div className="text-4xl font-bold text-white">{lillianWins}<span className="text-xl text-[#a5c2cf]">/{comparisonRows.length}</span></div>
              <div className="text-[#a5c2cf] text-sm">Categories Won</div>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-[#03070a] border-2 border-[#a5c2cf] p-6 rounded-lg text-center">
              <div className="text-[#a5c2cf] font-semibold mb-2">Traditional Answering Service</div>
              <div className="text-4xl font-bold text-white">{traditionalWins}<span className="text-xl text-[#a5c2cf]">/{comparisonRows.length}</span></div>
              <div className="text-[#a5c2cf] text-sm">Categories Won</div>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="bg-red-900/20 border-2 border-red-500 p-6 rounded-lg text-center">
              <div className="text-red-400 font-semibold mb-2">Monthly Cost Difference</div>
              <div className="text-4xl font-bold text-white">$2,800</div>
              <div className="text-[#a5c2cf] text-sm">More expensive vs Lillian</div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Full Comparison Table */}
      <section className="py-20 bg-[#03070a]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white mb-8 text-center">Feature-by-Feature Breakdown</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b-2 border-[#69d4ff]">
                  <th className="py-4 text-[#a5c2cf] font-semibold w-1/3">Feature</th>
                  <th className="py-4 text-[#69d4ff] font-semibold w-1/3">Lillian AI Receptionist</th>
                  <th className="py-4 text-[#a5c2cf] font-semibold w-1/3">Traditional Answering Service</th>
                </tr>
              </thead>
              <tbody className="text-[#a5c2cf]">
                {comparisonRows.map((row, i) => (
                  <tr key={i} className="border-b border-[#032636]">
                    <td className="py-4"><strong className="text-white">{row.feature}</strong></td>
                    <td className="py-4">
                      <div className="flex items-start">
                        <CheckCircle className="h-4 w-4 text-green-400 mr-2 mt-1 flex-shrink-0" />
                        <span className={row.winner === 'lillian' ? 'text-white' : ''}>{row.lillian}</span>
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
      <section className="py-20 bg-[#032636]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white mb-8 text-center">The Hidden Cost Problem</h2>
          <p className="text-lg text-[#a5c2cf] text-center mb-8">
            Most HVAC contractors do not realize how much the <strong className="text-white">"extras"</strong> add up. Here is the real all-in cost comparison during peak season (January or July).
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
                  'bg-[#03070a] border border-[#032636]'
                }`}
              >
                <div>
                  <div className={`font-semibold ${row.label.includes('Lillian') || row.label.includes('TOTAL') ? 'text-white' : 'text-[#a5c2cf]'}`}>{row.label}</div>
                  <div className="text-sm text-[#a5c2cf]">{row.notes}</div>
                </div>
                <div className={`text-xl font-bold ${row.label.includes('Lillian') ? 'text-green-400' : row.label.includes('TOTAL') ? 'text-red-400' : 'text-[#a5c2cf]'}`}>{row.price}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ROI Analysis */}
      <section className="py-20 bg-[#03070a]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white mb-6 text-center">Which One Actually Makes You Money?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-[#032636] border border-red-500/30 p-6 rounded-lg">
              <div className="flex items-center mb-4"><AlertTriangle className="h-6 w-6 text-red-400 mr-2" /><span className="text-white font-semibold">Traditional Answering Service</span></div>
              <ul className="space-y-3 text-[#a5c2cf]">
                <li>Takes messages. You still call back to book.</li>
                <li>No calendar integration — double-bookings still happen.</li>
                <li>Operators ask generic "May I take a message?" scripts.</li>
                <li>After-hours calls cost 2-3x more per minute.</li>
                <li>You pay $4,050/month for a message-taking service.</li>
              </ul>
              <div className="mt-4 text-2xl font-bold text-red-400">ROI: Negative</div>
              <div className="text-sm text-[#a5c2cf]">You spend money to add delay.</div>
            </div>
            <div className="bg-[#032636] border border-green-500/30 p-6 rounded-lg">
              <div className="flex items-center mb-4"><Shield className="h-6 w-6 text-green-400 mr-2" /><span className="text-white font-semibold">Lillian AI Receptionist</span></div>
              <ul className="space-y-3 text-[#a5c2cf]">
                <li>Books appointments directly into your calendar.</li>
                <li>Qualifies emergencies and routes instantly.</li>
                <li>Answers with HVAC-specific knowledge on first contact.</li>
                <li>24/7/365 at the same flat rate — no surge pricing.</li>
                <li>You pay $1,250/month for a revenue-capturing system.</li>
              </ul>
              <div className="mt-4 text-2xl font-bold text-green-400">1,247% ROI</div>
              <div className="text-sm text-[#a5c2cf]">$37k revenue gain on $1,250 investment.</div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="py-20 bg-[#032636]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-[#03070a] border border-[#69d4ff] rounded-lg p-8">
            <div className="flex justify-center mb-4">{[...Array(5)].map((_, i) => <Star key={i} className="h-6 w-6 text-[#69d4ff] fill-current" />)}</div>
            <blockquote className="text-xl text-[#a5c2cf] italic mb-4">
              "We switched from a $2,800/month answering service to Lillian's AI. The answering service took messages. Lillian's AI <strong className="text-white">books appointments</strong>. That single difference added $28,000 to our monthly revenue. I should have done this years ago."
            </blockquote>
            <div className="text-white font-semibold">Sarah Martinez</div>
            <div className="text-[#a5c2cf]">Elite Plumbing Co — DuPage County, IL</div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-[#03070a]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white mb-8 text-center">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {[
              { q: 'Can I use both? AI receptionist plus answering service as backup?', a: 'You can, but you will not need to. The AI handles unlimited calls simultaneously. In the rare edge case where a human touch is needed, the AI can transfer the call to your office. Most contractors cancel their answering service entirely within the first 60 days.' },
              { q: 'What happens if the AI does not understand a customer?', a: 'The AI is trained on 10,000+ HVAC conversations. For the 1-2% of calls that fall outside its confidence threshold, it transfers to a pre-configured number (your cell, dispatcher, or office) with a full transcript of the conversation so far.' },
              { q: 'Does it work with my existing HVAC software?', a: 'Yes. The AI integrates with Google Calendar, Outlook, and most major scheduling platforms via Zapier. For proprietary systems, we build a custom webhook during your 48-hour setup window.' },
              { q: 'How fast can I cancel my current answering service?', a: 'Most answering services require 30 days notice. Book your Lillian demo today, and we can have the AI live within 48 hours of your kickoff call. Cancel your old service once you see the AI handling calls.' },
            ].map((faq, i) => (
              <div key={i} className="bg-[#032636] border border-[#69d4ff] p-6 rounded-lg">
                <h3 className="text-lg font-semibold text-white mb-2">{faq.q}</h3>
                <p className="text-[#a5c2cf]">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Internal Links */}
      <section className="py-12 bg-[#032636]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-lg font-semibold text-white mb-4">Continue Reading</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Link to="/hvac-receptionist-chicago" className="bg-[#03070a] border border-[#69d4ff] p-4 rounded-lg hover:bg-[#03070a]/80 transition-colors">
              <div className="text-[#69d4ff] font-semibold">AI Receptionist for HVAC Companies in Chicagoland →</div>
              <div className="text-[#a5c2cf] text-sm">The core money page with pricing, features, and demo booking.</div>
            </Link>
            <Link to="/hvac-missed-call-cost" className="bg-[#03070a] border border-[#69d4ff] p-4 rounded-lg hover:bg-[#03070a]/80 transition-colors">
              <div className="text-[#69d4ff] font-semibold">How Much Revenue HVAC Companies Lose From Missed Calls →</div>
              <div className="text-[#a5c2cf] text-sm">Interactive calculator showing your exact revenue loss.</div>
            </Link>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-gradient-to-r from-[#69d4ff] to-[#032636]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">See the Difference in 30 Minutes</h2>
          <p className="text-xl text-[#a5c2cf] mb-8">
            Book a free demo. We will simulate an HVAC emergency call and show you exactly how the AI books the appointment while your competitor's phone rings to voicemail.
          </p>
          <Link to="/book-demo" className="inline-flex items-center bg-white text-[#032636] px-8 py-4 rounded-lg font-semibold text-lg hover:bg-[#a5c2cf] transition-colors shadow-lg">
            Book Free HVAC Demo<ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default HvacAiVsAnsweringService;
