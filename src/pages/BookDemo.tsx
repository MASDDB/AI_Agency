import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Calendar, CheckCircle, Clock, Users, ArrowRight, Phone, MessageSquare, TrendingUp } from 'lucide-react';

const HIDDEN_PROFIT_REVIEW_URL = 'https://usezu.com/c/hidden-profit-review-15-min';

const BookDemo: React.FC = () => {
 const [timeLeft, setTimeLeft] = useState({ days: 2, hours: 14, minutes: 32 });
 const demoTakeaways = [
  { icon: Phone, title: 'See Where Calls Are Going', description: 'We walk through how a real customer request is handled today, start to finish' },
  { icon: MessageSquare, title: 'Your Actual Numbers', description: 'We use your call volume, job value and follow-up habits, not a generic example' },
  { icon: TrendingUp, title: 'ROI Calculation', description: 'We work the math with your numbers, and you keep the sheet either way' },
  { icon: Calendar, title: 'Implementation Timeline', description: 'Learn exactly how quickly we can get your follow-up system up and running' }
 ];

 React.useEffect(() => {
  const timer = setInterval(() => {
   setTimeLeft(prev => {
    if (prev.minutes > 0) return { ...prev, minutes: prev.minutes - 1 };
    else if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, minutes: 59 };
    else if (prev.days > 0) return { ...prev, days: prev.days - 1, hours: 23, minutes: 59 };
    return prev;
   });
  }, 60000);
  return () => clearInterval(timer);
 }, []);

 const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
   { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://lillianmgmt.com/" },
   { "@type": "ListItem", "position": 2, "name": "Book a Demo", "item": "https://lillianmgmt.com/book-demo" }
  ]
 };

 const eventSchema = {
  "@context": "https://schema.org",
  "@type": "Event",
  "name": "Book a Hidden Profit Review - Lillian Management LLC",
  "description": "A 30-minute review of how your business handles the demand it already has, and whether there is money worth recovering.",
  "eventAttendanceMode": "https://schema.org/OnlineEventAttendanceMode",
  "eventStatus": "https://schema.org/EventScheduled",
  "organizer": { "@type": "Organization", "name": "Lillian Management LLC", "url": "https://lillianmgmt.com" },
  "performer": { "@type": "Organization", "name": "Lillian Management LLC" }
 };

 return (
  <div className="pb-20 md:pb-0">
   <Helmet>
    <title>Book a Hidden Profit Review | Lillian Management LLC</title>
    <meta name="description" content="Book a 30-minute review of how your business handles the requests it already has, and whether there is money worth recovering. No obligation." />
    <meta name="keywords" content="book a review, HVAC profit review, hidden profit review, Chicagoland HVAC" />
    <link rel="canonical" href="https://lillianmgmt.com/book-demo" />
    <meta property="og:title" content="Book a Hidden Profit Review | Lillian Management LLC" />
    <meta property="og:description" content="A 30-minute review of the demand your business already has. Free, and no pitch." />
    <meta property="og:url" content="https://lillianmgmt.com/book-demo" />
    <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
    <script type="application/ld+json">{JSON.stringify(eventSchema)}</script>
   </Helmet>

   <section className="bg-page py-16">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
     <div className="text-center">
      <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-4xl sm:text-5xl font-bold text-ink mb-6">Book Your Hidden Profit Review</motion.h1>
      <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="text-xl text-ink-soft max-w-3xl mx-auto mb-8">See exactly how our systems will work for your business. Get a personalized demo tailored to your industry and specific needs.</motion.p>
     </div>
    </div>
   </section>

   <section className="py-20 bg-surface">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
     <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
      <div>
       <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-danger/10 border border-danger/40 text-ink p-4 rounded-lg mb-8 border border-accent">
        <div className="flex items-center justify-between">
         <div><h3 className="font-bold text-lg">Limited Availability</h3><p className="text-sm opacity-90">Only 3 new client slots this month</p></div>
         <div className="text-center"><Clock className="h-8 w-8 mx-auto mb-1" /><div className="text-xs">Time Left</div><div className="font-bold">{timeLeft.days}d {timeLeft.hours}h {timeLeft.minutes}m</div></div>
        </div>
       </motion.div>

       <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="mb-8">
        <h2 className="text-2xl font-bold text-ink mb-6">What You'll Get in Your Demo:</h2>
        <div className="space-y-6">
         {demoTakeaways.map((item, index) => (
          <div key={index} className="flex items-start">
           <div className="bg-accent p-3 rounded-lg mr-4 flex-shrink-0"><item.icon className="h-6 w-6 text-page" /></div>
           <div><h3 className="font-semibold text-ink mb-1">{item.title}</h3><p className="text-ink-soft">{item.description}</p></div>
          </div>
         ))}
        </div>
       </motion.div>

       <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="bg-page border border-accent p-6 rounded-lg">
        <div className="flex items-center mb-4"><Users className="h-6 w-6 text-accent mr-2" /><h3 className="font-semibold text-ink">Join 200+ Successful Businesses</h3></div>
        <div className="grid grid-cols-3 gap-4 text-center">
         <div><div className="text-2xl font-bold text-accent">95%</div><div className="text-xs text-ink-soft">Call Capture Rate</div></div>
         <div><div className="text-2xl font-bold text-accent">$40k</div><div className="text-xs text-ink-soft">Avg Monthly Increase</div></div>
         <div><div className="text-2xl font-bold text-accent">30</div><div className="text-xs text-ink-soft">Days to ROI</div></div>
        </div>
       </motion.div>
      </div>

      <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }} className="bg-page border border-accent rounded-lg shadow-lg p-6">
       <div className="text-center mb-6"><h3 className="text-2xl font-bold text-ink mb-2">Schedule Your Demo</h3><p className="text-ink-soft">Choose a time that works best for you</p></div>
       <div className="bg-surface border border-accent rounded-lg p-4 sm:p-6 text-center min-h-[500px] flex flex-col">
        <Calendar className="h-12 w-12 text-accent mx-auto mb-3" />
        <h4 className="text-lg font-semibold text-ink mb-2">Hidden Profit Review</h4>
        <p className="text-ink-soft mb-5">Choose a time for a free 15-minute 1-on-1 review with Derrick Barnett.</p>
        <iframe
          src={HIDDEN_PROFIT_REVIEW_URL}
          title="Book a Hidden Profit Review with Derrick Barnett"
          className="w-full flex-1 min-h-[540px] rounded-md border border-accent/40 bg-page"
          loading="lazy"
        />
        <p className="text-sm text-ink-soft mt-4">Free 15-minute review • Phone call • Central Time • No obligation</p>
        <a href={HIDDEN_PROFIT_REVIEW_URL} target="_blank" rel="noopener noreferrer" className="mt-3 text-sm font-semibold text-accent hover:text-ink transition-colors">Open the booking page directly <ArrowRight className="inline ml-1 h-4 w-4" /></a>
       </div>
       <div className="mt-6 space-y-3">
        <div className="flex items-center text-sm text-ink-soft"><CheckCircle className="h-4 w-4 text-accent mr-2" /><span>Free 15-minute consultation</span></div>
        <div className="flex items-center text-sm text-ink-soft"><CheckCircle className="h-4 w-4 text-accent mr-2" /><span>Industry-specific demo</span></div>
        <div className="flex items-center text-sm text-ink-soft"><CheckCircle className="h-4 w-4 text-accent mr-2" /><span>Custom ROI calculation</span></div>
        <div className="flex items-center text-sm text-ink-soft"><CheckCircle className="h-4 w-4 text-accent mr-2" /><span>No pressure, no obligation</span></div>
       </div>
      </motion.div>
     </div>
    </div>
   </section>
  </div>
 );
};

export default BookDemo;
