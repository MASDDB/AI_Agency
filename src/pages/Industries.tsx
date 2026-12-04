import React from 'react';
import RouteMetadata from '../components/RouteMetadata';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Wrench, Droplets, Zap, Wind, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Industries: React.FC = () => {
  const industries = [
    {
      icon: Wind,
      title: 'HVAC Contractors',
      heroImage: 'https://images.pexels.com/photos/32497161/pexels-photo-32497161.jpeg?auto=compress&cs=tinysrgb&w=800',
      painPoints: [
        'Emergency calls at all hours',
        'Seasonal demand fluctuations',
        'Complex scheduling for installations',
        'High-value jobs require quick response'
      ],
      solution: 'We start with a hidden profit assessment to find where HVAC customers are slipping through the cracks, then build speed-to-customer follow-up so every inquiry gets a fast response. For existing customers, database reactivation reaches out to past clients due for seasonal maintenance or system upgrades.',
      keywords: ['HVAC contractors', 'air conditioning repair', 'heating installation', 'emergency HVAC', 'HVAC scheduling']
    },
    {
      icon: Droplets,
      title: 'Plumbing Services',
      heroImage: 'https://images.pexels.com/photos/6419128/pexels-photo-6419128.jpeg?auto=compress&cs=tinysrgb&w=800',
      painPoints: [
        'Emergency plumbing calls',
        'Water damage urgency',
        'Difficult to qualify job size over phone',
        'Customers need immediate response'
      ],
      solution: 'A hidden profit assessment identifies which customer requests never get followed up on. Speed-to-customer follow-up ensures every call and form submission gets a prompt response, and database reactivation re-engages past customers who may need repiping, water heater replacement, or annual maintenance.',
      keywords: ['plumbing contractors', 'emergency plumber', 'pipe repair', 'water heater installation', 'plumbing scheduling']
    },
    {
      icon: Zap,
      title: 'Electrical Contractors',
      heroImage: 'https://images.pexels.com/photos/257736/pexels-photo-257736.jpeg?auto=compress&cs=tinysrgb&w=800',
      painPoints: [
        'Safety-critical emergency calls',
        'Complex project estimations',
        'Permit and inspection scheduling',
        'Residential vs. commercial needs'
      ],
      solution: 'We run a hidden profit assessment to find untracked electrical customers and missed follow-ups. Speed-to-customer follow-up keeps residential and commercial inquiries moving, and database reactivation reconnects with past clients due for safety inspections, panel upgrades, or code-compliance work.',
      keywords: ['electrical contractors', 'emergency electrician', 'electrical installation', 'commercial electrical', 'electrical scheduling']
    },
    {
      icon: Wrench,
      title: 'General Contractors',
      heroImage: 'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=800',
      painPoints: [
        'Multiple project types and sizes',
        'Long sales cycles',
        'Subcontractor coordination',
        'Permit and timeline management'
      ],
      solution: 'A hidden profit assessment surfaces where project inquiries stall or go unanswered. Speed-to-customer follow-up keeps long-cycle prospects engaged with timely check-ins, and database reactivation rekindles relationships with past clients planning renovations, additions, or commercial build-outs.',
      keywords: ['general contractors', 'construction scheduling', 'home renovation', 'commercial construction', 'contractor customers']
    }
  ];

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://lillianmgmt.com/" },
      { "@type": "ListItem", "position": 2, "name": "Industries", "item": "https://lillianmgmt.com/industries" }
    ]
  };

  return (
    <div className="pb-20 md:pb-0">

      <RouteMetadata
      title="Industries Served | HVAC, Plumbing, Roofing and Electrical | Lillian Management"
      description="Hidden profit recovery for HVAC contractors, plumbing companies, roofing companies and electrical contractors."
      robots="index, follow"
      />      <Helmet>
        <title>Hidden Profit Recovery for HVAC, Plumbing &amp; Electrical | Lillian Management LLC</title>
        <meta name="description" content="Industry-specific recovery systems for HVAC contractors, plumbing services, electrical contractors, and general contractors. Find and recover lost revenue with Lillian Management LLC." />
        <meta name="keywords" content="HVAC revenue recovery, plumbing revenue recovery, electrical contractor revenue recovery, general contractor revenue recovery, service industry recovery work" />
        <link rel="canonical" href="https://lillianmgmt.com/industries" />
        <meta property="og:title" content="Hidden Profit Recovery for HVAC, Plumbing &amp; Electrical" />
        <meta property="og:description" content="Industry-specific recovery systems for service contractors. Find and recover lost revenue." />
        <meta property="og:url" content="https://lillianmgmt.com/industries" />
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
      </Helmet>

      <section className="bg-page py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-4xl sm:text-5xl font-bold text-ink mb-6">We Specialize in Blue-Collar Industries</motion.h1>
            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="text-xl text-ink-soft max-w-3xl mx-auto mb-8">Where time = money, and every missed call is lost revenue. Our systems are built specifically for the unique challenges of service-based businesses.</motion.p>
          </div>
        </div>
      </section>

      {industries.map((industry, index) => (
        <section key={index} className={`py-20 ${index % 2 === 0 ? 'bg-surface' : 'bg-page'}`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''}`}>
              <motion.div initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }} whileInView={{ opacity: 1, x: 0 }} className={index % 2 === 1 ? 'lg:col-start-2' : ''}>
                <div className="flex items-center mb-6"><industry.icon className="h-12 w-12 text-accent mr-4" /><h2 className="text-3xl font-bold text-ink">{industry.title}</h2></div>
                <div className="mb-8">
                  <h3 className="text-xl font-semibold text-red-400 mb-4">Common Challenges:</h3>
                  <ul className="space-y-2">{industry.painPoints.map((point, idx) => (<li key={idx} className="flex items-start"><div className="w-2 h-2 bg-red-500 rounded-full mr-3 mt-2 flex-shrink-0"></div><span className="text-ink-soft">{point}</span></li>))}</ul>
                </div>
                <div className="mb-8"><h3 className="text-xl font-semibold text-accent mb-4">Our Approach:</h3><p className="text-ink-soft leading-relaxed">{industry.solution}</p></div>
              </motion.div>
              <motion.div initial={{ opacity: 0, x: index % 2 === 0 ? 20 : -20 }} whileInView={{ opacity: 1, x: 0 }} className={index % 2 === 1 ? 'lg:col-start-1' : ''}>
                <div className="relative">
                  <img src={industry.heroImage} alt={`${industry.title} professional at work`} className="w-full h-64 sm:h-80 object-cover rounded-lg shadow-lg" />
                  <div className="absolute inset-0 bg-sunken/50 rounded-lg"></div>
                  <div className="absolute bottom-4 left-4 text-ink"><industry.icon className="h-8 w-8 mb-2" /><div className="text-lg font-semibold">{industry.title}</div></div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      ))}

      <section className="cta-band py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-ink mb-4">Ready to Dominate Your Industry?</h2>
          <p className="text-xl text-ink-soft mb-8">See exactly how our systems work for businesses like yours</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/book-demo" className="inline-flex items-center bg-raise text-ink px-8 py-4 rounded-lg font-semibold text-lg hover:bg-accent hover:text-accent-ink transition-colors duration-200 shadow-lg hover:shadow-xl">Book Industry Demo<ArrowRight className="ml-2 h-5 w-5" /></Link>
            <Link to="/blog" className="inline-flex items-center bg-transparent border-2 border-ink text-ink px-8 py-4 rounded-lg font-semibold text-lg hover:bg-raise hover:text-accent-ink transition-all duration-200">Read the Articles</Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Industries;