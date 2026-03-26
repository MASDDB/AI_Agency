import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Calendar, 
  CheckCircle, 
  Clock, 
  Users,
  ArrowRight,
  Phone,
  MessageSquare,
  TrendingUp
} from 'lucide-react';

const BookDemo: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 2,
    hours: 14,
    minutes: 32
  });

  const demoTakeaways = [
    {
      icon: Phone,
      title: 'See Your 24/7 Receptionist in Action',
      description: 'Watch a live demo of how your receptionist will handle real customer calls'
    },
    {
      icon: MessageSquare,
      title: 'Custom Industry Setup',
      description: 'We\'ll configure the demo specifically for your type of business'
    },
    {
      icon: TrendingUp,
      title: 'ROI Calculation',
      description: 'Get exact numbers on how much revenue you\'ll gain and costs you\'ll save'
    },
    {
      icon: Calendar,
      title: 'Implementation Timeline',
      description: 'Learn exactly how quickly we can get your AI system up and running'
    }
  ];

  React.useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1 };
        } else if (prev.hours > 0) {
          return { ...prev, hours: prev.hours - 1, minutes: 59 };
        } else if (prev.days > 0) {
          return { ...prev, days: prev.days - 1, hours: 23, minutes: 59 };
        }
        return prev;
      });
    }, 60000); // Update every minute

    return () => clearInterval(timer);
  }, []);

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
              Book Your Free AI Demo
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-xl text-[#a5c2cf] max-w-3xl mx-auto mb-8"
            >
              See exactly how our systems will work for your business. Get a personalized demo tailored to your industry and specific needs.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-[#032636]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Left Column - Demo Info */}
            <div>
              {/* Scarcity Banner */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-gradient-to-r from-red-500 to-orange-500 text-white p-4 rounded-lg mb-8 border border-[#69d4ff]"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-bold text-lg">Limited Availability</h3>
                    <p className="text-sm opacity-90">Only 3 new client slots this month</p>
                  </div>
                  <div className="text-center">
                    <Clock className="h-8 w-8 mx-auto mb-1" />
                    <div className="text-xs">Time Left</div>
                    <div className="font-bold">
                      {timeLeft.days}d {timeLeft.hours}h {timeLeft.minutes}m
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* What You'll Get */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="mb-8"
              >
                <h2 className="text-2xl font-bold text-white mb-6">What You'll Get in Your Demo:</h2>
                <div className="space-y-6">
                  {demoTakeaways.map((item, index) => (
                    <div key={index} className="flex items-start">
                      <div className="bg-[#69d4ff] p-3 rounded-lg mr-4 flex-shrink-0">
                        <item.icon className="h-6 w-6 text-[#03070a]" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-white mb-1">{item.title}</h3>
                        <p className="text-[#a5c2cf]">{item.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Social Proof */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="bg-[#03070a] border border-[#69d4ff] p-6 rounded-lg"
              >
                <div className="flex items-center mb-4">
                  <Users className="h-6 w-6 text-[#69d4ff] mr-2" />
                  <h3 className="font-semibold text-white">Join 200+ Successful Businesses</h3>
                </div>
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <div className="text-2xl font-bold text-[#69d4ff]">95%</div>
                    <div className="text-xs text-[#a5c2cf]">Call Capture Rate</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-[#69d4ff]">$40k</div>
                    <div className="text-xs text-[#a5c2cf]">Avg Monthly Increase</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-[#69d4ff]">30</div>
                    <div className="text-xs text-[#a5c2cf]">Days to ROI</div>
                  </div>
                </div>
              </motion.div>

              {/* Testimonial */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="mt-8 bg-[#03070a] border border-[#69d4ff] p-6 rounded-lg shadow-lg"
              >
                <blockquote className="text-[#a5c2cf] italic mb-4">
                  "The demo showed me exactly how the system would work for my HVAC business. Within 30 days of implementation, we were booking 40% more jobs. Best decision I've made for my company."
                </blockquote>
                <div className="flex items-center">
                  <div>
                    <div className="font-semibold text-white">Mike Thompson</div>
                    <div className="text-[#a5c2cf]">Comfort Masters HVAC</div>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Right Column - Calendar Embed */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-[#03070a] border border-[#69d4ff] rounded-lg shadow-lg p-6"
            >
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold text-white mb-2">Schedule Your Demo</h3>
                <p className="text-[#a5c2cf]">Choose a time that works best for you</p>
              </div>

              {/* Calendar Placeholder */}
              <div className="bg-[#032636] border border-[#69d4ff] rounded-lg p-8 text-center min-h-[500px] flex flex-col justify-center">
                <Calendar className="h-16 w-16 text-[#69d4ff] mx-auto mb-4" />
                <h4 className="text-lg font-semibold text-white mb-2">Cal.com Integration</h4>
                <p className="text-[#a5c2cf] mb-6">
                  The actual Cal.com booking widget would be embedded here
                </p>
                <a
                  href="https://cal.com/derrick-barnett-kxiqoc/30min"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center bg-gradient-to-r from-[#69d4ff] to-[#032636] text-white px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition-all duration-200"
                >
                  Book Demo Now
                  <ArrowRight className="ml-2 h-5 w-5" />
                </a>
                <p className="text-sm text-[#a5c2cf] mt-4">
                  30-minute personalized demo • No obligation • Free consultation
                </p>
              </div>

              {/* Benefits List */}
              <div className="mt-6 space-y-3">
                <div className="flex items-center text-sm text-[#a5c2cf]">
                  <CheckCircle className="h-4 w-4 text-[#69d4ff] mr-2" />
                  <span>Free 30-minute consultation</span>
                </div>
                <div className="flex items-center text-sm text-[#a5c2cf]">
                  <CheckCircle className="h-4 w-4 text-[#69d4ff] mr-2" />
                  <span>Industry-specific demo</span>
                </div>
                <div className="flex items-center text-sm text-[#a5c2cf]">
                  <CheckCircle className="h-4 w-4 text-[#69d4ff] mr-2" />
                  <span>Custom ROI calculation</span>
                </div>
                <div className="flex items-center text-sm text-[#a5c2cf]">
                  <CheckCircle className="h-4 w-4 text-[#69d4ff] mr-2" />
                  <span>No pressure, no obligation</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-[#03070a]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">Demo FAQ</h2>
          </div>

          <div className="space-y-6">
            {[
              {
                question: "How long is the demo?",
                answer: "The demo is 30 minutes. We'll spend 20 minutes showing you the system and 10 minutes answering your questions."
              },
              {
                question: "Will you try to sell me during the demo?",
                answer: "No. The demo is purely educational. We'll show you how the system works and let you decide if it's right for your business."
              },
              {
                question: "Can I see how it works for my specific industry?",
                answer: "Absolutely. We'll customize the demo to show exactly how our AI handles calls for your type of business."
              },
              {
                question: "What if I'm not ready to implement right away?",
                answer: "That's perfectly fine. Many clients take time to think it over. We'll provide you with all the information you need to make the best decision."
              }
            ].map((faq, index) => (
              <div key={index} className="bg-[#032636] border border-[#69d4ff] p-6 rounded-lg shadow-sm">
                <h3 className="font-semibold text-white mb-2">{faq.question}</h3>
                <p className="text-[#a5c2cf]">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default BookDemo;