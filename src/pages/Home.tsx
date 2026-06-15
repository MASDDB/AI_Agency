import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Phone, MessageSquare, TrendingUp, CheckCircle, ArrowRight, Star, Play, Calendar, Settings } from 'lucide-react';

const Home: React.FC = () => {
 const assessmentUrl = 'https://lillianmgmt.com';

 const socialProofLogos = ['HVAC Pro Solutions', 'Elite Plumbing Co', 'Spark Electric', 'Comfort Masters', 'Flow Right Plumbing'];

 const problemSolutions = [
  { problem: 'Missed Calls = Lost Revenue', solution: 'Our AI answers in 2 seconds', icon: Phone },
  { problem: 'Leads Go Cold Fast', solution: 'Automated follow-up sequences', icon: MessageSquare },
  { problem: 'No Time for Marketing', solution: 'AI manages your entire pipeline', icon: TrendingUp },
 ];

 const products = [
  { icon: Phone, title: 'No More Missed Calls', description: 'Our infrastructure answers calls, qualifies leads, and books appointments 24/7', features: ['Instant call pickup', 'Lead qualification', 'Calendar booking', 'SMS follow-up'] },
  { icon: MessageSquare, title: 'Cash Boost', description: 'Our infrastructure revives old leads with personalized campaigns', features: ['Zero upfront cost', 'Up to 50% revenue share', 'Proven templates', '2-week campaigns'] },
  { icon: Settings, title: 'Review Management', description: 'Our infrastructure automates review requests and reputation monitoring', features: ['Automated review requests', 'Review response templates', 'Reputation monitoring', 'Review funnel optimization'] },
 ];

 const caseStudies = [
  { company: 'ABC HVAC', result: '$37k/mo in booked jobs', improvement: '300% increase in qualified leads', timeframe: 'Within 60 days' },
  { company: 'Elite Plumbing', result: '$28k/mo additional revenue', improvement: '85% call answer rate', timeframe: 'First month' },
  { company: 'Spark Electric', result: '$45k/mo pipeline growth', improvement: '40% more appointments', timeframe: 'Within 90 days' },
 ];

 const homeSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "name": "AI Automation for HVAC, Plumbing & Electrical Contractors | Lillian Management LLC",
  "description": "Lillian Management LLC helps service businesses grow with 24/7 AI receptionists, revenue leak fix sprints, and automated follow-up systems. Free ShadowScanner audit.",
  "url": "https://lillianmgmt.com/",
  "breadcrumb": {
   "@type": "BreadcrumbList",
   "itemListElement": [{"@type": "ListItem", "position": 1, "name": "Home", "item": "https://lillianmgmt.com/"}]
  }
 };

 const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  "itemListElement": [
   { "@type": "Service", "position": 1, "name": "24/7 AI Receptionist", "brand": "Lillian Management LLC", "description": "Your AI voice agent answers every missed call, books appointments, and routes emergencies 24/7/365.", "areaServed": "United States", "provider": {"@type":"Organization","name":"Lillian Management LLC"}, "offers": [{"@type":"Offer","price":"750","priceCurrency":"USD","description":"One-time setup"}, {"@type":"Offer","price":"1250","priceCurrency":"USD","description":"Monthly service","priceFrequency":"P1M"}] },
   { "@type": "Service", "position": 2, "name": "Revenue Leak Fix Sprint", "brand": "Lillian Management LLC", "description": "Fix your top 3 revenue leaks in 30 days. Includes AI Receptionist setup.", "areaServed": "United States", "provider": {"@type":"Organization","name":"Lillian Management LLC"}, "offers": {"@type":"Offer","price":"3500","priceCurrency":"USD","description":"One-time 30-day sprint"} },
   { "@type": "Service", "position": 3, "name": "Hardening Sprint", "brand": "Lillian Management LLC", "description": "Systematize what works. Build the machine that scales.", "areaServed": "United States", "provider": {"@type":"Organization","name":"Lillian Management LLC"}, "offers": {"@type":"Offer","price":"5500","priceCurrency":"USD","description":"One-time sprint"} }
  ]
 };

 return (
  <div className="pb-20 md:pb-0">
   <Helmet>
    <title>AI Automation for HVAC, Plumbing & Electrical Contractors | Lillian Management LLC</title>
    <meta name="description" content="Lillian Management LLC helps service businesses grow with 24/7 AI receptionists, revenue leak fix sprints, and automated follow-up systems. Free ShadowScanner audit." />
    <meta name="keywords" content="AI receptionist, HVAC automation, plumbing automation, electrical contractor AI, service business automation, 24/7 answering service, lead reactivation, AI for contractors, missed call solution" />
    <link rel="canonical" href="https://lillianmgmt.com/" />
    <meta property="og:title" content="AI Automation for HVAC, Plumbing & Electrical Contractors | Lillian Management LLC" />
    <meta property="og:description" content="24/7 AI receptionists, revenue leak fix sprints, and automation for service businesses." />
    <meta property="og:url" content="https://lillianmgmt.com/" />
    <script type="application/ld+json">{JSON.stringify(homeSchema)}</script>
    <script type="application/ld+json">{JSON.stringify(serviceSchema)}</script>
   </Helmet>

   {/* Hero */}
   <section className="bg-[#03070a] py-16 relative overflow-hidden">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
     <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
      <div>
       <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">Your 24/7 Receptionist That Books Jobs While You Sleep</motion.h1>
       <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="text-xl text-[#a5c2cf] mb-8">Lillian Management helps HVAC, plumbing, and electrical pros fill their calendars automatically using our 24/7 Receptionist + Reactivation Campaigns.</motion.p>
       <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="flex flex-col sm:flex-row gap-4">
        <Link to="/book-demo" className="inline-flex items-center bg-gradient-to-r from-[#69d4ff] to-[#032636] text-white px-8 py-4 rounded-lg font-semibold text-lg hover:opacity-90 transition-all duration-200 shadow-lg hover:shadow-xl"><Calendar className="mr-2 h-5 w-5" />Book a Demo</Link>
        <button className="inline-flex items-center bg-white text-[#032636] px-8 py-4 rounded-lg font-semibold text-lg border-2 border-[#69d4ff] hover:bg-[#69d4ff] hover:text-white transition-all duration-200"><Play className="mr-2 h-5 w-5" />See How It Works</button>
       </motion.div>
      </div>
      <div className="relative">
       <div className="bg-[#03070a] border-2 border-[#69d4ff] rounded-lg p-8 text-white">
        <div className="text-center"><Phone className="h-16 w-16 mx-auto mb-4 text-white" /><h3 className="text-2xl font-bold mb-2">Receptionist Taking Call</h3><p className="text-[#a5c2cf]">"Hi, this is Lillian from ABC HVAC. I can help schedule your service call right now..."</p><div className="mt-4 flex items-center justify-center space-x-2"><div className="w-3 h-3 bg-[#69d4ff] rounded-full animate-pulse"></div><span className="text-sm">Live Call in Progress</span></div></div>
       </div>
      </div>
     </div>
    </div>
   </section>

   {/* Social Proof */}
   <section className="py-12 bg-[#032636] border-b border-[#03070a]">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
     <div className="text-center mb-8"><p className="text-[#a5c2cf] font-medium">Trusted by pros nationwide</p></div>
     <div className="grid grid-cols-2 md:grid-cols-5 gap-8 items-center">
      {socialProofLogos.map((logo, index) => (<div key={index} className="text-center"><div className="bg-[#03070a] rounded-lg p-4 h-16 flex items-center justify-center border border-[#69d4ff]"><span className="text-[#a5c2cf] font-semibold text-sm">{logo}</span></div></div>))}
     </div>
    </div>
   </section>

   {/* Problem → Promise */}
   <section className="py-20 bg-[#03070a]">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
     <div className="text-center mb-12"><h2 className="text-3xl font-bold text-white mb-4">Stop Losing Money on Missed Opportunities</h2></div>
     <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {problemSolutions.map((item, index) => (<motion.div key={index} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.1 }} className="text-center"><div className="bg-[#032636] p-6 rounded-lg shadow-lg border border-[#69d4ff]"><item.icon className="h-12 w-12 text-red-400 mx-auto mb-4" /><h3 className="text-lg font-semibold text-red-300 mb-2">{item.problem}</h3><div className="flex items-center justify-center my-4"><ArrowRight className="h-6 w-6 text-[#a5c2cf]" /></div><item.icon className="h-12 w-12 text-[#69d4ff] mx-auto mb-4" /><h3 className="text-lg font-semibold text-white">{item.solution}</h3></div></motion.div>))}
     </div>
    </div>
   </section>

   {/* Product Explainer */}
   <section className="py-20 bg-[#032636]">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
     <div className="text-center mb-12"><h2 className="text-3xl font-bold text-white mb-4">Your Complete Growth Engine</h2><p className="text-xl text-[#a5c2cf]">Three powerful tools working together to fill your calendar</p></div>
     <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {products.map((product, index) => (<motion.div key={index} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.1 }} className="bg-[#03070a] p-6 rounded-lg border border-[#69d4ff]"><product.icon className="h-12 w-12 text-[#69d4ff] mb-4" /><h3 className="text-xl font-semibold text-white mb-2">{product.title}</h3><p className="text-[#a5c2cf] mb-4">{product.description}</p><ul className="space-y-2">{product.features.map((feature, idx) => (<li key={idx} className="flex items-center text-sm text-[#a5c2cf]"><CheckCircle className="h-4 w-4 text-[#69d4ff] mr-2" />{feature}</li>))}</ul></motion.div>))}
     </div>
    </div>
   </section>

   {/* Case Studies */}
   <section className="py-20 bg-[#03070a]">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
     <div className="text-center mb-12"><h2 className="text-3xl font-bold text-white mb-4">Real Results from Real Businesses</h2><p className="text-xl text-[#a5c2cf]">See how our AI systems transformed these service companies</p></div>
     <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {caseStudies.map((study, index) => (<motion.div key={index} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.1 }} className="bg-[#032636] p-6 rounded-lg shadow-lg border border-[#69d4ff]"><div className="text-center"><h3 className="text-xl font-bold text-white mb-2">{study.company}</h3><div className="text-3xl font-bold text-[#69d4ff] mb-2">{study.result}</div><p className="text-[#a5c2cf] mb-2">{study.improvement}</p><p className="text-sm text-[#a5c2cf]">{study.timeframe}</p><div className="flex justify-center mt-4">{[...Array(5)].map((_, i) => (<Star key={i} className="h-5 w-5 text-[#69d4ff] fill-current" />))}</div></div></motion.div>))}
     </div>
    </div>
   </section>

   {/* CTA Strip */}
   <section className="py-20 bg-gradient-to-r from-[#69d4ff] to-[#032636]">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
     <h2 className="text-3xl font-bold text-white mb-4">Stop Losing Leads. Start Booking 24/7.</h2>
     <p className="text-xl text-[#a5c2cf] mb-8">Join hundreds of service professionals who never miss another opportunity</p>
     <div className="flex flex-col sm:flex-row gap-4 justify-center">
      <Link to="/book-demo" className="inline-flex items-center bg-white text-[#032636] px-8 py-4 rounded-lg font-semibold text-lg hover:bg-[#a5c2cf] transition-colors duration-200 shadow-lg hover:shadow-xl">Book Your Demo Now<ArrowRight className="ml-2 h-5 w-5" /></Link>
      <a href={assessmentUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center bg-transparent border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white hover:text-[#032636] transition-all duration-200">Take 2-Minute Assessment</a>
     </div>
    </div>
   </section>

   {/* Blog Links for SEO */}
   <section className="py-16 bg-[#03070a]">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
     <div className="text-center mb-10">
      <h2 className="text-2xl font-bold text-white mb-3">From the Blog</h2>
      <p className="text-[#a5c2cf]">Latest insights for service contractors</p>
     </div>
     <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <Link to="/blog/missed-calls-cost-service-business-revenue-analysis" className="bg-[#032636] border border-[#69d4ff]/30 hover:border-[#69d4ff] p-5 rounded-lg transition-all duration-300 group">
       <span className="text-xs text-[#69d4ff] font-semibold">Business Growth</span>
       <h3 className="text-white group-hover:text-[#69d4ff] font-semibold mt-1 mb-2 transition-colors">The $50,000 Problem: How Missed Calls Kill Revenue</h3>
       <span className="text-sm text-[#a5c2cf]">6 min read</span>
      </Link>
      <Link to="/blog/database-reactivation-strategy-dead-leads-30k-monthly-revenue" className="bg-[#032636] border border-[#69d4ff]/30 hover:border-[#69d4ff] p-5 rounded-lg transition-all duration-300 group">
       <span className="text-xs text-[#69d4ff] font-semibold">Lead Generation</span>
       <h3 className="text-white group-hover:text-[#69d4ff] font-semibold mt-1 mb-2 transition-colors">Database Reactivation: Turn Dead Leads into $30k/mo</h3>
       <span className="text-sm text-[#a5c2cf]">10 min read</span>
      </Link>
      <Link to="/blog/chicago-hvac-company-47k-monthly-revenue-ai-case-study" className="bg-[#032636] border border-[#69d4ff]/30 hover:border-[#69d4ff] p-5 rounded-lg transition-all duration-300 group">
       <span className="text-xs text-[#69d4ff] font-semibold">Case Study</span>
       <h3 className="text-white group-hover:text-[#69d4ff] font-semibold mt-1 mb-2 transition-colors">Chicago HVAC Company Added $47k Monthly with AI</h3>
       <span className="text-sm text-[#a5c2cf]">15 min read</span>
      </Link>
     </div>
     <div className="text-center mt-8">
      <Link to="/blog" className="inline-flex items-center text-[#69d4ff] hover:text-white font-semibold transition-colors">
       View All Articles <ArrowRight className="ml-2 h-4 w-4" />
      </Link>
     </div>
    </div>
   </section>
  </div>
 );
};

export default Home;
