import React from 'react';
import { motion } from 'framer-motion';
import { 
  FileText, 
  Download, 
  Calendar, 
  ArrowRight,
  BookOpen,
  Video,
  Headphones
} from 'lucide-react';
import { Link } from 'react-router-dom';

const Resources: React.FC = () => {
  const leadMagnets = [
    {
      icon: FileText,
      title: 'The Service Pro\'s Guide to AI Automation',
      description: 'Complete 25-page guide showing how HVAC, plumbing, and electrical contractors can use automation to double their bookings',
      type: 'PDF Guide',
      downloadUrl: '#'
    },
    {
      icon: FileText,
      title: 'ROI Calculator Worksheet',
      description: 'Calculate exactly how much money you\'re losing on missed calls and how automation can fix it',
      type: 'Excel Template',
      downloadUrl: '#'
    },
    {
      icon: FileText,
      title: 'AI Implementation Checklist',
      description: 'Step-by-step checklist to prepare your business for automation success',
      type: 'PDF Checklist',
      downloadUrl: '#'
    }
  ];

  const blogPosts = [
    {
      title: 'How AI Receptionists Transform HVAC, Plumbing & Electrical Businesses',
      excerpt: 'Complete guide to implementing AI phone systems that capture every lead, qualify prospects instantly, and book appointments 24/7 for service contractors.',
      category: 'AI Technology',
      readTime: '8 min read',
      publishDate: 'March 15, 2024',
      slug: 'ai-receptionists-transform-hvac-plumbing-electrical-businesses'
    },
    {
      title: 'The $50,000 Problem: How Missed Calls Kill Service Business Revenue',
      excerpt: 'Shocking analysis reveals service contractors lose $50,000+ annually from missed calls. Learn the exact cost calculation and proven solutions to capture every opportunity.',
      category: 'Business Growth',
      readTime: '6 min read',
      publishDate: 'March 10, 2024',
      slug: 'missed-calls-cost-service-business-revenue-analysis'
    },
    {
      title: 'Database Reactivation Strategy: Turn Dead Leads into $30k Monthly Revenue',
      excerpt: 'Step-by-step blueprint for reactivating cold leads using AI-powered campaigns. Real case study shows how one HVAC company generated $30k in 60 days from old prospects.',
      category: 'Lead Generation',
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
      excerpt: 'Complete breakdown of how Comfort Masters HVAC implemented AI systems and increased monthly revenue by $47,000 in 90 days. Includes exact strategies, costs, and results.',
      category: 'Case Study',
      readTime: '15 min read',
      publishDate: 'February 15, 2024',
      slug: 'chicago-hvac-company-47k-monthly-revenue-ai-case-study'
    }
  ];

  const mediaResources = [
    {
      icon: Video,
      title: 'AI Receptionist Demo Video',
      description: 'Watch a live demonstration of how our 24/7 Receptionist handles real customer calls',
      type: 'Video',
      duration: '12 min'
    },
    {
      icon: Headphones,
      title: 'Service Pro Success Podcast',
      description: 'Weekly podcast featuring successful service professionals and their growth strategies',
      type: 'Podcast',
      duration: 'Weekly'
    }
  ];

  return (
    <div className="pb-20 md:pb-0">
      {/* Hero Section */}
      <section className="bg-[#03070a] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl sm:text-5xl font-bold text-white mb-6"
            >
              Free Resources for Service Professionals
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-xl text-[#a5c2cf] max-w-3xl mx-auto mb-8"
            >
              Guides, tools, and insights to help you grow your service business with automation
            </motion.p>
          </div>
        </div>
      </section>

      {/* Lead Magnets */}
      <section className="py-20 bg-[#032636]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">Free Downloads</h2>
            <p className="text-xl text-[#a5c2cf]">Essential resources to get you started with automation</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {leadMagnets.map((resource, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-[#03070a] border border-[#69d4ff] p-6 rounded-lg hover:shadow-lg transition-shadow duration-200"
              >
                <resource.icon className="h-12 w-12 text-[#69d4ff] mb-4" />
                <div className="text-sm text-[#69d4ff] font-semibold mb-2">{resource.type}</div>
                <h3 className="text-xl font-semibold text-white mb-3">{resource.title}</h3>
                <p className="text-[#a5c2cf] mb-6">{resource.description}</p>
                <button className="w-full inline-flex items-center justify-center bg-gradient-to-r from-[#69d4ff] to-[#032636] text-white px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition-all duration-200">
                  <Download className="mr-2 h-5 w-5" />
                  Download Free
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Posts */}
      <section id="latest-articles" className="py-20 bg-[#03070a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">Latest Articles</h2>
            <p className="text-xl text-[#a5c2cf]">Insights and strategies for service business growth</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post, index) => (
              <motion.article
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-[#032636] border border-[#69d4ff] rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-200 overflow-hidden"
              >
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm text-[#69d4ff] font-semibold">{post.category}</span>
                    <span className="text-sm text-[#a5c2cf]">{post.readTime}</span>
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-3 hover:text-[#69d4ff] transition-colors">
                    <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                  </h3>
                  <p className="text-[#a5c2cf] mb-4">{post.excerpt}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-[#a5c2cf]">{post.publishDate}</span>
                    <Link
                      to={`/blog/${post.slug}`}
                      className="inline-flex items-center text-[#69d4ff] hover:text-white font-semibold"
                    >
                      Read More
                      <ArrowRight className="ml-1 h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Media Resources */}
      <section className="py-20 bg-[#032636]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">Video & Audio Resources</h2>
            <p className="text-xl text-[#a5c2cf]">Visual and audio content to help you learn</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {mediaResources.map((resource, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-[#03070a] border border-[#69d4ff] p-6 rounded-lg hover:shadow-lg transition-shadow duration-200"
              >
                <div className="flex items-start">
                  <resource.icon className="h-12 w-12 text-[#69d4ff] mr-4 flex-shrink-0" />
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-[#69d4ff] font-semibold">{resource.type}</span>
                      <span className="text-sm text-[#a5c2cf]">{resource.duration}</span>
                    </div>
                    <h3 className="text-xl font-semibold text-white mb-3">{resource.title}</h3>
                    <p className="text-[#a5c2cf] mb-4">{resource.description}</p>
                    <button className="inline-flex items-center text-[#69d4ff] hover:text-white font-semibold">
                      Access Now
                      <ArrowRight className="ml-1 h-4 w-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-20 bg-gradient-to-r from-[#69d4ff] to-[#032636]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Stay Updated</h2>
          <p className="text-xl text-[#a5c2cf] mb-8">
            Get weekly insights on AI automation and service business growth
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg border-0 focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-[#69d4ff]"
            />
            <button className="bg-white text-[#032636] px-6 py-3 rounded-lg font-semibold hover:bg-[#a5c2cf] transition-colors duration-200">
              Subscribe
            </button>
          </div>
          <p className="text-sm text-[#a5c2cf] mt-4">
            No spam. Unsubscribe anytime. Join 1,200+ service professionals.
          </p>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[#03070a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to Implement What You've Learned?</h2>
          <p className="text-xl text-[#a5c2cf] mb-8">
            Book a free consultation to see how automation can transform your business
          </p>
          <Link
            to="/book-demo"
            className="inline-flex items-center bg-gradient-to-r from-[#69d4ff] to-[#032636] text-white px-8 py-4 rounded-lg font-semibold text-lg hover:opacity-90 transition-all duration-200 shadow-lg hover:shadow-xl"
          >
            <Calendar className="mr-2 h-5 w-5" />
            Book Free Consultation
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Resources;