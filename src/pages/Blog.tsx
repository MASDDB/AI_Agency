import React from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { ArrowRight, Clock, Tag } from 'lucide-react';
import { Link } from 'react-router-dom';

const Blog: React.FC = () => {
 const blogPosts = [
  {
   title: 'How Missed Calls Quietly Cost HVAC, Plumbing & Electrical Businesses',
   excerpt: 'What actually happens to a call your office cannot pick up, what it costs over a year, and how to tell whether your own numbers hide the same problem.',
   category: 'Revenue Recovery',
   readTime: '8 min read',
   publishDate: 'March 15, 2024',
   slug: 'ai-receptionists-transform-hvac-plumbing-electrical-businesses'
  },
  {
   title: 'The $50,000 Problem: How Missed Calls Kill Service Business Revenue',
   excerpt: 'How missed calls translate into lost jobs, how to work out your own number, and why buying more inquiries first usually makes it worse.',
   category: 'Business Growth',
   readTime: '6 min read',
   publishDate: 'March 10, 2024',
   slug: 'missed-calls-cost-service-business-revenue-analysis'
  },
  {
   title: 'Database Reactivation: Turning Past Customers into Booked Jobs',
   excerpt: 'A practical sequence for contacting past customers, with the arithmetic for estimating what your own list is worth before you spend anything.',
   category: 'Customer Acquisition',
   readTime: '10 min read',
   publishDate: 'March 5, 2024',
   slug: 'database-reactivation-strategy-dead-customers-30k-monthly-revenue'
  },
  {
   title: 'Why Traditional Answering Services Fail HVAC & Plumbing Contractors',
   excerpt: 'Where a traditional answering service stops short for a contractor, and the five questions to ask before you pay another monthly bill.',
   category: 'Industry Insights',
   readTime: '7 min read',
   publishDate: 'February 28, 2024',
   slug: 'traditional-answering-services-fail-hvac-plumbing-contractors'
  },
  {
   title: 'Another Hire or Better Follow-Up: A Cost Comparison for Service Contractors',
   excerpt: 'What it really costs to add a person, versus fixing the follow-up you already paid to create: salary, benefits, training, ramp time, and the work nobody owns.',
   category: 'Cost Analysis',
   readTime: '12 min read',
   publishDate: 'February 20, 2024',
   slug: 'ai-vs-hiring-staff-cost-analysis-service-contractors'
  }
 ];

 const blogSchema = {
  "@context": "https://schema.org",
  "@type": "Blog",
  "name": "Lillian Management Blog",
  "description": "Expert insights on hidden profit recovery, missed call solutions, customer reactivation, and growth strategies for HVAC, plumbing, and electrical contractors.",
  "url": "https://lillianmgmt.com/blog",
  "publisher": {
   "@type": "Organization",
   "name": "Lillian Management LLC",
   "url": "https://lillianmgmt.com"
  },
  "blogPost": blogPosts.map(post => ({
   "@type": "BlogPosting",
   "headline": post.title,
   "description": post.excerpt,
   "datePublished": post.publishDate,
   "author": { "@type": "Person", "name": "Derrick Barnett" },
   "url": `https://lillianmgmt.com/blog/${post.slug}`
  }))
 };

 const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
   { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://lillianmgmt.com/" },
   { "@type": "ListItem", "position": 2, "name": "Blog", "item": "https://lillianmgmt.com/blog" }
  ]
 };

 return (
  <div className="pb-20 md:pb-0">
   <Helmet>
    <title>Blog | Revenue Recovery Notes for Service Contractors | Lillian Management LLC</title>
    <meta name="description" content="Expert articles on after-hours call coverages, missed call solutions, database reactivation, and growth strategies for HVAC, plumbing, and electrical contractors." />
    <meta name="keywords" content="HVAC revenue recovery, missed call recovery, plumbing business growth, service business blog, estimate follow-up" />
    <link rel="canonical" href="https://lillianmgmt.com/blog" />
    <meta property="og:title" content="Blog | Revenue Recovery Notes for Service Contractors" />
    <meta property="og:description" content="Expert articles on hidden profit recovery, missed call solutions, and growth strategies for service contractors." />
    <meta property="og:url" content="https://lillianmgmt.com/blog" />
    <meta property="og:type" content="blog" />
    <meta name="robots" content="index, follow" />
    <script type="application/ld+json">{JSON.stringify(blogSchema)}</script>
    <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
   </Helmet>

   {/* Hero */}
   <section className="bg-page py-16">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
     <div className="text-center">
      <motion.h1
       initial={{ opacity: 0, y: 20 }}
       animate={{ opacity: 1, y: 0 }}
       className="text-4xl sm:text-5xl font-bold text-ink mb-6"
      >
       The Lillian Management Blog
      </motion.h1>
      <motion.p
       initial={{ opacity: 0, y: 20 }}
       animate={{ opacity: 1, y: 0 }}
       transition={{ delay: 0.2 }}
       className="text-xl text-ink-soft max-w-3xl mx-auto"
      >
       Practical reading for HVAC, plumbing, and electrical contractors who want to check the math inside their own business.
      </motion.p>
     </div>
    </div>
   </section>

   {/* Featured Article */}
   <section className="py-12 bg-surface">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
     <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      className="bg-page border border-accent rounded-lg overflow-hidden"
     >
      <div className="p-8 md:p-12">
       <div className="flex items-center gap-4 mb-4">
        <span className="bg-accent text-page px-3 py-1 rounded-full text-sm font-semibold">Featured</span>
        <span className="text-sm text-ink-soft">{blogPosts[0].category}</span>
       </div>
       <h2 className="text-2xl md:text-3xl font-bold text-ink mb-4 hover:text-accent transition-colors">
        <Link to={`/blog/${blogPosts[0].slug}`}>{blogPosts[0].title}</Link>
       </h2>
       <p className="text-lg text-ink-soft mb-6 max-w-3xl">{blogPosts[0].excerpt}</p>
       <div className="flex items-center gap-6">
        <div className="flex items-center text-sm text-ink-soft">
         <Clock className="h-4 w-4 mr-1" />
         {blogPosts[0].readTime}
        </div>
        <span className="text-sm text-ink-soft">{blogPosts[0].publishDate}</span>
        <Link
         to={`/blog/${blogPosts[0].slug}`}
         className="inline-flex items-center text-accent hover:text-ink font-semibold ml-auto"
        >
         Read Article <ArrowRight className="ml-2 h-4 w-4" />
        </Link>
       </div>
      </div>
     </motion.article>
    </div>
   </section>

   {/* All Articles */}
   <section className="py-16 bg-page">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
     <h2 className="text-2xl font-bold text-ink mb-8">All Articles</h2>
     <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {blogPosts.map((post, index) => (
       <motion.article
        key={index}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.05 }}
        className="bg-surface border border-accent/30 rounded-lg overflow-hidden hover:border-accent transition-all duration-300 group"
       >
        <div className="p-6">
         <div className="flex items-center justify-between mb-3">
          <span className="inline-flex items-center text-sm text-accent font-semibold">
           <Tag className="h-3 w-3 mr-1" />
           {post.category}
          </span>
          <span className="inline-flex items-center text-sm text-ink-soft">
           <Clock className="h-3 w-3 mr-1" />
           {post.readTime}
          </span>
         </div>
         <h3 className="text-lg font-semibold text-ink mb-3 group-hover:text-accent transition-colors leading-tight">
          <Link to={`/blog/${post.slug}`}>{post.title}</Link>
         </h3>
         <p className="text-ink-soft text-sm mb-4 line-clamp-3">{post.excerpt}</p>
         <div className="flex items-center justify-between pt-4 border-t border-line">
          <span className="text-sm text-ink-soft">{post.publishDate}</span>
          <Link
           to={`/blog/${post.slug}`}
           className="inline-flex items-center text-accent hover:text-ink text-sm font-semibold transition-colors"
          >
           Read <ArrowRight className="ml-1 h-3 w-3" />
          </Link>
         </div>
        </div>
       </motion.article>
      ))}
     </div>
    </div>
   </section>

   {/* Internal Links Section */}
   <section className="py-16 bg-surface">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
     <div className="text-center mb-10">
      <h2 className="text-2xl font-bold text-ink mb-3">Explore Our Services</h2>
      <p className="text-ink-soft">See how our recovery systems solve the problems discussed in these articles</p>
     </div>
     <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <Link to="/services" className="bg-page border border-accent/30 hover:border-accent p-6 rounded-lg transition-all duration-300 group">
       <h3 className="text-lg font-semibold text-ink group-hover:text-accent transition-colors mb-2">Our Services</h3>
       <p className="text-sm text-ink-soft">Hidden Profit Check-Up, Fast Response System, and Database Reactivation.</p>
      </Link>
      <Link to="/industries" className="bg-page border border-accent/30 hover:border-accent p-6 rounded-lg transition-all duration-300 group">
       <h3 className="text-lg font-semibold text-ink group-hover:text-accent transition-colors mb-2">Industries We Serve</h3>
       <p className="text-sm text-ink-soft">HVAC, plumbing, and electrical contractors in Chicagoland.</p>
      </Link>
      <Link to="/book-demo" className="bg-page border border-accent/30 hover:border-accent p-6 rounded-lg transition-all duration-300 group">
       <h3 className="text-lg font-semibold text-ink group-hover:text-accent transition-colors mb-2">Book a Demo</h3>
       <p className="text-sm text-ink-soft">See what happens to a request in your business today, start to finish.</p>
      </Link>
     </div>
    </div>
   </section>

   {/* CTA */}
   <section className="cta-band py-16">
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
     <h2 className="text-3xl font-bold text-ink mb-4">Ready to Stop Losing Revenue?</h2>
     <p className="text-xl text-ink/80 mb-8">Book a 30-minute review and we will tell you plainly whether there is money worth recovering.</p>
     <Link
      to="/book-demo"
      className="inline-flex items-center bg-raise text-ink px-8 py-4 rounded-lg font-semibold text-lg hover:bg-accent hover:text-accent-ink transition-colors duration-200 shadow-lg hover:shadow-xl"
     >
      Book Free Consultation <ArrowRight className="ml-2 h-5 w-5" />
     </Link>
    </div>
   </section>
  </div>
 );
};

export default Blog;
