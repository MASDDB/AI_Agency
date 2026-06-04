import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { Phone, Mail, MapPin, Clock, ArrowRight } from 'lucide-react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    industry: '',
    monthlyRevenue: '',
    message: '',
  });

  const assessmentUrl = 'https://lillianmgmt.com';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you for your message! We\'ll get back to you within 24 hours.');
    setFormData({ name: '', email: '', phone: '', industry: '', monthlyRevenue: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const contactSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "name": "Contact Lillian Management LLC",
    "description": "Contact Lillian Management LLC for AI automation services. Phone: (888) 725-8040. Address: 18141 Dixie Hwy, Homewood, IL 60430.",
    "url": "https://lillianmgmt.com/contact",
    "mainEntity": {
      "@type": "LocalBusiness",
      "name": "Lillian Management LLC",
      "telephone": "+1-888-725-8040",
      "email": "derrick@lillianmgmt.com",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "18141 Dixie Hwy, Ste 202 #162",
        "addressLocality": "Homewood",
        "addressRegion": "IL",
        "postalCode": "60430",
        "addressCountry": "US"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": 41.5663,
        "longitude": -87.6503
      },
      "openingHoursSpecification": [
        { "@type": "OpeningHoursSpecification", "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday"], "opens": "09:00", "closes": "18:00" },
        { "@type": "OpeningHoursSpecification", "dayOfWeek": "Saturday", "opens": "10:00", "closes": "14:00" }
      ],
      "url": "https://lillianmgmt.com",
      "image": "https://lillianmgmt.com/Lillian_Head_White_192x192.png"
    }
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://lillianmgmt.com/" },
      { "@type": "ListItem", "position": 2, "name": "Contact", "item": "https://lillianmgmt.com/contact" }
    ]
  };

  return (
    <div className="pb-20 md:pb-0">
      <Helmet>
        <title>Contact Lillian Management LLC | Homewood, IL</title>
        <meta name="description" content="Contact Lillian Management LLC at (888) 725-8040 or visit our office at 18141 Dixie Hwy, Homewood, IL 60430. AI automation experts serving service businesses nationwide." />
        <meta name="keywords" content="contact Lillian Management, Homewood IL business, AI automation consultation, service business help, Cook County IL" />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://lillianmgmt.com/contact" />
        <meta property="og:title" content="Contact Lillian Management LLC | Homewood, IL" />
        <meta property="og:description" content="Contact Lillian Management LLC at (888) 725-8040. AI automation experts for HVAC, plumbing, electrical contractors." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://lillianmgmt.com/contact" />
        <meta name="geo.region" content="US-IL" />
        <meta name="geo.placename" content="Homewood" />
        <meta name="geo.position" content="41.5663;-87.6503" />
        <script type="application/ld+json">{JSON.stringify(contactSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
      </Helmet>

      {/* Hero Section */}
      <section className="bg-[#03070a] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl sm:text-5xl font-bold text-white mb-6"
            >
              Get in Touch
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-xl text-[#a5c2cf] max-w-3xl mx-auto"
            >
              Ready to transform your business with automation? We\'re here to help you get started. Based in Homewood, IL — serving service businesses nationwide.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Contact Information & Form */}
      <section className="py-20 bg-[#032636]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="space-y-8"
              itemscope itemtype="https://schema.org/LocalBusiness"
            >
              <div>
                <h2 className="text-3xl font-bold text-white mb-6">Let\'s Start a Conversation</h2>
                <p className="text-lg text-[#a5c2cf] mb-8">
                  We\'re excited to learn about your business and show you how automation can help you scale without stress. Reach out by phone, email, or the form below.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="bg-[#69d4ff] p-3 rounded-lg">
                    <Phone className="h-6 w-6 text-[#03070a]" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white">Phone</h3>
                    <a href="tel:+18887258040" className="text-[#a5c2cf] hover:text-white" itemprop="telephone">(888) 725-8040</a>
                    <p className="text-sm text-[#a5c2cf]">Monday - Friday, 9 AM - 6 PM CT</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-[#032636] border border-[#69d4ff] p-3 rounded-lg">
                    <Mail className="h-6 w-6 text-[#69d4ff]" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white">Email</h3>
                    <a href="mailto:derrick@lillianmgmt.com" className="text-[#a5c2cf] hover:text-white" itemprop="email">derrick@lillianmgmt.com</a>
                    <p className="text-sm text-[#a5c2cf]">We respond within 24 hours</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4" itemprop="address" itemscope itemtype="https://schema.org/PostalAddress">
                  <div className="bg-[#032636] border border-[#69d4ff] p-3 rounded-lg">
                    <MapPin className="h-6 w-6 text-[#69d4ff]" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white">Address</h3>
                    <p className="text-[#a5c2cf]">
                      <span itemprop="streetAddress">18141 Dixie Hwy, Ste 202 #162</span><br />
                      <span itemprop="addressLocality">Homewood</span>, <span itemprop="addressRegion">IL</span> <span itemprop="postalCode">60430</span>
                    </p>
                    <p className="text-sm text-[#a5c2cf]">Serving nationwide + local Cook &amp; Will County, IL</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-[#032636] border border-[#69d4ff] p-3 rounded-lg">
                    <Clock className="h-6 w-6 text-[#69d4ff]" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white">Business Hours</h3>
                    <p className="text-[#a5c2cf]">Monday - Friday: 9 AM - 6 PM CT</p>
                    <p className="text-[#a5c2cf]">Saturday: 10 AM - 2 PM CT</p>
                    <p className="text-sm text-[#a5c2cf]">Emergency support available 24/7</p>
                  </div>
                </div>
              </div>

              {/* Quick Assessment CTA */}
              <div className="bg-[#03070a] border border-[#69d4ff] p-6 rounded-lg">
                <h3 className="text-lg font-semibold text-white mb-2">Want Faster Results?</h3>
                <p className="text-[#a5c2cf] mb-4">
                  Skip the form and take our 2-minute assessment to get personalized automation recommendations instantly.
                </p>
                <a
                  href="https://lillianmgmt.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center bg-[#69d4ff] text-[#03070a] px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition-colors duration-200"
                >
                  Take the Assessment Instead
                  <ArrowRight className="ml-2 h-5 w-5" />
                </a>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="bg-[#03070a] border border-[#69d4ff] p-8 rounded-lg"
            >
              <h3 className="text-2xl font-bold text-white mb-6">Send Us a Message</h3>
              <form onSubmit={handleSubmit} className="space-y-6" aria-label="Contact form">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-white mb-2">Name *</label>
                    <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} required
                      className="w-full px-4 py-3 bg-[#032636] border border-[#69d4ff] text-white rounded-lg focus:ring-2 focus:ring-[#69d4ff] focus:border-transparent"
                      placeholder="Your full name" autoComplete="name" />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-white mb-2">Email *</label>
                    <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required
                      className="w-full px-4 py-3 bg-[#032636] border border-[#69d4ff] text-white rounded-lg focus:ring-2 focus:ring-[#69d4ff] focus:border-transparent"
                      placeholder="your@email.com" autoComplete="email" />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-white mb-2">Phone *</label>
                    <input type="tel" id="phone" name="phone" value={formData.phone} onChange={handleChange} required
                      className="w-full px-4 py-3 bg-[#032636] border border-[#69d4ff] text-white rounded-lg focus:ring-2 focus:ring-[#69d4ff] focus:border-transparent"
                      placeholder="(312) 555-0123" autoComplete="tel" />
                  </div>
                  <div>
                    <label htmlFor="industry" className="block text-sm font-medium text-white mb-2">Industry *</label>
                    <select id="industry" name="industry" value={formData.industry} onChange={handleChange} required
                      className="w-full px-4 py-3 bg-[#032636] border border-[#69d4ff] text-white rounded-lg focus:ring-2 focus:ring-[#69d4ff] focus:border-transparent">
                      <option value="">Select your industry</option>
                      <option value="hvac">HVAC</option>
                      <option value="plumbing">Plumbing</option>
                      <option value="electrical">Electrical</option>
                      <option value="contractor">General Contractor</option>
                      <option value="healthcare">Healthcare</option>
                      <option value="realestate">Real Estate</option>
                      <option value="agency">Agency</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="monthlyRevenue" className="block text-sm font-medium text-white mb-2">Monthly Revenue (Optional)</label>
                  <select id="monthlyRevenue" name="monthlyRevenue" value={formData.monthlyRevenue} onChange={handleChange}
                    className="w-full px-4 py-3 bg-[#032636] border border-[#69d4ff] text-white rounded-lg focus:ring-2 focus:ring-[#69d4ff] focus:border-transparent">
                    <option value="">Select revenue range</option>
                    <option value="0-10k">$0 - $10,000</option>
                    <option value="10k-25k">$10,000 - $25,000</option>
                    <option value="25k-50k">$25,000 - $50,000</option>
                    <option value="50k-100k">$50,000 - $100,000</option>
                    <option value="100k+">$100,000+</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-white mb-2">Message *</label>
                  <textarea id="message" name="message" value={formData.message} onChange={handleChange} required rows={4}
                    className="w-full px-4 py-3 bg-[#032636] border border-[#69d4ff] text-white rounded-lg focus:ring-2 focus:ring-[#69d4ff] focus:border-transparent"
                    placeholder="Tell us about your business and automation goals..." />
                </div>

                <button type="submit"
                  className="w-full bg-gradient-to-r from-[#69d4ff] to-[#032636] text-white py-3 px-6 rounded-lg font-semibold hover:opacity-90 transition-all duration-200 shadow-lg hover:shadow-xl">
                  Send Message
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
