import React from 'react';
import { SITE } from '../config/pricing';

const PricingHero: React.FC = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="bg-gradient-to-br from-blue-50 to-purple-50 py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
          Get the Right AI System Based on Your Business Needs
        </h1>
        
        <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
          Like a doctor before a prescription—take the 2-minute AI Readiness Assessment. 
          We recommend a plan after your results.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
          <a
            href={SITE.assessmentUrl}
            target="_blank"
            rel="noopener"
            className="inline-flex items-center bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl"
          >
            Take the 2-Minute Assessment
          </a>
          
          <div className="flex gap-4">
            <button
              onClick={() => scrollToSection('comparison')}
              className="text-blue-600 hover:text-blue-700 font-medium underline"
            >
              Compare Features
            </button>
            <button
              onClick={() => scrollToSection('faq')}
              className="text-blue-600 hover:text-blue-700 font-medium underline"
            >
              FAQ
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PricingHero;