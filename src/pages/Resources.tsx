import React from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { FileText, Download, Calendar, ArrowRight, Video, Headphones } from 'lucide-react';
import { Link } from 'react-router-dom';

const Resources: React.FC = () => {
 const leadMagnets = [
  { icon: FileText, title: 'The Service Pro\'s Guide to Recovering Hidden Profit', description: 'A plain guide to finding hidden profit in HVAC, plumbing and electrical businesses, with the arithmetic shown', type: 'PDF Guide', downloadUrl: '#' },
  { icon: FileText, title: 'ROI Calculator Worksheet', description: 'Work out what unanswered calls cost you a year, using your own job value and call volume', type: 'Excel Template', downloadUrl: '#' },
  { icon: FileText, title: 'First 30 Days Checklist', description: 'What to gather before you fix the first leak, so the result can be measured', type: 'PDF Checklist', downloadUrl: '#' }
 ];

 const mediaResources = [
  { icon: Video, title: 'Call Answering Coverage Demo Video', description: 'Watch a live demonstration of how our 24/7 Receptionist handles real customer calls', type: 'Video', duration: '12 min' },
  { icon: Headphones, title: 'Service Pro Success Podcast', description: 'Weekly podcast featuring successful service professionals and their growth strategies', type: 'Podcast', duration: 'Weekly' }
 ];

 const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
   { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://lillianmgmt.com/" },
   { "@type": "ListItem", "position": 2, "name": "Resources", "item": "https://lillianmgmt.com/resources" }
  ]
 };

 return (
  <div className="pb-20 md:pb-0">
   <Helmet>
    <title>Free Resources for Service Professionals | Lillian Management LLC</title>
    <meta name="description" content="Free guides, ROI calculators, and industry insights for HVAC, plumbing, and electrical contractors looking to recover the revenue they are losing with AI." />
    <meta name="keywords" content="service business guides, HVAC resources, hidden profit guides" />
    <link rel="canonical" href="https://lillianmgmt.com/resources" />
    <meta property="og:title" content="Free Resources for Service Professionals | Lillian Management LLC" />
    <meta property="og:description" content="Free guides, ROI calculators, and industry insights for service contractors." />
    <meta property="og:url" content="https://lillianmgmt.com/resources" />
    <meta property="og:type" content="website" />
    <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
   </Helmet>

   <section className="bg-page py-16">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
     <div className="text-center">
      <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-4xl sm:text-5xl font-bold text-ink mb-6">Free Resources for Service Professionals</motion.h1>
      <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="text-xl text-ink-soft max-w-3xl mx-auto mb-8">Guides, tools, and insights to help you grow your service business with recovery work</motion.p>
     </div>
    </div>
   </section>

   <section className="py-20 bg-surface">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
     <div className="text-center mb-12"><h2 className="text-3xl font-bold text-ink mb-4">Free Downloads</h2><p className="text-xl text-ink-soft">Essential resources to get you started with recovery work</p></div>
     <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {leadMagnets.map((resource, index) => (
       <motion.div key={index} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.1 }} className="bg-page border border-accent p-6 rounded-lg hover:shadow-lg transition-shadow duration-200">
        <resource.icon className="h-12 w-12 text-accent mb-4" />
        <div className="text-sm text-accent font-semibold mb-2">{resource.type}</div>
        <h3 className="text-xl font-semibold text-ink mb-3">{resource.title}</h3>
        <p className="text-ink-soft mb-6">{resource.description}</p>
        <button className="w-full inline-flex items-center justify-center btn btn-primary btn-sheen text-accent-ink px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition-all duration-200">
         <Download className="mr-2 h-5 w-5" />Download Free
        </button>
       </motion.div>
      ))}
     </div>
    </div>
   </section>

   <section className="py-16 bg-page">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
     <div className="text-center mb-12">
      <h2 className="text-3xl font-bold text-ink mb-4">Looking for Articles?</h2>
      <p className="text-xl text-ink-soft mb-6">Check out our blog for expert insights on hidden profit recovery and service business growth</p>
      <Link to="/blog" className="inline-flex items-center btn btn-primary btn-sheen text-accent-ink px-8 py-4 rounded-lg font-semibold text-lg hover:opacity-90 transition-all duration-200 shadow-lg hover:shadow-xl">
       Visit Our Blog <ArrowRight className="ml-2 h-5 w-5" />
      </Link>
     </div>
    </div>
   </section>

   <section className="py-20 bg-surface">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
     <div className="text-center mb-12"><h2 className="text-3xl font-bold text-ink mb-4">Video \u0026amp; Audio Resources</h2><p className="text-xl text-ink-soft">Visual and audio content to help you learn</p></div>
     <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      {mediaResources.map((resource, index) => (
       <motion.div key={index} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.1 }} className="bg-page border border-accent p-6 rounded-lg hover:shadow-lg">
        <div className="flex items-start">
         <resource.icon className="h-12 w-12 text-accent mr-4 flex-shrink-0" />
         <div className="flex-1">
          <div className="flex items-center justify-between mb-2"><span className="text-sm text-accent font-semibold">{resource.type}</span><span className="text-sm text-ink-soft">{resource.duration}</span></div>
          <h3 className="text-xl font-semibold text-ink mb-3">{resource.title}</h3>
          <p className="text-ink-soft mb-4">{resource.description}</p>
          <button className="inline-flex items-center text-accent hover:text-ink font-semibold">Access Now<ArrowRight className="ml-1 h-4 w-4" /></button>
         </div>
        </div>
       </motion.div>
      ))}
     </div>
    </div>
   </section>

   <section className="cta-band py-20">
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
     <h2 className="text-3xl font-bold text-ink mb-4">Stay Updated</h2>
     <p className="text-xl text-ink-soft mb-8">Get weekly insights on hidden profit recovery and service business growth</p>
     <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
      <input type="email" placeholder="Enter your email" className="flex-1 px-4 py-3 rounded-lg border-0" />
      <button className="bg-raise text-ink px-6 py-3 rounded-lg font-semibold hover:bg-accent hover:text-accent-ink transition-colors duration-200">Subscribe</button>
     </div>
     <p className="text-sm text-ink-soft mt-4">One email when there is something worth reading. No spam. Unsubscribe anytime.</p>
    </div>
   </section>

   <section className="py-20 bg-page">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
     <h2 className="text-3xl font-bold text-ink mb-4">Ready to Implement What You've Learned?</h2>
     <p className="text-xl text-ink-soft mb-8">Book a 30-minute review and we will show you where the money is most likely going missing</p>
     <Link to="/book-demo" className="inline-flex items-center btn btn-primary btn-sheen text-accent-ink px-8 py-4 rounded-lg font-semibold text-lg hover:opacity-90 transition-all duration-200 shadow-lg hover:shadow-xl">
      <Calendar className="mr-2 h-5 w-5" />Book Free Consultation
     </Link>
    </div>
   </section>
  </div>
 );
};

export default Resources;
