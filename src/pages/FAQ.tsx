import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, HelpCircle, MessageCircle, Phone, Mail } from 'lucide-react';

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: "What is the Lillian 24/7 AI Receptionist?",
      answer: "It's an AI-powered phone system that answers calls, qualifies leads, books appointments, and handles customer inquiries around the clock. It integrates with your existing calendar and CRM, ensuring you never miss a revenue opportunity—even after hours or during peak times."
    },
    {
      question: "How does the Cash Boost reactivation campaign work?",
      answer: "We analyze your database of past leads and customers, then deploy personalized SMS and email sequences to re-engage dormant contacts. Our AI crafts individualized messages based on each contact's history, dramatically improving response rates compared to generic blasts."
    },
    {
      question: "What industries do you specialize in?",
      answer: "We primarily serve HVAC, plumbing, electrical, and other home service contractors. Our systems are built specifically for the unique challenges of local service businesses: seasonal demand, emergency calls, dispatcher coordination, and technician scheduling."
    },
    {
      question: "How long does implementation take?",
      answer: "Most clients are fully operational within 2-3 weeks. This includes AI training on your specific services and pricing, integration with your scheduling system, and live call testing. We handle the technical setup so you can focus on running your business."
    },
    {
      question: "Will the AI sound robotic?",
      answer: "Not at all. Our AI uses advanced voice synthesis that sounds remarkably natural. It can handle accents, interruptions, and complex conversations while maintaining your brand voice. Most callers don't realize they're speaking with AI."
    },
    {
      question: "What happens if the AI can't handle a call?",
      answer: "The AI is trained to recognize its limits. For complex situations or customers who specifically request a human, it seamlessly transfers the call to your team with full context provided. You can also set custom escalation rules for specific scenarios."
    },
    {
      question: "Do I need to change my existing phone number?",
      answer: "No. We can forward calls from your existing business number to our AI system, or provide a dedicated number if you prefer. Many clients use both—existing number for the AI receptionist and a new tracking number for marketing campaigns."
    },
    {
      question: "How do you measure ROI?",
      answer: "Our dashboard tracks every metric that matters: calls answered, appointments booked, leads reactivated, reviews generated, and revenue attributed to our systems. Most clients see positive ROI within the first 30 days, with typical results showing 2-5x return on investment."
    },
    {
      question: "Is there a contract or can I cancel anytime?",
      answer: "We offer both options. Our standard retainer is month-to-month with 30 days notice. For clients who prefer commitment, we offer annual agreements with discounted rates. We believe in earning your business every month through results."
    },
    {
      question: "How much does it cost?",
      answer: "Pricing depends on your call volume and the services you need. Our 24/7 AI Receptionist starts at a flat monthly rate, while our full Growth Engine (Receptionist + Cash Boost + Review Management) is priced as a comprehensive package. Book a demo for a customized quote based on your specific needs."
    }
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-[#03070a]">
      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-[#032636] px-4 py-2 mb-6 border border-[#69d4ff]/30">
              <HelpCircle className="h-4 w-4 text-[#69d4ff]" />
              <span className="text-sm font-medium text-[#69d4ff]">Got Questions?</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-6">
              Frequently Asked Questions
            </h1>
            <p className="text-lg text-[#a5c2cf] max-w-2xl mx-auto">
              Everything you need to know about our AI systems, implementation process, and how we help service businesses grow.
            </p>
          </motion.div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="pb-20 px-4">
        <div className="max-w-3xl mx-auto">
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="border border-[#032636] rounded-lg overflow-hidden bg-[#032636]/30"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full flex items-center justify-between p-5 text-left hover:bg-[#032636]/50 transition-colors duration-200"
                >
                  <span className="text-white font-semibold pr-4">{faq.question}</span>
                  <ChevronDown
                    className={`h-5 w-5 text-[#69d4ff] flex-shrink-0 transition-transform duration-200 ${
                      openIndex === index ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    openIndex === index ? 'max-h-96' : 'max-h-0'
                  }`}
                >
                  <div className="px-5 pb-5 text-[#a5c2cf] leading-relaxed">
                    {faq.answer}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Still Have Questions CTA */}
      <section className="pb-20 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-[#032636] rounded-xl p-8 sm:p-12 border border-[#69d4ff]/20 text-center"
          >
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
              Still Have Questions?
            </h2>
            <p className="text-[#a5c2cf] mb-8 max-w-xl mx-auto">
              Our team is ready to help you understand exactly how our AI systems can transform your business operations.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="/book-demo"
                className="bg-gradient-to-r from-[#69d4ff] to-[#032636] text-white px-8 py-3 rounded-lg font-semibold hover:opacity-90 transition-all duration-200 shadow-lg"
              >
                Book a Demo
              </a>
              <a
                href="/contact"
                className="border border-[#69d4ff]/40 text-[#69d4ff] px-8 py-3 rounded-lg font-semibold hover:bg-[#69d4ff]/10 transition-all duration-200"
              >
                Contact Us
              </a>
            </div>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-6 text-sm text-[#a5c2cf]">
              <a href="tel:888-725-8040" className="flex items-center gap-2 hover:text-[#69d4ff] transition-colors">
                <Phone className="h-4 w-4" />
                (888) 725-8040
              </a>
              <a href="mailto:derrick@lillianmgmt.com" className="flex items-center gap-2 hover:text-[#69d4ff] transition-colors">
                <Mail className="h-4 w-4" />
                derrick@lillianmgmt.com
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default FAQ;
