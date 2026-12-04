import React from 'react';
import RouteMetadata from '../components/RouteMetadata';
import { motion } from 'framer-motion';

const Privacy: React.FC = () => {
  return (
    <div className="min-h-screen bg-page py-16">

      <RouteMetadata
      title="Privacy Policy | Lillian Management"
      description="How Lillian Management LLC collects, uses and protects information submitted through lillianmgmt.com."
      robots="index, follow"
      />      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-lg border border-accent bg-surface p-8"
        >
          <h1 className="mb-3 text-3xl font-bold text-ink">Privacy Policy</h1>
          <p className="mb-8 text-sm text-ink-faint">Effective date: September 2, 2026</p>

          <div className="space-y-6 text-ink-soft">
            <section>
              <h2 className="mb-3 text-xl font-semibold text-ink">Who We Are</h2>
              <p>Lillian Management LLC operates lillianmgmt.com and provides business-improvement, customer follow-up, appointment, and related consulting services. In this policy, “we,” “us,” and “our” mean Lillian Management LLC.</p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-ink">Information We Collect</h2>
              <p>We collect information you submit, such as your name, company name, email address, phone number, website, business information, assessment answers, booking details, and communications with us. We also collect technical information such as IP address, browser/device information, pages viewed, referral URLs, cookies, and UTM campaign parameters.</p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-ink">How We Use Information</h2>
              <ul className="list-inside list-disc space-y-1">
                <li>Provide assessment results, requested information, consultations, and services.</li>
                <li>Respond to inquiries, schedule or administer appointments, and provide service messages.</li>
                <li>With separate permission where required, send marketing email, calls, or text messages about relevant services.</li>
                <li>Measure site and campaign performance, prevent abuse, maintain security, and improve our services.</li>
                <li>Comply with law, enforce our terms, and protect our rights.</li>
              </ul>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-ink">Email, Calls, and Text Messages</h2>
              <p>We do not treat submitting a phone number as consent to marketing calls or texts. Any marketing call or text consent must be separately and clearly provided. Consent is not a condition of purchasing anything. Message frequency varies. Message and data rates may apply. You can withdraw text consent at any time by replying STOP, and request help by replying HELP. You can withdraw marketing email consent by using the unsubscribe link or contacting us. Transactional or service messages may still be sent when necessary to deliver a requested service, subject to applicable law.</p>
              <p className="mt-3">Commercial email from us will identify the sender, use accurate routing and subject information, include our valid physical postal address, and provide a clear unsubscribe method. We process unsubscribe requests promptly and within the time required by applicable law.</p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-ink">Sharing and Service Providers</h2>
              <p>We do not sell personal information. We may disclose information to service providers that host our site, provide analytics, CRM, scheduling, email, messaging, security, or other business services; to professional advisers; or when necessary to comply with law, protect people or property, or complete a business transfer. Providers may process information only for the services they perform for us.</p>
              <p className="mt-3">We will not share your opt-in to an SMS campaign with any third party for purposes unrelated to providing you with the services of that campaign. We may share your Personal Data, including your SMS opt-in or consent status, with third parties that help us provide our messaging services, including but not limited to platform providers, phone companies, and any other vendors who assist us in the delivery of text messages. All of the above categories exclude text messaging originator opt-in data and consent; this information will not be shared with any third parties.</p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-ink">Cookies and Analytics</h2>
              <p>We use cookies, local/session storage, and similar technologies for site functionality, measurement, attribution, and security. You can control cookies through your browser. Disabling some technologies may affect site functionality. Do not submit sensitive financial, health, or other highly sensitive information through the assessment.</p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-ink">Retention and Your Choices</h2>
              <p>We retain information for as long as reasonably necessary for the purposes described here, legal obligations, dispute resolution, security, and legitimate business records. You may request access, correction, deletion, or restriction of your information, or withdraw consent, by emailing support@lillianmgmt.com. You may also clear locally stored assessment data through your browser. We will verify requests as reasonably necessary and respond as required by applicable law.</p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-ink">Security and Children</h2>
              <p>We use reasonable administrative, technical, and organizational safeguards, but no internet transmission or storage system is guaranteed secure. Our site is not directed to children under 13, and we do not knowingly collect their personal information.</p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-ink">Changes and Contact</h2>
              <p>We may update this policy by posting a revised version and effective date. Questions or privacy requests may be sent to <a className="text-accent hover:underline" href="mailto:support@lillianmgmt.com">support@lillianmgmt.com</a>.</p>
              <address className="mt-3 not-italic">
                Lillian Management LLC<br />
                18141 Dixie Hwy, Ste 202 #258<br />
                Homewood, IL 60430<br />
                United States
              </address>
            </section>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Privacy;
