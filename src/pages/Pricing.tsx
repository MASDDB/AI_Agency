import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Star, ArrowRight, Shield, Package, Rocket, Brain, Settings } from 'lucide-react';

const Pricing: React.FC = () => {
  const [isAnnual, setIsAnnual] = useState(false);
  const assessmentUrl = 'https://effervescent-tiramisu-83b151.netlify.app';

  const plans = [
    {
      name: 'LaunchPad',
      icon: Package,
      score: '0–15',
      price: '$97',
      period: '/month',
      color: 'from-red-400 to-red-600',
      description: 'Ideal for solo founders or under $10K/month revenue',
      features: [
        'Free website build',
        'AI chatbot included',
        'Setup fee waived for online sign-up (normally $499)',
        'Live chat support',
        'Basic email automation',
        'Monthly strategy call',
      ],
      ctaText: 'Start With LaunchPad',
      ctaLink: '/basic-growth',
      bestFor: '$0–20K/mo',
    },
    {
      name: 'Momentum Engine',
      icon: Rocket,
      score: '16–30',
      price: '$497',
      period: '/month',
      color: 'from-yellow-400 to-yellow-600',
      description: 'Perfect for businesses making $10K–$50K/month',
      features: [
        'Multi-channel AI follow-up (email + SMS)',
        'Voice agent reactivation',
        'Custom landing page funnel',
        'CRM automation (basic)',
        'Email + phone support',
        'Weekly strategy calls',
      ],
      ctaText: 'Activate Momentum',
      ctaLink: '/growth-accelerator',
      bestFor: '$20–50K/mo',
      popular: true,
    },
    {
      name: 'AI Closer System',
      icon: Brain,
      score: '31–45',
      price: '$1,500',
      period: '/month',
      color: 'from-yellow-400 to-yellow-600',
      description: 'Ideal for $50K–$200K/mo companies needing scalable systems',
      features: [
        'Inbound + outbound AI phone agents',
        'CRM + pipeline integration',
        'Missed call text-back automation',
        'Full funnel + AI scripting',
        'Phone + success manager support',
        'Advanced analytics dashboard',
      ],
      ctaText: 'Deploy My AI System',
      ctaLink: '/ai-closer-system',
      bestFor: '$50–100K/mo',
    },
    {
      name: 'Infinity Stack',
      icon: Settings,
      score: '46–50',
      price: 'Custom',
      period: ' Pricing',
      color: 'from-green-400 to-green-600',
      description: 'Ideal for $200K/mo+ orgs or complex tech stacks',
      features: [
        'AI infrastructure mapped to your business workflows',
        'Zapier + n8n automation layers',
        'Custom integrations (GHL, CRMs, webhooks)',
        'Dedicated AI strategist + success plan',
        'White-label options',
        'Custom reporting & analytics',
      ],
      ctaText: 'Apply for Custom Build',
      ctaLink: '/custom-growth',
      bestFor: '$100K+/mo',
    },
  ];

  const comparisonFeatures = [
    {
      category: 'Setup & Implementation',
      features: [
        { name: 'AI Chatbot Setup', launchpad: '✅', momentum: '✅', closer: '✅', infinity: '✅' },
        { name: 'Voice Agent Reactivation', launchpad: '❌', momentum: '✅', closer: '✅', infinity: '✅' },
        { name: 'Outbound Phone Agents', launchpad: '❌', momentum: '❌', closer: '✅', infinity: '✅' },
        { name: 'CRM Integration', launchpad: 'Basic', momentum: 'Mid-tier', closer: 'Advanced', infinity: 'Custom' },
        { name: 'Missed Call Text-Back', launchpad: '❌', momentum: '❌', closer: '✅', infinity: '✅' },
        { name: 'Support Level', launchpad: 'Email', momentum: 'Email + Phone', closer: 'Phone + Success', infinity: 'Dedicated Team' },
        { name: 'Best Fit', launchpad: '$0–20K/mo', momentum: '$20–50K/mo', closer: '$50–100K/mo', infinity: '$100K+/mo' },
      ],
    },
  ];

  const testimonials = [
    {
      name: 'Mike Johnson',
      business: 'Johnson Construction',
      quote: 'The assessment perfectly matched me with the right AI system. Within 30 days, I had 40% more qualified appointments booked.',
      rating: 5,
    },
    {
      name: 'Sarah Williams',
      business: 'Williams Real Estate',
      quote: 'I was skeptical about the assessment, but it identified exactly what my business needed. The voice agent reactivated $50K in dead leads.',
      rating: 5,
    },
    {
      name: 'Tom Rodriguez',
      business: 'Rodriguez Coaching',
      quote: 'The assessment took 2 minutes but saved me months of trial and error. Got the perfect AI system for my coaching business.',
      rating: 5,
    },
  ];

  return (
    <div className="pb-20 md:pb-0">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-purple-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6"
            >
              Get the Right AI System Based On Your Business Needs
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-xl text-gray-600 max-w-4xl mx-auto mb-8"
            >
              Your custom plan is based on your 2-minute AI Automation Readiness Assessment. Here's how each plan aligns with your business's current growth stage.
            </motion.p>

            {/* Monthly/Annual Toggle */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="flex items-center justify-center mb-8"
            >
              <span className={`mr-3 ${!isAnnual ? 'text-blue-600 font-semibold' : 'text-gray-500'}`}>
                Monthly
              </span>
              <button
                onClick={() => setIsAnnual(!isAnnual)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  isAnnual ? 'bg-blue-600' : 'bg-gray-300'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    isAnnual ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
              <span className={`ml-3 ${isAnnual ? 'text-blue-600 font-semibold' : 'text-gray-500'}`}>
                Annual
              </span>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Pricing Plans */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {plans.map((plan, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`relative bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-200 ${
                  plan.popular ? 'border-2 border-purple-500 scale-105' : 'border border-gray-200'
                }`}
              >
                {plan.popular && (
                  <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                    <div className="bg-purple-500 text-white px-4 py-1 rounded-full text-sm font-semibold flex items-center">
                      <Star className="h-4 w-4 mr-1" />
                      Most Popular
                    </div>
                  </div>
                )}
                
                <div className="p-6">
                  <div className={`bg-gradient-to-r ${plan.color} text-white p-4 rounded-lg mb-6`}>
                    <div className="flex items-center mb-2">
                      <plan.icon className="h-8 w-8 mr-2" />
                      <h3 className="text-2xl font-bold">{plan.name}</h3>
                    </div>
                    <div className="text-sm opacity-90 mb-2">Score: {plan.score}</div>
                    <div className="flex items-baseline">
                      <span className="text-4xl font-bold">{plan.price}</span>
                      <span className="text-lg ml-1">{plan.period}</span>
                    </div>
                  </div>
                  
                  <p className="text-gray-600 mb-6">{plan.description}</p>
                  
                  <ul className="space-y-3 mb-6">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start">
                        <Check className="h-5 w-5 text-green-500 mr-3 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700 text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <div className="text-center mb-4">
                    <div className="text-sm text-gray-500">Best for: {plan.bestFor}</div>
                  </div>
                  
                  <a
                    href={plan.ctaLink}
                    className={`w-full inline-flex items-center justify-center px-6 py-3 rounded-lg font-semibold transition-all duration-200 ${
                      plan.popular
                        ? 'bg-purple-600 text-white hover:bg-purple-700'
                        : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                    }`}
                  >
                    {plan.ctaText}
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Feature Comparison</h2>
            <p className="text-xl text-gray-600">Compare what's included in each plan</p>
          </div>

          <div className="bg-white rounded-lg shadow-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Feature</th>
                    <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900">LaunchPad</th>
                    <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900">Momentum Engine</th>
                    <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900">AI Closer System</th>
                    <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900">Infinity Stack</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {comparisonFeatures[0].features.map((feature, index) => (
                    <tr key={index} className="hover:bg-gray-50">
                      <td className="px-6 py-4 text-sm font-medium text-gray-900">{feature.name}</td>
                      <td className="px-6 py-4 text-sm text-gray-600 text-center">{feature.launchpad}</td>
                      <td className="px-6 py-4 text-sm text-gray-600 text-center">{feature.momentum}</td>
                      <td className="px-6 py-4 text-sm text-gray-600 text-center">{feature.closer}</td>
                      <td className="px-6 py-4 text-sm text-gray-600 text-center">{feature.infinity}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* ROI Promise */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="bg-green-50 border border-green-200 rounded-lg p-8"
          >
            <Shield className="h-16 w-16 text-green-600 mx-auto mb-4" />
            <h2 className="text-3xl font-bold text-green-900 mb-6">Our ROI Promise</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
              <div>
                <div className="text-3xl font-bold text-green-600 mb-2">20%</div>
                <div className="text-green-700">More Appointments</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-green-600 mb-2">10+</div>
                <div className="text-green-700">Hours Saved Weekly</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-green-600 mb-2">60</div>
                <div className="text-green-700">Days to ROI</div>
              </div>
            </div>
            <p className="text-green-600">
              See measurable results within 60 days or we work for free until you do.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">What Our Clients Say</h2>
            <p className="text-xl text-gray-600">See how the assessment helped match them with the perfect AI system</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-6 rounded-lg shadow-lg"
              >
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-600 mb-4 italic">"{testimonial.quote}"</p>
                <div>
                  <p className="font-semibold">{testimonial.name}</p>
                  <p className="text-sm text-gray-500">{testimonial.business}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Take the Assessment to Get Matched With Your Plan</h2>
          <p className="text-xl text-blue-100 mb-8">
            Discover which AI system is perfect for your business in just 2 minutes
          </p>
          <a
            href={assessmentUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-50 transition-colors duration-200 shadow-lg hover:shadow-xl"
          >
            Take the 2-Minute Assessment
            <ArrowRight className="ml-2 h-5 w-5" />
          </a>
        </div>
      </section>
    </div>
  );
};

export default Pricing;