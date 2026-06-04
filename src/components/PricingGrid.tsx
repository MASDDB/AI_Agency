import React, { useState } from 'react';
import { Star, Check } from 'lucide-react';
import { PLANS } from '../config/pricing';

const PricingGrid: React.FC = () => {
  const [isAnnual, setIsAnnual] = useState(false);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Choose Your AI System
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            All plans include setup, training, and ongoing optimization
          </p>
          
          {/* Billing Toggle */}
          <div className="flex items-center justify-center mb-8">
            <span className={`mr-3 ${!isAnnual ? 'text-blue-600 font-semibold' : 'text-gray-500'}`}>
              Monthly
            </span>
            <button
              onClick={() => setIsAnnual(!isAnnual)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                isAnnual ? 'bg-blue-600' : 'bg-gray-300'
              }`}
              aria-label="Toggle annual billing"
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  isAnnual ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
            <span className={`ml-3 ${isAnnual ? 'text-blue-600 font-semibold' : 'text-gray-500'}`}>
              Annual
            </span>
            {isAnnual && (
              <span className="ml-2 bg-green-100 text-green-800 px-2 py-1 rounded-full text-sm font-semibold">
                3 months free
              </span>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PLANS.map((plan, index) => (
            <div
              key={plan.slug}
              className={`relative bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-200 ${
                plan.mostPopular ? 'ring-2 scale-105' : 'border border-gray-200'
              }`}
              style={{
                borderColor: plan.mostPopular ? plan.color : undefined,
                ringColor: plan.mostPopular ? plan.color : undefined
              }}
            >
              {plan.mostPopular && (
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                  <div 
                    className="text-white px-4 py-1 rounded-full text-sm font-semibold flex items-center"
                    style={{ backgroundColor: plan.color }}
                  >
                    <Star className="h-4 w-4 mr-1" />
                    Most Popular
                  </div>
                </div>
              )}
              
              <div className="p-6">
                {/* Header */}
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    {plan.name}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4">
                    {plan.tagline}
                  </p>
                  
                  {/* Pricing */}
                  <div className="mb-4">
                    <div className="text-sm text-gray-500 mb-1">
                      Setup: {formatPrice(plan.setup)}
                    </div>
                    <div className="flex items-baseline justify-center">
                      <span className="text-4xl font-bold text-gray-900">
                        {formatPrice(isAnnual ? Math.round(plan.annual / 12) : plan.monthly)}
                      </span>
                      <span className="text-lg text-gray-500 ml-1">/month</span>
                    </div>
                    {isAnnual && (
                      <div className="text-sm text-green-600 font-medium">
                        Save {formatPrice(plan.monthly * 12 - plan.annual)} annually
                      </div>
                    )}
                  </div>
                  
                  <div className="text-xs text-gray-500 mb-4">
                    {plan.bestFor}
                  </div>
                </div>

                {/* Features */}
                <ul className="space-y-3 mb-6">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start">
                      <Check className="h-4 w-4 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* Guarantee */}
                <div className="bg-gray-50 p-3 rounded-lg mb-6">
                  <div className="text-xs font-medium text-gray-900 mb-1">Guarantee:</div>
                  <div className="text-xs text-gray-600">{plan.guarantee}</div>
                </div>

                {/* CTA */}
                <a
                  href={plan.ctaHref}
                  target="_blank"
                  rel="noopener"
                  className={`w-full inline-flex items-center justify-center px-6 py-3 rounded-lg font-semibold text-sm transition-all duration-200 ${
                    plan.mostPopular
                      ? 'text-white hover:opacity-90'
                      : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                  }`}
                  style={{
                    backgroundColor: plan.mostPopular ? plan.color : undefined
                  }}
                >
                  {plan.ctaLabel}
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingGrid;