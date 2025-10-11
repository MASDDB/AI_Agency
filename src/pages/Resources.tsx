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
      description: 'Complete 25-page guide showing how HVAC, plumbing, and electrical contractors can use AI to double their bookings',
      type: 'PDF Guide',
      downloadUrl: '#'
    },
    {
      icon: FileText,
      title: 'ROI Calculator Worksheet',
      description: 'Calculate exactly how much money you\'re losing on missed calls and how AI can fix it',
      type: 'Excel Template',
      downloadUrl: '#'
    },
    {
      icon: FileText,
      title: 'AI Implementation Checklist',
      description: 'Step-by-step checklist to prepare your business for AI automation success',
      type: 'PDF Checklist',
      downloadUrl: '#'
    }
  ];

  const blogPosts = [
    {
      title: 'How AI Receptionists Are Revolutionizing Service Industries',
      excerpt: 'Discover why HVAC, plumbing, and electrical contractors are switching to AI receptionists and seeing 40% more bookings.',
      category: 'AI Technology',
      readTime: '5 min read',
      publishDate: 'March 15, 2024',
      slug: 'ai-receptionists-service-industries'
    },
    {
      title: 'The Hidden Cost of Missed Calls in Your Service Business',
      excerpt: 'Learn how much revenue you\'re actually losing when calls go unanswered and what you can do about it.',
      category: 'Business Growth',
      readTime: '7 min read',
      publishDate: 'March 10, 2024',
      slug: 'hidden-cost-missed-calls'
    },
    {
      title: 'Database Reactivation: Turn Cold Leads into Hot Prospects',
      excerpt: 'A proven strategy to revive your old leads and generate immediate revenue with zero upfront investment.',
      category: 'Lead Generation',
      readTime: '6 min read',
      publishDate: 'March 5, 2024',
      slug: 'database-reactivation-strategy'
    },
    {
      title: 'Why Traditional Answering Services Are Failing Service Pros',
      excerpt: 'The limitations of human answering services and why AI is the superior solution for service businesses.',
      category: 'Industry Insights',
      readTime: '4 min read',
      publishDate: 'February 28, 2024',
      slug: 'traditional-answering-services-failing'
    },
    {
      title: 'AI vs. Hiring: The True Cost Comparison for Service Businesses',
      excerpt: 'Compare the real costs of hiring additional staff versus implementing AI automation in your service business.',
      category: 'Cost Analysis',
      readTime: '8 min read',
      publishDate: 'February 20, 2024',
      slug: 'ai-vs-hiring-cost-comparison'
    },
    {
      title: 'Case Study: How ABC HVAC Added $37k Monthly with AI',
      excerpt: 'Deep dive into how one HVAC company transformed their business with AI automation in just 60 days.',
      category: 'Case Study',
      readTime: '10 min read',
      publishDate: 'February 15, 2024',
      slug: 'abc-hvac-case-study'
    }
  ];

  const mediaResources = [
    {
      icon: Video,
      title: 'AI Receptionist Demo Video',
      description: 'Watch a live demonstration of how our AI handles real customer calls',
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
      <section className="bg-gradient-to-br from-blue-50 to-purple-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6"
            >
              Free Resources for Service Professionals
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-xl text-gray-600 max-w-3xl mx-auto mb-8"
            >
              Guides, tools, and insights to help you grow your service business with AI automation
            </motion.p>
          </div>
        </div>
      </section>

      {/* Lead Magnets */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Free Downloads</h2>
            <p className="text-xl text-gray-600">Essential resources to get you started with AI automation</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {leadMagnets.map((resource, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-gradient-to-br from-blue-50 to-purple-50 p-6 rounded-lg border border-blue-200 hover:shadow-lg transition-shadow duration-200"
              >
                <resource.icon className="h-12 w-12 text-blue-600 mb-4" />
                <div className="text-sm text-blue-600 font-semibold mb-2">{resource.type}</div>
                <h3 className="text-xl font-semibold mb-3">{resource.title}</h3>
                <p className="text-gray-600 mb-6">{resource.description}</p>
                <button className="w-full inline-flex items-center justify-center bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-200">
                  <Download className="mr-2 h-5 w-5" />
                  Download Free
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Posts */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Latest Articles</h2>
            <p className="text-xl text-gray-600">Insights and strategies for service business growth</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post, index) => (
              <motion.article
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-200 overflow-hidden"
              >
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm text-blue-600 font-semibold">{post.category}</span>
                    <span className="text-sm text-gray-500">{post.readTime}</span>
                  </div>
                  <h3 className="text-xl font-semibold mb-3 hover:text-blue-600 transition-colors">
                    <a href={`/blog/${post.slug}`}>{post.title}</a>
                  </h3>
                  <p className="text-gray-600 mb-4">{post.excerpt}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">{post.publishDate}</span>
                    <a
                      href={`/blog/${post.slug}`}
                      className="inline-flex items-center text-blue-600 hover:text-blue-700 font-semibold"
                    >
                      Read More
                      <ArrowRight className="ml-1 h-4 w-4" />
                    </a>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Media Resources */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Video & Audio Resources</h2>
            <p className="text-xl text-gray-600">Visual and audio content to help you learn</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {mediaResources.map((resource, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-gray-50 p-6 rounded-lg hover:shadow-lg transition-shadow duration-200"
              >
                <div className="flex items-start">
                  <resource.icon className="h-12 w-12 text-blue-600 mr-4 flex-shrink-0" />
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-blue-600 font-semibold">{resource.type}</span>
                      <span className="text-sm text-gray-500">{resource.duration}</span>
                    </div>
                    <h3 className="text-xl font-semibold mb-3">{resource.title}</h3>
                    <p className="text-gray-600 mb-4">{resource.description}</p>
                    <button className="inline-flex items-center text-blue-600 hover:text-blue-700 font-semibold">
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
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Stay Updated</h2>
          <p className="text-xl text-blue-100 mb-8">
            Get weekly insights on AI automation and service business growth
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg border-0 focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-blue-600"
            />
            <button className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-50 transition-colors duration-200">
              Subscribe
            </button>
          </div>
          <p className="text-sm text-blue-100 mt-4">
            No spam. Unsubscribe anytime. Join 1,200+ service professionals.
          </p>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Ready to Implement What You've Learned?</h2>
          <p className="text-xl text-gray-600 mb-8">
            Book a free consultation to see how AI automation can transform your business
          </p>
          <Link
            to="/book-demo"
            className="inline-flex items-center bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl"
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