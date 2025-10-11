import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  TrendingUp, 
  Phone, 
  Calendar, 
  DollarSign,
  ArrowRight,
  Play,
  X,
  Wind,
  Droplets,
  Zap,
  Wrench
} from 'lucide-react';
import { Link } from 'react-router-dom';

const CaseStudies: React.FC = () => {
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null);

  const caseStudies = [
    {
      id: 'abc-hvac',
      company: 'ABC HVAC Solutions',
      industry: 'HVAC',
      icon: Wind,
      location: 'Cook County, IL',
      challenge: 'Missing 60% of after-hours emergency calls, losing $15k monthly in potential revenue',
      solution: 'AI Receptionist + Database Reactivation',
      timeline: '60 days',
      results: {
        callsHandled: '95%',
        revenueIncrease: '$37k/mo',
        roiPercent: '1,247%',
        bookingRate: '78%'
      },
      testimonial: {
        quote: "The AI system has been incredible. It handles our emergency calls perfectly and the database reactivation brought back customers we thought were lost forever. Best investment we've made.",
        author: "Mike Thompson",
        title: "Owner"
      },
      videoId: 'demo-video-1',
      image: 'https://images.pexels.com/photos/8005394/pexels-photo-8005394.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      id: 'elite-plumbing',
      company: 'Elite Plumbing Co',
      industry: 'Plumbing',
      icon: Droplets,
      location: 'DuPage County, IL',
      challenge: 'Inconsistent lead follow-up resulting in 40% lead leakage and poor customer experience',
      solution: 'AI Receptionist + Review Management',
      timeline: '30 days',
      results: {
        callsHandled: '98%',
        revenueIncrease: '$28k/mo',
        roiPercent: '943%',
        bookingRate: '85%'
      },
      testimonial: {
        quote: "Our booking rate went through the roof. The AI never misses a call and follows up perfectly. Our customers love the instant response, and we love the results.",
        author: "Sarah Martinez",
        title: "Operations Manager"
      },
      videoId: 'demo-video-2',
      image: 'https://images.pexels.com/photos/8005394/pexels-photo-8005394.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      id: 'spark-electric',
      company: 'Spark Electric Solutions',
      industry: 'Electrical',
      icon: Zap,
      location: 'Will County, IL',
      challenge: 'Complex project qualification over phone leading to mismatched appointments and wasted time',
      solution: 'AI Receptionist + PPC Automation',
      timeline: '90 days',
      results: {
        callsHandled: '92%',
        revenueIncrease: '$45k/mo',
        roiPercent: '1,515%',
        bookingRate: '72%'
      },
      testimonial: {
        quote: "The AI asks all the right questions to qualify electrical projects. We're booking better jobs and the automated ads keep our pipeline full. Game changer for our business.",
        author: "David Chen",
        title: "Owner"
      },
      videoId: 'demo-video-3',
      image: 'https://images.pexels.com/photos/8005394/pexels-photo-8005394.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      id: 'premier-construction',
      company: 'Premier Construction Group',
      industry: 'General Contracting',
      icon: Wrench,
      location: 'Cook County, IL',
      challenge: 'Long sales cycles with poor lead nurturing causing 50% of qualified leads to go cold',
      solution: 'Full Infinity Stack',
      timeline: '120 days',
      results: {
        callsHandled: '96%',
        revenueIncrease: '$67k/mo',
        roiPercent: '2,240%',
        bookingRate: '68%'
      },
      testimonial: {
        quote: "The complete AI system transformed our entire sales process. From initial call to project completion, everything is automated and optimized. Our revenue has never been higher.",
        author: "Robert Johnson",
        title: "CEO"
      },
      videoId: 'demo-video-4',
      image: 'https://images.pexels.com/photos/8005394/pexels-photo-8005394.jpeg?auto=compress&cs=tinysrgb&w=800'
    }
  ];

  const openVideo = (videoId: string) => {
    setSelectedVideo(videoId);
  };

  const closeVideo = () => {
    setSelectedVideo(null);
  };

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
              Real Results from Real Businesses
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-xl text-gray-600 max-w-3xl mx-auto mb-8"
            >
              See how service professionals across Chicagoland transformed their businesses with our AI systems
            </motion.p>
          </div>
        </div>
      </section>

      {/* Case Studies Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {caseStudies.map((study, index) => (
              <motion.div
                key={study.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-200 overflow-hidden"
              >
                {/* Header Image with Play Button */}
                <div className="relative">
                  <img
                    src={study.image}
                    alt={`${study.company} case study`}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <button
                    onClick={() => openVideo(study.videoId)}
                    className="absolute inset-0 flex items-center justify-center group"
                  >
                    <div className="bg-white/20 backdrop-blur-sm rounded-full p-4 group-hover:bg-white/30 transition-all duration-200">
                      <Play className="h-8 w-8 text-white ml-1" />
                    </div>
                  </button>
                  <div className="absolute top-4 left-4">
                    <study.icon className="h-8 w-8 text-white" />
                  </div>
                  <div className="absolute bottom-4 left-4 text-white">
                    <h3 className="text-xl font-bold">{study.company}</h3>
                    <p className="text-sm opacity-90">{study.location}</p>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  {/* Challenge */}
                  <div className="mb-6">
                    <h4 className="text-lg font-semibold text-red-900 mb-2">Challenge:</h4>
                    <p className="text-gray-700">{study.challenge}</p>
                  </div>

                  {/* Solution */}
                  <div className="mb-6">
                    <h4 className="text-lg font-semibold text-blue-900 mb-2">Solution:</h4>
                    <p className="text-gray-700">{study.solution}</p>
                  </div>

                  {/* Results Grid */}
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="text-center p-3 bg-green-50 rounded-lg">
                      <Phone className="h-6 w-6 text-green-600 mx-auto mb-1" />
                      <div className="text-2xl font-bold text-green-600">{study.results.callsHandled}</div>
                      <div className="text-xs text-gray-600">Calls Handled</div>
                    </div>
                    <div className="text-center p-3 bg-blue-50 rounded-lg">
                      <DollarSign className="h-6 w-6 text-blue-600 mx-auto mb-1" />
                      <div className="text-2xl font-bold text-blue-600">{study.results.revenueIncrease}</div>
                      <div className="text-xs text-gray-600">Revenue Increase</div>
                    </div>
                    <div className="text-center p-3 bg-purple-50 rounded-lg">
                      <TrendingUp className="h-6 w-6 text-purple-600 mx-auto mb-1" />
                      <div className="text-2xl font-bold text-purple-600">{study.results.roiPercent}</div>
                      <div className="text-xs text-gray-600">ROI</div>
                    </div>
                    <div className="text-center p-3 bg-yellow-50 rounded-lg">
                      <Calendar className="h-6 w-6 text-yellow-600 mx-auto mb-1" />
                      <div className="text-2xl font-bold text-yellow-600">{study.results.bookingRate}</div>
                      <div className="text-xs text-gray-600">Booking Rate</div>
                    </div>
                  </div>

                  {/* Testimonial */}
                  <div className="bg-gray-50 p-4 rounded-lg mb-4">
                    <blockquote className="text-gray-700 italic mb-2">
                      "{study.testimonial.quote}"
                    </blockquote>
                    <div className="text-sm">
                      <span className="font-semibold">{study.testimonial.author}</span>
                      <span className="text-gray-500">, {study.testimonial.title}</span>
                    </div>
                  </div>

                  {/* Timeline */}
                  <div className="text-center">
                    <div className="text-sm text-gray-500 mb-2">Results achieved in:</div>
                    <div className="text-lg font-bold text-blue-600">{study.timeline}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Summary Stats */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Combined Results Across All Clients</h2>
            <p className="text-xl text-gray-600">The power of AI automation at scale</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600 mb-2">$177k</div>
              <div className="text-gray-600">Additional Monthly Revenue</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-green-600 mb-2">95%</div>
              <div className="text-gray-600">Average Call Capture Rate</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-purple-600 mb-2">1,486%</div>
              <div className="text-gray-600">Average ROI</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-yellow-600 mb-2">76%</div>
              <div className="text-gray-600">Average Booking Rate</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Get Similar Results for Your Business</h2>
          <p className="text-xl text-blue-100 mb-8">
            Book a demo to see exactly how we'll transform your business like we did for these clients
          </p>
          <Link
            to="/book-demo"
            className="inline-flex items-center bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-50 transition-colors duration-200 shadow-lg hover:shadow-xl"
          >
            Book Your Demo Now
            <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </div>
      </section>

      {/* Video Modal */}
      {selectedVideo && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-hidden">
            <div className="flex justify-between items-center p-4 border-b">
              <h3 className="text-lg font-semibold">Case Study Video</h3>
              <button
                onClick={closeVideo}
                className="text-gray-500 hover:text-gray-700"
              >
                <X className="h-6 w-6" />
              </button>
            </div>
            <div className="p-4">
              <div className="aspect-video bg-gray-200 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <Play className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600">Video content would be embedded here</p>
                  <p className="text-sm text-gray-500 mt-2">Video ID: {selectedVideo}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CaseStudies;