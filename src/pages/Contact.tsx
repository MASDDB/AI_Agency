import React, { useState } from 'react';
import RouteMetadata from '../components/RouteMetadata';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { Phone, Mail, Clock, ArrowRight, CheckCircle2, AlertCircle } from 'lucide-react';
import { captureUtmParams, getUtmForAnalytics } from '../lib/utmUtils';

const SMS_CONSENT_TEXT =
 'By providing your phone number, you agree to receive SMS (e.g., Marketing, Customer Care) from Lillian Management LLC. Message frequency may vary. Standard Message and Data Rates may apply. Reply STOP to opt out. Reply HELP for help.';

const EMPTY_FORM = {
 name: '',
 email: '',
 phone: '',
 industry: '',
 monthlyRevenue: '',
 message: '',
 smsConsent: false,
 companyWebsite: '', // honeypot: real visitors never see or fill this
};

type SubmitState = 'idle' | 'submitting' | 'success' | 'error';

const Contact: React.FC = () => {
 const [formData, setFormData] = useState(EMPTY_FORM);
 const [status, setStatus] = useState<SubmitState>('idle');
 const [errorMessage, setErrorMessage] = useState('');

 const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  if (status === 'submitting') return;

  setStatus('submitting');
  setErrorMessage('');

  try {
   captureUtmParams();
   const response = await fetch('/.netlify/functions/contact-submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
     name: formData.name,
     email: formData.email,
     phone: formData.phone,
     industry: formData.industry,
     monthlyRevenue: formData.monthlyRevenue,
     message: formData.message,
     smsConsent: formData.smsConsent,
     smsConsentText: formData.smsConsent ? SMS_CONSENT_TEXT : '',
     smsConsentTimestamp: formData.smsConsent ? new Date().toISOString() : '',
     companyWebsite: formData.companyWebsite,
     attribution: {
      ...getUtmForAnalytics(),
      referrer: typeof document !== 'undefined' ? document.referrer : '',
      page: typeof window !== 'undefined' ? window.location.pathname : '/contact',
     },
    }),
   });

   const data = await response.json().catch(() => ({} as { ok?: boolean; error?: string }));
   if (!response.ok || !data.ok) {
    throw new Error(data.error || 'We could not send your message right now.');
   }

   setStatus('success');
   setFormData(EMPTY_FORM);
  } catch (error) {
   setErrorMessage(
    error instanceof Error && error.message
     ? error.message
     : 'We could not send your message right now.'
   );
   setStatus('error');
  }
 };

 const mailtoFallback = () => {
  const subject = `Website inquiry${formData.name ? `: ${formData.name}` : ''}`;
  const body = [
   `Name: ${formData.name}`,
   `Email: ${formData.email}`,
   `Phone: ${formData.phone}`,
   `Industry: ${formData.industry}`,
   formData.monthlyRevenue ? `Monthly revenue: ${formData.monthlyRevenue}` : '',
   '',
   formData.message,
  ]
   .filter((line) => line !== '')
   .join('\n');
  return `mailto:support@lillianmgmt.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
 };

 const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
  setFormData({ ...formData, [e.target.name]: e.target.value });
 };

 const contactSchema = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  "name": "Contact Lillian Management LLC",
  "description": "Contact Lillian Management LLC for hidden profit recovery services. Phone: (888) 725-8040. Email: support@lillianmgmt.com. Serving Nationwide.",
  "url": "https://lillianmgmt.com/contact",
  "mainEntity": {
   "@type": "LocalBusiness",
   "name": "Lillian Management LLC",
   "telephone": "+1-888-725-8040",
   "email": "support@lillianmgmt.com",
   "address": {
    "@type": "PostalAddress",
    "addressCountry": "US"
   },
   "openingHoursSpecification": [
    { "@type": "OpeningHoursSpecification", "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday"], "opens": "09:00", "closes": "18:00" },
    { "@type": "OpeningHoursSpecification", "dayOfWeek": "Saturday", "opens": "10:00", "closes": "14:00" }
   ],
   "url": "https://lillianmgmt.com",
   "image": "https://lillianmgmt.com/lillian-mark.png"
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

    <RouteMetadata
    title="Contact Lillian Management | Free Hidden Profit Check-Up"
    description="Start the free Hidden Profit Check-Up or ask a question about recovering missed calls, open estimates and past-customer revenue."
    robots="index, follow"
    />   <Helmet>
    <title>Contact Lillian Management LLC | Hidden Profit Recovery</title>
    <meta name="description" content="Contact Lillian Management LLC at (888) 725-8040 or email support@lillianmgmt.com. hidden profit recovery experts serving service businesses nationwide." />
    <meta name="keywords" content="contact Lillian Management, hidden profit recovery consultation, service business help" />
    <meta name="robots" content="index, follow" />
    <link rel="canonical" href="https://lillianmgmt.com/contact" />
    <meta property="og:title" content="Contact Lillian Management LLC | Hidden Profit Recovery" />
    <meta property="og:description" content="Contact Lillian Management LLC at (888) 725-8040. hidden profit recovery experts for HVAC, plumbing, electrical contractors." />
    <meta property="og:type" content="website" />
    <meta property="og:url" content="https://lillianmgmt.com/contact" />
    <script type="application/ld+json">{JSON.stringify(contactSchema)}</script>
    <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
   </Helmet>

   {/* Hero Section */}
   <section className="bg-page py-16">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
     <div className="text-center">
      <motion.h1
       initial={{ opacity: 0, y: 20 }}
       animate={{ opacity: 1, y: 0 }}
       className="text-4xl sm:text-5xl font-bold text-ink mb-6"
      >
       Get in Touch
      </motion.h1>
      <motion.p
       initial={{ opacity: 0, y: 20 }}
       animate={{ opacity: 1, y: 0 }}
       transition={{ delay: 0.2 }}
       className="text-xl text-ink-soft max-w-3xl mx-auto"
      >
       Ready to transform your business? We're here to help you get started.
      </motion.p>
     </div>
    </div>
   </section>

   {/* Contact Information & Form */}
   <section className="py-20 bg-surface">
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
        <h2 className="text-3xl font-bold text-ink mb-6">Let's Start a Conversation</h2>
        <p className="text-lg text-ink-soft mb-8">
         We're excited to learn about your business and show you how we can help you scale without stress. Reach out by phone, email, or the form below.
        </p>
       </div>

       <div className="space-y-6">
        <div className="flex items-start space-x-4">
         <div className="bg-accent p-3 rounded-lg">
          <Phone className="h-6 w-6 text-page" />
         </div>
         <div>
          <h3 className="text-lg font-semibold text-ink">Phone</h3>
          <a href="tel:+18887258040" className="text-ink-soft hover:text-ink" itemprop="telephone">(888) 725-8040</a>
          <p className="text-sm text-ink-soft">Monday - Friday, 9 AM - 6 PM CT</p>
         </div>
        </div>

        <div className="flex items-start space-x-4">
         <div className="bg-surface border border-accent p-3 rounded-lg">
          <Mail className="h-6 w-6 text-accent" />
         </div>
         <div>
          <h3 className="text-lg font-semibold text-ink">Email</h3>
          <a href="mailto:support@lillianmgmt.com" className="text-ink-soft hover:text-ink" itemProp="email">support@lillianmgmt.com</a>
          <p className="text-sm text-ink-soft">We respond within 24 hours</p>
         </div>
        </div>

        <div className="flex items-start space-x-4">
         <div className="bg-surface border border-accent p-3 rounded-lg">
          <Clock className="h-6 w-6 text-accent" />
         </div>
         <div>
          <h3 className="text-lg font-semibold text-ink">Business Hours</h3>
          <p className="text-ink-soft">Monday - Friday: 9 AM - 6 PM CT</p>
          <p className="text-ink-soft">Saturday: 10 AM - 2 PM CT</p>
         </div>
        </div>
       </div>

       {/* Quick Assessment CTA */}
       <div className="bg-page border border-accent p-6 rounded-lg">
        <h3 className="text-lg font-semibold text-ink mb-2">Want Faster Results?</h3>
        <p className="text-ink-soft mb-4">
         Skip the form and check for hidden profits to get personalized recommendations instantly.
        </p>
        <a
         href="https://lillianmgmt.com"
         target="_blank"
         rel="noopener noreferrer"
         className="inline-flex items-center bg-accent text-page px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition-colors duration-200"
        >
         Check for Hidden Profits Instead
         <ArrowRight className="ml-2 h-5 w-5" />
        </a>
       </div>
      </motion.div>

      {/* Contact Form */}
      <motion.div
       initial={{ opacity: 0, x: 20 }}
       whileInView={{ opacity: 1, x: 0 }}
       className="bg-page border border-accent p-8 rounded-lg"
      >
       <h3 className="text-2xl font-bold text-ink mb-6">Send Us a Message</h3>
       {status === 'success' ? (
        <div className="bg-surface border border-accent rounded-lg p-8 text-center" role="status" aria-live="polite">
         <CheckCircle2 className="h-12 w-12 text-accent mx-auto mb-4" />
         <h4 className="text-xl font-bold text-ink mb-2">Message received</h4>
         <p className="text-ink-soft mb-6">
          We have your details and will reply within one business day. If it is urgent, call (888) 725-8040.
         </p>
         <button
          type="button"
          onClick={() => setStatus('idle')}
          className="inline-flex items-center text-accent font-semibold hover:underline"
         >
          Send another message
          <ArrowRight className="ml-2 h-4 w-4" />
         </button>
        </div>
       ) : (
       <form onSubmit={handleSubmit} className="space-y-6" aria-label="Contact form" noValidate={false}>
        {/* Honeypot: hidden from people, filled by bots. */}
        <div aria-hidden="true" className="absolute left-[-9999px] top-auto h-0 w-0 overflow-hidden">
         <label htmlFor="companyWebsite">Company website</label>
         <input
          type="text"
          id="companyWebsite"
          name="companyWebsite"
          value={formData.companyWebsite}
          onChange={handleChange}
          tabIndex={-1}
          autoComplete="off"
         />
        </div>
        {status === 'error' && (
         <div className="flex items-start gap-3 rounded-lg border border-red-400 bg-red-50 p-4 text-sm text-red-800" role="alert">
          <AlertCircle className="h-5 w-5 flex-shrink-0 mt-0.5" />
          <div>
           <p className="font-semibold">{errorMessage}</p>
           <p className="mt-1">
            Nothing was lost. You can{' '}
            <a href={mailtoFallback()} className="underline font-semibold">
             send this by email instead
            </a>{' '}
            or call (888) 725-8040.
           </p>
          </div>
         </div>
        )}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
         <div>
          <label htmlFor="name" className="block text-sm font-medium text-ink mb-2">Name *</label>
          <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} required
           className="w-full px-4 py-3 bg-surface border border-accent text-ink rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent"
           placeholder="Your full name" autoComplete="name" />
         </div>
         <div>
          <label htmlFor="email" className="block text-sm font-medium text-ink mb-2">Email *</label>
          <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required
           className="w-full px-4 py-3 bg-surface border border-accent text-ink rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent"
           placeholder="your@email.com" autoComplete="email" />
         </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
         <div>
          <label htmlFor="phone" className="block text-sm font-medium text-ink mb-2">Phone *</label>
          <input type="tel" id="phone" name="phone" value={formData.phone} onChange={handleChange} required
           className="w-full px-4 py-3 bg-surface border border-accent text-ink rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent"
           placeholder="(312) 555-0123" autoComplete="tel" />
         </div>
         <div className="md:col-span-2 rounded-lg border border-line bg-surface p-4">
          <label className="flex items-start gap-3 text-sm text-ink-soft">
           <input type="checkbox" name="smsConsent" checked={formData.smsConsent} onChange={(e) => setFormData({ ...formData, smsConsent: e.target.checked })} className="mt-1 h-4 w-4 rounded border-accent bg-surface text-accent" />
           <span>By providing your phone number, you agree to receive SMS (e.g., Marketing, Customer Care) from Lillian Management LLC. Message frequency may vary. Standard Message and Data Rates may apply. Reply STOP to opt out. Reply HELP for help. <a href="/privacy" className="text-accent underline">Privacy Policy</a> and <a href="/terms" className="text-accent underline">Terms of Service</a>.</span>
          </label>
          <p className="mt-2 text-xs text-ink-faint">SMS consent is optional and is separate from acceptance of our Terms of Service and Privacy Policy.</p>
         </div>
         <div>
          <label htmlFor="industry" className="block text-sm font-medium text-ink mb-2">Industry *</label>
          <select id="industry" name="industry" value={formData.industry} onChange={handleChange} required
           className="w-full px-4 py-3 bg-surface border border-accent text-ink rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent">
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
         <label htmlFor="monthlyRevenue" className="block text-sm font-medium text-ink mb-2">Monthly Revenue (Optional)</label>
         <select id="monthlyRevenue" name="monthlyRevenue" value={formData.monthlyRevenue} onChange={handleChange}
          className="w-full px-4 py-3 bg-surface border border-accent text-ink rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent">
          <option value="">Select revenue range</option>
          <option value="0-10k">$0 - $10,000</option>
          <option value="10k-25k">$10,000 - $25,000</option>
          <option value="25k-50k">$25,000 - $50,000</option>
          <option value="50k-100k">$50,000 - $100,000</option>
          <option value="100k+">$100,000+</option>
         </select>
        </div>

        <div>
         <label htmlFor="message" className="block text-sm font-medium text-ink mb-2">Message *</label>
         <textarea id="message" name="message" value={formData.message} onChange={handleChange} required rows={4}
          className="w-full px-4 py-3 bg-surface border border-accent text-ink rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent"
          placeholder="Tell us about your business goals." />
        </div>

        <button type="submit" disabled={status === 'submitting'}
         className="w-full btn btn-primary btn-sheen text-accent-ink py-3 px-6 rounded-lg font-semibold hover:opacity-90 transition-all duration-200 shadow-lg hover:shadow-xl disabled:opacity-60 disabled:cursor-not-allowed">
         {status === 'submitting' ? 'Sending…' : 'Send Message'}
        </button>
       </form>
       )}
      </motion.div>
     </div>
    </div>
   </section>
  </div>
 );
};

export default Contact;
