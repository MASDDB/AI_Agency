import React from 'react';
import { motion } from 'framer-motion';

const Terms: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#03070a] py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-[#032636] rounded-lg p-8 border border-[#69d4ff]"
        >
          <h1 className="text-3xl font-bold text-white mb-8">Terms of Service</h1>
          
          <div className="space-y-6 text-[#a5c2cf]">
            <section>
              <h2 className="text-xl font-semibold text-white mb-3">Acceptance of Terms</h2>
              <p>
                By accessing and using our services, you accept and agree to be bound by the terms 
                and provision of this agreement. If you do not agree to abide by the above, please 
                do not use this service.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-white mb-3">Use License</h2>
              <p>
                Permission is granted to temporarily use our services for personal, non-commercial 
                transitory viewing only. This is the grant of a license, not a transfer of title, 
                and under this license you may not modify or copy the materials.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-white mb-3">Service Description</h2>
              <p>
                Lillian Management LLC provides AI-powered automation services including appointment 
                booking, lead reactivation, and customer service solutions. We reserve the right to 
                modify or discontinue services at any time without notice.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-white mb-3">User Responsibilities</h2>
              <p>
                You are responsible for maintaining the confidentiality of your account information 
                and for all activities that occur under your account. You agree to notify us immediately 
                of any unauthorized use of your account.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-white mb-3">Payment Terms</h2>
              <p>
                Payment for services is due according to the terms specified in your service agreement. 
                Late payments may result in service suspension. All fees are non-refundable unless 
                otherwise specified in writing.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-white mb-3">Limitation of Liability</h2>
              <p>
                In no event shall Lillian Management LLC be liable for any damages (including, without 
                limitation, damages for loss of data or profit, or due to business interruption) arising 
                out of the use or inability to use our services.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-white mb-3">Termination</h2>
              <p>
                Either party may terminate this agreement at any time with written notice. Upon termination, 
                your right to use the services will cease immediately, and any outstanding fees will become 
                immediately due and payable.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-white mb-3">Governing Law</h2>
              <p>
                These terms and conditions are governed by and construed in accordance with the laws 
                of Illinois, and you irrevocably submit to the exclusive jurisdiction of the courts 
                in that state or location.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-white mb-3">Contact Information</h2>
              <p>
                If you have any questions about these Terms of Service, please contact us at:
              </p>
              <div className="mt-2">
                <p className="text-[#69d4ff]">Email: info@lillianmgmt.com</p>
                <p>Lillian Management LLC</p>
                <p>Cook & Will County, IL</p>
              </div>
            </section>
          </div>

          <div className="mt-8 pt-6 border-t border-[#69d4ff]">
            <p className="text-sm text-[#a5c2cf]">
              Effective Date: January 1, 2026<br />
              Last Updated: January 1, 2026
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Terms;