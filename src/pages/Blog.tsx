import React from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { ArrowRight, Clock, Tag } from 'lucide-react';
import { Link } from 'react-router-dom';

const Blog: React.FC = () => {
 const blogPosts = [
  {
   title: 'How AI Receptionists Transform HVAC, Plumbing & Electrical Businesses',
   excerpt: 'Complete guide to implementing AI phone systems that capture every customer, qualify prospects instantly, and book appointments 24/7 for service contractors.',
   category: 'AI Technology',
   readTime: '8 min read',
   publishDate: 'March 15, 2024',
   slug: 'ai-receptionists-transform-hvac-plumbing-electrical-businesses'
  },
  {
   title: 'The $50,000 Problem: How Missed Calls Kill Service Business Revenue',
   excerpt: 'Shocking analysis reveals service contractors lose $50,000+ annually from missed calls. Learn the exact cost calculation and proven solutions.',
   category: 'Business Growth',
   readTime: '6 min read',
   publishDate: 'March 10, 2024',
   slug: 'missed-calls-cost-service-business-revenue-analysis'
  },
  {
   title: 'Database Reactivation Strategy: Turn Dead customers into $30k Monthly Revenue',
   excerpt: 'Step-by-step blueprint for reactivating cold customers using AI-powered campaigns. Real case study shows $30k in 60 days from old prospects.',
   category: 'Customer Acquisition',
   readTime: '10 min read',
   publishDate: 'March 5, 2024',
   slug: 'database-reactivation-strategy-dead-leads-30k-monthly-revenue'
  },
  {
   title: 'Why Traditional Answering Services Fail HVAC & Plumbing Contractors',
   excerpt: 'Detailed comparison of human vs AI answering services for contractors. Discover why 73% of service pros are switching to AI and the 5 critical limitations of traditional services.',
   category: 'Industry Insights',
   readTime: '7 min read',
   publishDate: 'February 28, 2024',
   slug: 'traditional-answering-services-fail-hvac-plumbing-contractors'
  },
  {
   title: 'AI vs Hiring Staff: Complete Cost Analysis for Service Contractors',
   excerpt: 'Comprehensive ROI analysis comparing AI automation vs hiring for HVAC, plumbing, and electrical businesses. Includes salary, benefits, training costs, and productivity metrics.',
   category: 'Cost Analysis',
   readTime: '12 min read',
   publishDate: 'February 20, 2024',
   slug: 'ai-vs-hiring-staff-cost-analysis-service-contractors'
  },
  {
   title: 'Case Study: How Chicago HVAC Company Added $47k Monthly Revenue with AI',
   excerpt: 'Complete breakdown of how Comfort Masters HVAC increased monthly revenue by $47,000 in 90 days. Includes exact strategies, costs, and results.',
   category: 'Case Study',
   readTime: '15 min read',
   publishDate: 'February 15, 2024',
   slug: 'chicago-hvac-company-47k-monthly-revenue-ai-case-study'
  }
 ];

 const blogSchema = {
  "@context": "https://schema.org",
  "@type": "Blog",
  "name": "Lillian Management Blog",
  "description": "Expert insights on AI automation, missed call solutions, customer reactivation, and growth strategies for HVAC, plumbing, and electrical contractors.",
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
    <title>Blog | AI Automation Insights for Service Contractors | Lillian Management LLC</title>
    <meta name="description" content="Expert articles on AI receptionists, missed call solutions, database reactivation, and growth strategies for HVAC, plumbing, and electrical contractors." />
    <meta name="keywords" content="AI receptionist blog, HVAC automation tips, plumbing business growth, contractor AI, service business blog, missed call solutions" />
    <link rel="canonical" href="https://lillianmgmt.com/blog" />
    <meta property="og:title" content="Blog | AI Automation Insights for Service Contractors" />
    <meta property="og:description" content="Expert articles on AI automation, missed call solutions, and growth strategies for service contractors." />
    <meta property="og:url" content="https://lillianmgmt.com/blog" />
    <meta property="og:type" content="blog" />
    <meta name="robots" content="index, follow" />
    <script type="application/ld+json">{JSON.stringify(blogSchema)}</script>
    <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
   </Helmet>

   {/* Hero */}
   <section className="bg-[#03070a] py-16">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
     <div className="text-center">
      <motion.h1
       initial={{ opacity: 0, y: 20 }}
       animate={{ opacity: 1, y: 0 }}
       className="text-4xl sm:text-5xl font-bold text-white mb-6"
      >
       The Lillian Management Blog
      </motion.h1>
      <motion.p
       initial={{ opacity: 0, y: 20 }}
       animate={{ opacity: 1, y: 0 }}
       transition={{ delay: 0.2 }}
       className="text-xl text-[#a5c2cf] max-w-3xl mx-auto"
      >
       Actionable strategies, industry insights, and case studies to help HVAC, plumbing, and electrical contractors grow with AI automation.
      </motion.p>
     </div>
    </div>
   </section>

   {/* Featured Article */}
   <section className="py-12 bg-[#032636]">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
     <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      className="bg-[#03070a] border border-[#69d4ff] rounded-lg overflow-hidden"
     >
      <div className="p-8 md:p-12">
       <div className="flex items-center gap-4 mb-4">
        <span className="bg-[#69d4ff] text-[#03070a] px-3 py-1 rounded-full text-sm font-semibold">Featured</span>
        <span className="text-sm text-[#a5c2cf]">{blogPosts[0].category}</span>
       </div>
       <h2 className="text-2xl md:text-3xl font-bold text-white mb-4 hover:text-[#69d4ff] transition-colors">
        <Link to={`/blog/${blogPosts[0].slug}`}>{blogPosts[0].title}</Link>
       </h2>
       <p className="text-lg text-[#a5c2cf] mb-6 max-w-3xl">{blogPosts[0].excerpt}</p>
       <div className="flex items-center gap-6">
        <div className="flex items-center text-sm text-[#a5c2cf]">
         <Clock className="h-4 w-4 mr-1" />
         {blogPosts[0].readTime}
        </div>
        <span className="text-sm text-[#a5c2cf]">{blogPosts[0].publishDate}</span>
        <Link
         to={`/blog/${blogPosts[0].slug}`}
         className="inline-flex items-center text-[#69d4ff] hover:text-white font-semibold ml-auto"
        >
         Read Article <ArrowRight className="ml-2 h-4 w-4" />
        </Link>
       </div>
      </div>
     </motion.article>
    </div>
   </section>

   {/* All Articles */}
   <section className="py-16 bg-[#03070a]">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
     <h2 className="text-2xl font-bold text-white mb-8">All Articles</h2>
     <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {blogPosts.map((post, index) => (
       <motion.article
        key={index}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.05 }}
        className="bg-[#032636] border border-[#69d4ff]/30 rounded-lg overflow-hidden hover:border-[#69d4ff] transition-all duration-300 group"
       >
        <div className="p-6">
         <div className="flex items-center justify-between mb-3">
          <span className="inline-flex items-center text-sm text-[#69d4ff] font-semibold">
           <Tag className="h-3 w-3 mr-1" />
           {post.category}
          </span>
          <span className="inline-flex items-center text-sm text-[#a5c2cf]">
           <Clock className="h-3 w-3 mr-1" />
           {post.readTime}
          </span>
         </div>
         <h3 className="text-lg font-semibold text-white mb-3 group-hover:text-[#69d4ff] transition-colors leading-tight">
          <Link to={`/blog/${post.slug}`}>{post.title}</Link>
         </h3>
         <p className="text-[#a5c2cf] text-sm mb-4 line-clamp-3">{post.excerpt}</p>
         <div className="flex items-center justify-between pt-4 border-t border-[#03070a]">
          <span className="text-sm text-[#a5c2cf]">{post.publishDate}</span>
          <Link
           to={`/blog/${post.slug}`}
           className="inline-flex items-center text-[#69d4ff] hover:text-white text-sm font-semibold transition-colors"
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
   <section className="py-16 bg-[#032636]">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
     <div className="text-center mb-10">
      <h2 className="text-2xl font-bold text-white mb-3">Explore Our Services</h2>
      <p className="text-[#a5c2cf]">See how our AI solutions solve the problems discussed in these articles</p>
     </div>
     <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <Link to="/services" className="bg-[#03070a] border border-[#69d4ff]/30 hover:border-[#69d4ff] p-6 rounded-lg transition-all duration-300 group">
       <h3 className="text-lg font-semibold text-white group-hover:text-[#69d4ff] transition-colors mb-2">Our Services</h3>
       <p className="text-sm text-[#a5c2cf]">24/7 AI Receptionist, Cash Boost campaigns, and Review Management for contractors.</p>
      </Link>
      <Link to="/industries" className="bg-[#03070a] border border-[#69d4ff]/30 hover:border-[#69d4ff] p-6 rounded-lg transition-all duration-300 group">
       <h3 className="text-lg font-semibold text-white group-hover:text-[#69d4ff] transition-colors mb-2">Industries We Serve</h3>
       <p className="text-sm text-[#a5c2cf]">HVAC, plumbing, electrical, and general contractor automation solutions.</p>
      </Link>
      <Link to="/book-demo" className="bg-[#03070a] border border-[#69d4ff]/30 hover:border-[#69d4ff] p-6 rounded-lg transition-all duration-300 group">
       <h3 className="text-lg font-semibold text-white group-hover:text-[#69d4ff] transition-colors mb-2">Book a Demo</h3>
       <p className="text-sm text-[#a5c2cf]">See our AI receptionist in action with your company name and services.</p>
      </Link>
     </div>
    </div>
   </section>

   {/* CTA */}
   <section className="py-16 bg-gradient-to-r from-[#69d4ff] to-[#032636]">
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
     <h2 className="text-3xl font-bold text-white mb-4">Ready to Stop Losing Revenue?</h2>
     <p className="text-xl text-white/80 mb-8">Book a free consultation to see how AI automation applies to your business.</p>
     <Link
      to="/book-demo"
      className="inline-flex items-center bg-white text-[#032636] px-8 py-4 rounded-lg font-semibold text-lg hover:bg-[#a5c2cf] transition-colors duration-200 shadow-lg hover:shadow-xl"
     >
      Book Free Consultation <ArrowRight className="ml-2 h-5 w-5" />
     </Link>
    </div>
   </section>
  </div>
 );
};

export default Blog;
