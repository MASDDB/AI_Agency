import React from 'react';
import RouteMetadata from '../components/RouteMetadata';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Target, Users, ArrowRight, Brain, Heart, Wrench } from 'lucide-react';

const About: React.FC = () => {
 const values = [
  { icon: Heart, title: 'Human-Centered', description: 'Fixing the leak should give your team time for the work that actually matters, which is serving customers. It should not replace the people behind your business.' },
  { icon: Target, title: 'Revenue-First', description: 'We focus on the gaps that quietly cost service businesses the most: missed calls, slow follow-up, and customer requests that slip through the cracks.' },
  { icon: Brain, title: 'Measured, Not Impressive', description: 'We use technology where it earns its keep and we measure everything. The recovered revenue is the point; the tool that found it is not.' },
  { icon: Users, title: 'Partnership Approach', description: 'We’re an early-stage company that treats every client as a partner. Your goals shape what we build, not the other way around.' },
 ];

 const aboutSchema = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  "name": "About Lillian Management LLC",
  "description": "Lillian Management LLC is an early-stage company building focused revenue recovery systems for HVAC, plumbing, and electrical contractors.",
  "url": "https://lillianmgmt.com/about",
  "breadcrumb": {
   "@type": "BreadcrumbList",
   "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://lillianmgmt.com/" },
    { "@type": "ListItem", "position": 2, "name": "About", "item": "https://lillianmgmt.com/about" }
   ]
  },
  "mainEntity": {
   "@type": "Organization",
   "name": "Lillian Management LLC",
   "founder": { "@type": "Person", "name": "Derrick Barnett" },
   "address": {
    "@type": "PostalAddress",
    "addressCountry": "US"
   },
   "url": "https://lillianmgmt.com",
   "telephone": "+1-888-725-8040",
   "email": "support@lillianmgmt.com"
  }
 };

 return (
  <div className="pb-20 md:pb-0">

    <RouteMetadata
    title="About Lillian Management | Hidden Profit Recovery for Service Businesses"
    description="Lillian Management helps Chicagoland service-business owners recover missed revenue and build a business that runs without them."
    robots="index, follow"
    />   <Helmet>
    <title>About Lillian Management LLC | Revenue Recovery for Service Businesses</title>
    <meta name="description" content="Lillian Management LLC is an early-stage company building focused revenue recovery systems for HVAC, plumbing, and electrical contractors. Founded by Derrick Barnett." />
    <meta name="keywords" content="Lillian Management, Derrick Barnett, revenue recovery, service revenue recovery, HVAC, plumbing, electrical contractors" />
    <link rel="canonical" href="https://lillianmgmt.com/about" />
    <meta property="og:title" content="About Lillian Management LLC | Revenue Recovery for Service Businesses" />
    <meta property="og:description" content="An early-stage company helping service businesses recover lost revenue from missed calls and slow follow-up. Founded by Derrick Barnett." />
    <meta property="og:url" content="https://lillianmgmt.com/about" />
    <script type="application/ld+json">{JSON.stringify(aboutSchema)}</script>
   </Helmet>

   <section className="bg-page py-16">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
     <div className="text-center">
      <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-4xl sm:text-5xl font-bold text-ink mb-6">About Lillian Management</motion.h1>
      <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="text-xl text-ink-soft max-w-3xl mx-auto">We help service businesses recover the revenue they lose to missed calls, slow follow-up, and customers that fall through the cracks.</motion.p>
     </div>
    </div>
   </section>

   <section className="py-20 bg-surface">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
     <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
      <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} className="space-y-6">
       <h2 className="text-3xl font-bold text-ink">Meet Derrick, Our Founder</h2>
       <p className="text-lg text-ink-soft">Lillian Management LLC was founded by Derrick Barnett. After seeing how often service businesses lose jobs they should have won because a call went unanswered, a customer was never followed up, or a customer was simply forgotten. He set out to build systems that close those gaps.</p>
       <p className="text-lg text-ink-soft">We’re an early-stage company, and we own that. That means we’re not running on a playbook we inherited. We’re building it with the contractors we work with, testing what actually moves revenue, and shipping the systems that prove themselves.</p>
       <p className="text-lg text-ink-soft">No inflated credentials, no invented track record. Just a clear focus on one problem: helping home-service businesses stop losing money to the conversations they never had.</p>
      </motion.div>
      <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} className="bg-page border border-accent rounded-lg p-8 text-ink">
       <div className="space-y-6">
        <div className="flex items-center space-x-4"><Wrench className="h-8 w-8 text-accent" /><div><h3 className="text-xl font-semibold">Built for the Trades</h3><p className="text-ink-soft">HVAC, plumbing, and electrical contractors who live and die by the phone ringing</p></div></div>
        <div className="flex items-center space-x-4"><Target className="h-8 w-8 text-accent" /><div><h3 className="text-xl font-semibold">One Clear Focus</h3><p className="text-ink-soft">Revenue recovery from missed calls and slow follow-up</p></div></div>
        <div className="flex items-center space-x-4"><Users className="h-8 w-8 text-accent" /><div><h3 className="text-xl font-semibold">Honest About Where We Are</h3><p className="text-ink-soft">An early-stage team building alongside its clients</p></div></div>
       </div>
      </motion.div>
     </div>
    </div>
   </section>

   <section className="py-20 bg-page">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
     <div className="text-center mb-12">
      <h2 className="text-3xl font-bold text-ink mb-4">The Problem We’re Built to Solve</h2>
      <p className="text-xl text-ink-soft max-w-3xl mx-auto">Every missed call is a job that went to someone else. Every slow follow-up is a customer who moved on. That.s the hidden profit we exist to recover.</p>
     </div>
     <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-surface border border-accent p-6 rounded-lg">
       <div className="bg-accent text-page w-12 h-12 rounded-full flex items-center justify-center mb-4"><Target className="h-6 w-6" /></div>
       <h3 className="text-xl font-semibold text-ink mb-3">Missed Calls Become Missed Jobs</h3>
       <p className="text-ink-soft">A contractor who can’t answer the phone loses the customer before the conversation ever starts. We build systems that pick up where the day gets in the way.</p>
      </motion.div>
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="bg-surface border border-accent p-6 rounded-lg">
       <div className="bg-accent text-page w-12 h-12 rounded-full flex items-center justify-center mb-4"><Brain className="h-6 w-6" /></div>
       <h3 className="text-xl font-semibold text-ink mb-3">Slow Follow-Up Loses Customers</h3>
       <p className="text-ink-soft">Customers go cold fast. We focus on fast, consistent follow-up so the business that responds first is the one that gets hired.</p>
      </motion.div>
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="bg-surface border border-accent p-6 rounded-lg">
       <div className="bg-accent text-page w-12 h-12 rounded-full flex items-center justify-center mb-4"><Users className="h-6 w-6" /></div>
       <h3 className="text-xl font-semibold text-ink mb-3">Old Customers Get Forgotten</h3>
       <p className="text-ink-soft">The customers you already have are your cheapest source of new work. We help you stay in touch instead of starting from zero every month.</p>
      </motion.div>
     </div>
    </div>
   </section>

   <section className="py-20 bg-surface">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
     <div className="text-center mb-12">
      <h2 className="text-3xl font-bold text-ink mb-4">Our Mission &amp; Values</h2>
      <p className="text-xl text-ink-soft max-w-3xl mx-auto">Help service businesses recover revenue they have already earned the right to, but never booked.</p>
     </div>
     <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      {values.map((value, index) => (
       <motion.div key={index} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.1 }} className="bg-page border border-accent p-6 rounded-lg">
        <value.icon className="h-10 w-10 text-accent mb-4" />
        <h3 className="text-xl font-semibold text-ink mb-3">{value.title}</h3>
        <p className="text-ink-soft">{value.description}</p>
       </motion.div>
      ))}
     </div>
    </div>
   </section>

   <section className="cta-band py-20">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
     <h2 className="text-3xl font-bold text-ink mb-4">Ready to Transform Your Business?</h2>
     <p className="text-xl text-ink-soft mb-8">See how focused revenue recovery fits the way your trade already works.</p>
     <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
      <Link to="/book-demo" className="inline-flex items-center bg-raise text-ink px-8 py-4 rounded-lg font-semibold text-lg hover:bg-accent hover:text-accent-ink transition-colors duration-200 shadow-lg hover:shadow-xl">Book a Demo<ArrowRight className="ml-2 h-5 w-5" /></Link>
      <Link to="/scorecard" className="inline-flex items-center bg-page text-ink border border-accent px-8 py-4 rounded-lg font-semibold text-lg hover:bg-surface transition-colors duration-200 shadow-lg hover:shadow-xl">Take the Free Scorecard<ArrowRight className="ml-2 h-5 w-5" /></Link>
     </div>
    </div>
   </section>
  </div>
 );
};

export default About;