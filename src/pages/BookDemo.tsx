import React from 'react';
import RouteMetadata from '../components/RouteMetadata';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Calendar, CheckCircle, Clock, Users, ArrowRight, Phone, MessageSquare, TrendingUp } from 'lucide-react';

const HIDDEN_PROFIT_REVIEW_URL = 'https://usezu.com/c/hidden-profit-review-15-min';

const BookDemo: React.FC = () => {
 const demoTakeaways = [
  { icon: Phone, title: 'See Where Calls Are Going', description: 'We walk through how a real customer request is handled today, start to finish' },
  { icon: MessageSquare, title: 'Your Actual Numbers', description: 'We use your call volume, job value and follow-up habits, not a generic example' },
  { icon: TrendingUp, title: 'ROI Calculation', description: 'We work the math with your numbers, and you keep the sheet either way' },
  { icon: Calendar, title: 'Implementation Timeline', description: 'Learn exactly how quickly we can get your follow-up system up and running' }
 ];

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
  "description": "A 15-minute call about how your business handles the demand it already has, and whether there is money worth recovering.",
  "eventAttendanceMode": "https://schema.org/OnlineEventAttendanceMode",
  "eventStatus": "https://schema.org/EventScheduled",
  "organizer": { "@type": "Organization", "name": "Lillian Management LLC", "url": "https://lillianmgmt.com" },
  "performer": { "@type": "Organization", "name": "Lillian Management LLC" }
 };

 return (
  <div className="pb-20 md:pb-0">

    <RouteMetadata
    title="Book a 30-Minute Review | Lillian Management"
    description="Book a free 30-minute Hidden Profit Recovery or Business Freedom review call with Lillian Management."
    robots="index, follow"
    />   <Helmet>
    <title>Book a Hidden Profit Review | Lillian Management LLC</title>
    <meta name="description" content="Book a 15-minute call about how your business handles the requests it already has, and whether there is money worth recovering. No obligation." />
    <meta name="keywords" content="book a review, HVAC profit review, hidden profit review, Chicagoland HVAC" />
    <link rel="canonical" href="https://lillianmgmt.com/book-demo" />
    <meta property="og:title" content="Book a Hidden Profit Review | Lillian Management LLC" />
    <meta property="og:description" content="A 15-minute call about the demand your business already has. Free, and no pitch." />
    <meta property="og:url" content="https://lillianmgmt.com/book-demo" />
    <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
    <script type="application/ld+json">{JSON.stringify(eventSchema)}</script>
   </Helmet>

   <section className="bg-page py-16">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
     <div className="text-center">
      <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-4xl sm:text-5xl font-bold text-ink mb-6">Book Your Hidden Profit Review</motion.h1>
      <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="text-xl text-ink-soft max-w-3xl mx-auto mb-8">You already paid to generate the calls, the estimates and the customer list. This call is where we work out how much of that demand you are actually capturing, using your numbers, not a template. If the math does not justify working together, I will tell you that on the call.</motion.p>
     </div>
    </div>
   </section>

   <section className="py-20 bg-surface">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
     <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
      <div>
       <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-surface border border-accent/40 text-ink p-4 rounded-lg mb-8">
        <div className="flex items-start">
         <Clock className="h-5 w-5 text-accent mr-3 mt-0.5 flex-shrink-0" />
         <div><h3 className="font-semibold">Fifteen minutes, one conversation</h3><p className="text-sm text-ink-soft">Have your call volume, average ticket and how many open estimates you are carrying within reach. The numbers do most of the talking. If you do not have them, we will work with what you do have.</p></div>
        </div>
       </motion.div>

       <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="mb-8">
        <h2 className="text-2xl font-bold text-ink mb-6">What we work out on the call:</h2>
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
        <div className="flex items-center mb-4"><Users className="h-6 w-6 text-accent mr-2" /><h3 className="font-semibold text-ink">What we look at, in this order</h3></div>
        <ul className="space-y-2 text-sm text-ink-soft">
         <li>Calls that arrive when the office is busy, after hours, or on a line nobody picked up</li>
         <li>How fast a new request gets a first response, and who owns the follow-up</li>
         <li>Estimates that were sent and never closed, and how many attempts followed</li>
         <li>Past customers nobody has spoken to in the last twelve months</li>
        </ul>
        <p className="mt-4 text-xs text-ink-soft">We are not going to quote results before we have looked at your numbers. Any figure we put in front of you will be labelled as an estimate, and you will see the arithmetic behind it.</p>
       </motion.div>
      </div>

      <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }} className="bg-page border border-accent rounded-lg shadow-lg p-6">
       <div className="text-center mb-6"><h3 className="text-2xl font-bold text-ink mb-2">Pick a time</h3><p className="text-ink-soft">Fifteen minutes, on the phone, in Central Time</p></div>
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
        <div className="flex items-center text-sm text-ink-soft"><CheckCircle className="h-4 w-4 text-accent mr-2" /><span>Built around your business, not a template</span></div>
        <div className="flex items-center text-sm text-ink-soft"><CheckCircle className="h-4 w-4 text-accent mr-2" /><span>The math worked with your numbers</span></div>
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
