import React from 'react';
import { motion } from 'framer-motion';
import { 
  TrendingUp, 
  Target, 
  Users, 
  Award,
  ArrowRight,
  Building,
  Brain,
  Heart
} from 'lucide-react';

const About: React.FC = () => {
  const assessmentUrl = 'https://lillianmgt.com';

  const values = [
    {
      icon: Brain,
      title: 'Innovation First',
      description: 'We leverage cutting-edge AI technology to solve real business problems, not just follow trends.',
    },
    {
      icon: Heart,
      title: 'Human-Centered',
      description: 'AI should enhance human potential, not replace it. We build systems that give you time for what matters.',
    },
    {
      icon: Target,
      title: 'Results-Driven',
      description: 'Every system we build is designed to deliver measurable ROI and tangible business growth.',
    },
    {
      icon: Users,
      title: 'Partnership Approach',
      description: 'We\'re not just vendors—we\'re partners in your success, committed to your long-term growth.',
    },
  ];

  const milestones = [
    {
      year: '1994-2002',
      title: 'Wall Street Foundation',
      description: 'Derrick spent 8 years in high-frequency trading, learning how automation and data-driven decisions create competitive advantages.',
    },
    {
      year: '2002-2013',
      title: 'Real Estate Success',
      description: 'Transitioned to real estate, building a successful practice while discovering the pain points that manual processes create.',
    },
    {
      year: '2013-2020',
      title: 'Digital Marketer',
      description: 'Began building his own websites and marketing solutions to solve his own business challenges, seeing 300% growth in qualified leads.',
    },
    {
      year: '2020-Present',
      title: 'Lillian Management LLC',
      description: 'Founded Lillian Management to help other business owners achieve the same transformation through AI automation.',
    },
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
              About Lillian Management
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-xl text-[#a5c2cf] max-w-3xl mx-auto"
            >
              We're on a mission to help business owners reclaim their time and scale their operations through intelligent AI automation.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Founder Story */}
      <section className="py-20 bg-[#032636]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              <h2 className="text-3xl font-bold text-white">Meet Derrick, Our Founder</h2>
              <p className="text-lg text-[#a5c2cf]">
                After 8 years in Chicago's financial district learing high-frequency trading systems, Derrick knew the power of automation. When he transitioned to real estate, he was shocked by how much manual work was involved—and how much potential was being lost.
              </p>
              <p className="text-lg text-[#a5c2cf]">
                "I was working 70-hour weeks, chasing leads, and constantly playing catch-up. I knew there had to be a better way," says Derrick. "That's when I started building systems for my own business."
              </p>
              <p className="text-lg text-[#a5c2cf]">
                The results were incredible: 300% more qualified leads, 40% higher conversion rates, and 15 hours back in his week. That's when Lillian Management was born—to help other business owners achieve the same transformation.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="bg-[#03070a] border border-[#69d4ff] rounded-lg p-8 text-white"
            >
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <Building className="h-8 w-8 text-[#69d4ff]" />
                  <div>
                    <h3 className="text-xl font-semibold">Financial Background</h3>
                    <p className="text-[#a5c2cf]">8 years in high-frequency trading</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <TrendingUp className="h-8 w-8 text-[#69d4ff]" />
                  <div>
                    <h3 className="text-xl font-semibold">Real Estate Success</h3>
                    <p className="text-[#a5c2cf]">Built thriving practice from scratch</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <Brain className="h-8 w-8 text-[#69d4ff]" />
                  <div>
                    <h3 className="text-xl font-semibold">AI Innovation</h3>
                    <p className="text-[#a5c2cf]">300% lead growth through automation</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Company Timeline */}
      <section className="py-20 bg-[#03070a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">Our Journey</h2>
            <p className="text-xl text-[#a5c2cf]">From the Financial District to helping businesses scale with AI</p>
          </div>

          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-[#69d4ff]"></div>
            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={`flex items-center ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}
                >
                  <div className="flex-1 px-6">
                    <div className={`bg-[#032636] border border-[#69d4ff] p-6 rounded-lg shadow-lg ${index % 2 === 0 ? 'mr-6' : 'ml-6'}`}>
                      <div className="text-[#69d4ff] font-semibold mb-2">{milestone.year}</div>
                      <h3 className="text-xl font-semibold text-white mb-2">{milestone.title}</h3>
                      <p className="text-[#a5c2cf]">{milestone.description}</p>
                    </div>
                  </div>
                  <div className="w-4 h-4 bg-[#69d4ff] rounded-full border-4 border-[#03070a] shadow-lg z-10"></div>
                  <div className="flex-1"></div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="py-20 bg-[#032636]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">Our Mission & Values</h2>
            <p className="text-xl text-[#a5c2cf] max-w-3xl mx-auto">
              We believe every business owner deserves to work ON their business, not IN it. Our AI systems give you the freedom to focus on strategy, growth, and what you love most.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-[#03070a] border border-[#69d4ff] p-6 rounded-lg"
              >
                <value.icon className="h-10 w-10 text-[#69d4ff] mb-4" />
                <h3 className="text-xl font-semibold text-white mb-3">{value.title}</h3>
                <p className="text-[#a5c2cf]">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* What Makes Us Different */}
      <section className="py-20 bg-[#03070a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">What Makes Lillian Management Different</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-center"
            >
              <div className="bg-[#69d4ff] text-[#03070a] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">Proven Track Record</h3>
              <p className="text-[#a5c2cf]">
                Our founder used these exact systems to grow his own business by 300%. We don't just talk about results—we deliver them.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-center"
            >
              <div className="bg-[#032636] border-2 border-[#69d4ff] text-[#69d4ff] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Brain className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">Industry Expertise</h3>
              <p className="text-[#a5c2cf]">
                We understand the unique challenges of small and medium businesses because we've been there. Our solutions are built for real-world scenarios.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-center"
            >
              <div className="bg-[#032636] border-2 border-[#69d4ff] text-[#69d4ff] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">Local Focus</h3>
              <p className="text-[#a5c2cf]">
                Based in Cook and Will County, we understand the local market and provide personalized service that big agencies can't match.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-[#69d4ff] to-[#032636]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to Transform Your Business?</h2>
          <p className="text-xl text-[#a5c2cf] mb-8">
            Let's see what AI automation can do for your business
          </p>
          <a
            href="https://lillianmgt.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center bg-white text-[#032636] px-8 py-4 rounded-lg font-semibold text-lg hover:bg-[#a5c2cf] transition-colors duration-200 shadow-lg hover:shadow-xl"
          >
            Let's See What AI Can Do For You
            <ArrowRight className="ml-2 h-5 w-5" />
          </a>
        </div>
      </section>
    </div>
  );
};

export default About;