import React from 'react';
import { COMPARISON } from '../config/pricing';

const FeatureComparisonTable: React.FC = () => {
  return (
    <section id="comparison" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Feature Comparison
          </h2>
          <p className="text-xl text-gray-600">
            Compare what's included in each plan
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">
                    Feature
                  </th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900">
                    Momentum Engine
                  </th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900">
                    AI Closer
                  </th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900">
                    Infinity Stack
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {COMPARISON.map((row, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm font-medium text-gray-900">
                      {row.feature}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600 text-center">
                      {row.momentum}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600 text-center">
                      {row.aiCloser}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600 text-center">
                      {row.infinity}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeatureComparisonTable;