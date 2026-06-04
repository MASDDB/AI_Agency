import React from 'react';
import { motion } from 'framer-motion';
import { 
  Wrench, 
  Droplets, 
  Zap, 
  Wind,
  CheckCircle,
  ArrowRight,
  Phone,
  Calendar,
  TrendingUp
} from 'lucide-react';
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
      aiSolution: 'Our 24/7 Receptionist handles emergency calls 24/7, qualifies leads for installations vs. repairs, and automatically schedules based on technician availability and job complexity.',
      testimonial: {
        quote: "Since implementing Lillian's system, we've captured 40% more emergency calls and our installation bookings increased by 60%. The system knows exactly how to handle different types of HVAC calls.",
        author: "Mike Thompson",
        company: "Comfort Masters HVAC",
        result: "$45k additional monthly revenue"
      },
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
      aiSolution: 'Our infrastructure instantly triages emergency vs. routine calls, asks the right diagnostic questions, and books appropriate time slots while dispatching emergency teams for urgent situations.',
      testimonial: {
        quote: "The system has been a game-changer for our plumbing business. It handles emergency calls perfectly and has increased our booking rate by 55%. Customers love the instant response.",
        author: "Sarah Martinez",
        company: "Flow Right Plumbing",
        result: "$38k additional monthly revenue"
      },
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
      aiSolution: 'Our infrastructure identifies electrical emergencies, schedules safety inspections, qualifies residential vs. commercial projects, and coordinates with permit offices for seamless project management.',
      testimonial: {
        quote: "Lillian's infrastructure has transformed how we handle electrical calls. It properly qualifies commercial projects and emergency situations, leading to better job matches and higher profits.",
        author: "David Chen",
        company: "Spark Electric Solutions",
        result: "$52k additional monthly revenue"
      },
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
      aiSolution: 'Our infrastructure qualifies project scope, budget, and timeline, schedules consultations based on project type, and maintains communication throughout long sales cycles with automated follow-ups.',
      testimonial: {
        quote: "The system keeps our pipeline full and organized. It's like having a dedicated project coordinator who never sleeps. Our consultation booking rate went up 45%.",
        author: "Robert Johnson",
        company: "Premier Construction Group",
        result: "$67k additional monthly revenue"
      },
      keywords: ['general contractors', 'construction scheduling', 'home renovation', 'commercial construction', 'contractor leads']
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
              We Specialize in Blue-Collar Industries
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-xl text-[#a5c2cf] max-w-3xl mx-auto mb-8"
            >
              Where time = money, and every missed call is lost revenue. Our infrastructure is built specifically for the unique challenges of service-based businesses.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Industries Sections */}
      {industries.map((industry, index) => (
        <section key={index} className={`py-20 ${index % 2 === 0 ? 'bg-[#032636]' : 'bg-[#03070a]'}`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''}`}>
              {/* Content */}
              <motion.div
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                className={index % 2 === 1 ? 'lg:col-start-2' : ''}
              >
                <div className="flex items-center mb-6">
                  <industry.icon className="h-12 w-12 text-[#69d4ff] mr-4" />
                  <h2 className="text-3xl font-bold text-white">{industry.title}</h2>
                </div>

                {/* Pain Points */}
                <div className="mb-8">
                  <h3 className="text-xl font-semibold text-red-400 mb-4">Common Challenges:</h3>
                  <ul className="space-y-2">
                    {industry.painPoints.map((point, idx) => (
                      <li key={idx} className="flex items-start">
                        <div className="w-2 h-2 bg-red-500 rounded-full mr-3 mt-2 flex-shrink-0"></div>
                        <span className="text-[#a5c2cf]">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* AI Solution */}
                <div className="mb-8">
                  <h3 className="text-xl font-semibold text-[#69d4ff] mb-4">Our Solution:</h3>
                  <p className="text-[#a5c2cf] leading-relaxed">{industry.aiSolution}</p>
                </div>

                {/* Key Benefits */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
                  <div className="text-center p-4 bg-[#03070a] border border-[#69d4ff] rounded-lg">
                    <Phone className="h-8 w-8 text-[#69d4ff] mx-auto mb-2" />
                    <div className="text-2xl font-bold text-[#69d4ff]">24/7</div>
                    <div className="text-sm text-[#a5c2cf]">Call Coverage</div>
                  </div>
                  <div className="text-center p-4 bg-[#03070a] border border-[#69d4ff] rounded-lg">
                    <Calendar className="h-8 w-8 text-[#69d4ff] mx-auto mb-2" />
                    <div className="text-2xl font-bold text-[#69d4ff]">95%</div>
                    <div className="text-sm text-[#a5c2cf]">Booking Rate</div>
                  </div>
                  <div className="text-center p-4 bg-[#03070a] border border-[#69d4ff] rounded-lg">
                    <TrendingUp className="h-8 w-8 text-[#69d4ff] mx-auto mb-2" />
                    <div className="text-2xl font-bold text-[#69d4ff]">40%</div>
                    <div className="text-sm text-[#a5c2cf]">More Revenue</div>
                  </div>
                </div>

                <Link
                  to="/book-demo"
                  className="inline-flex items-center bg-gradient-to-r from-[#69d4ff] to-[#032636] text-white px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition-all duration-200"
                >
                  Get Industry-Specific Demo
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </motion.div>

              {/* Hero Image */}
              <motion.div
                initial={{ opacity: 0, x: index % 2 === 0 ? 20 : -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                className={index % 2 === 1 ? 'lg:col-start-1' : ''}
              >
                <div className="relative">
                  <img
                    src={industry.heroImage}
                    alt={`${industry.title} professional at work`}
                    className="w-full h-64 sm:h-80 object-cover rounded-lg shadow-lg"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-lg"></div>
                  <div className="absolute bottom-4 left-4 text-white">
                    <industry.icon className="h-8 w-8 mb-2" />
                    <div className="text-lg font-semibold">{industry.title}</div>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Testimonial */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="mt-12 bg-[#032636] border border-[#69d4ff] p-8 rounded-lg shadow-lg"
            >
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
                <div className="lg:col-span-2">
                  <blockquote className="text-lg text-[#a5c2cf] italic mb-4">
                    "{industry.testimonial.quote}"
                  </blockquote>
                  <div className="flex items-center">
                    <div>
                      <div className="font-semibold text-white">{industry.testimonial.author}</div>
                      <div className="text-[#a5c2cf]">{industry.testimonial.company}</div>
                    </div>
                  </div>
                </div>
                <div className="text-center lg:text-right">
                  <div className="text-3xl font-bold text-[#69d4ff] mb-1">
                    {industry.testimonial.result}
                  </div>
                  <div className="text-sm text-[#a5c2cf]">Additional Revenue</div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      ))}

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-[#69d4ff] to-[#032636]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to Dominate Your Industry?</h2>
          <p className="text-xl text-[#a5c2cf] mb-8">
            See exactly how our systems work for businesses like yours
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/book-demo"
              className="inline-flex items-center bg-white text-[#032636] px-8 py-4 rounded-lg font-semibold text-lg hover:bg-[#a5c2cf] transition-colors duration-200 shadow-lg hover:shadow-xl"
            >
              Book Industry Demo
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
            <Link
              to="/case-studies"
              className="inline-flex items-center bg-transparent border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white hover:text-[#032636] transition-all duration-200"
            >
              View Success Stories
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Industries;