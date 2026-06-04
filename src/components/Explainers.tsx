import React from 'react';
import { TrendingUp, BarChart3 } from 'lucide-react';

const Explainers: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Key Features Explained
          </h2>
          <p className="text-xl text-gray-600">
            Understanding our advanced optimization tools
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-blue-50 p-6 rounded-lg border border-blue-200">
            <div className="flex items-center mb-4">
              <TrendingUp className="h-8 w-8 text-blue-600 mr-3" />
              <h3 className="text-xl font-semibold text-blue-900">
                Predictive Optimizer
              </h3>
            </div>
            <p className="text-blue-800">
              Your budget's smart autopilot. It watches what's working (messages, offers, channels) 
              and quietly moves more effort to the winners—while pausing what's not. You get a short 
              weekly "Do More / Do Less" note and better results from the same spend.
            </p>
          </div>

          <div className="bg-green-50 p-6 rounded-lg border border-green-200">
            <div className="flex items-center mb-4">
              <BarChart3 className="h-8 w-8 text-green-600 mr-3" />
              <h3 className="text-xl font-semibold text-green-900">
                Executive Scorecard
              </h3>
            </div>
            <p className="text-green-800">
              Your profit dashboard. One page shows: CAC (cost to win a customer), LTV (value over time), 
              Payback (months to earn CAC back), and Cohorts (which months/channels retain better). 
              Scale what's profitable and fix leaks—without spreadsheets.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Explainers;