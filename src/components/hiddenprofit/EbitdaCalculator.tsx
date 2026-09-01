import { useState, useMemo, useCallback } from 'react';
import { TrendingUp, Calculator } from 'lucide-react';
import {
  calculateEnterpriseValue,
  suggestMultiple,
  suggestEbitdaMargin,
} from '../../lib/ebitdaUtils';
import { trackCalculatorInteracted, trackCalculatorCompleted } from '../../lib/funnelAnalytics';
import { appendUtmToUrl } from '../../lib/utmUtils';

const BOOKING_URL = 'https://cal.com/derrick-barnett-kxiqoc/30min';

function formatCurrency(value: number): string {
  if (value >= 1000000) {
    return `$${(value / 1000000).toFixed(2)}M`;
  }
  if (value >= 1000) {
    return `$${Math.round(value / 1000)}K`;
  }
  return `$${value.toLocaleString()}`;
}

interface EbitdaCalculatorProps {
  defaultRevenue?: number;
}

/**
 * Interactive EBITDA / Enterprise Value Calculator.
 * Shows how recovering hidden profit improves the business's sale value.
 */
export function EbitdaCalculator({ defaultRevenue = 2000000 }: EbitdaCalculatorProps) {
  const [annualRevenue, setAnnualRevenue] = useState<number>(defaultRevenue);
  const [currentMargin, setCurrentMargin] = useState<number>(() => suggestEbitdaMargin(defaultRevenue));
  const [multiple, setMultiple] = useState<number>(() => suggestMultiple(defaultRevenue));

  const result = useMemo(
    () => calculateEnterpriseValue({ annualRevenue, currentEbitdaMargin: currentMargin, ebitdaMultiple: multiple }),
    [annualRevenue, currentMargin, multiple]
  );

  const handleRevenueChange = useCallback((val: number) => {
    setAnnualRevenue(val);
    setCurrentMargin(suggestEbitdaMargin(val));
    setMultiple(suggestMultiple(val));
    trackCalculatorInteracted('annualRevenue', val);
  }, []);

  const handleMarginChange = useCallback((val: number) => {
    setCurrentMargin(val);
    trackCalculatorInteracted('currentEbitdaMargin', val);
  }, []);

  const handleMultipleChange = useCallback((val: number) => {
    setMultiple(val);
    trackCalculatorInteracted('ebitdaMultiple', val);
  }, []);

  const handleCalculate = useCallback(() => {
    trackCalculatorCompleted(result.currentEbitda, multiple, result.improvedEnterpriseValue);
  }, [result, multiple]);

  const bookingHref = appendUtmToUrl(BOOKING_URL);

  return (
    <div className="rounded-2xl border border-[#0f4f6b] bg-[#032636] p-6 shadow-lg sm:p-8">
      <div className="mb-6 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#022e41]">
          <Calculator className="h-5 w-5 text-[#69d4ff]" />
        </div>
        <div>
          <h3 className="text-xl font-bold text-white">Enterprise Value Calculator</h3>
          <p className="text-sm text-[#a5c2cf]">See what your business could be worth with hidden profit recovery.</p>
        </div>
      </div>

      {/* Inputs */}
      <div className="grid gap-5 sm:grid-cols-3">
        <div>
          <label htmlFor="calc-revenue" className="mb-2 block text-sm font-medium text-[#a5c2cf]">
            Annual Revenue
          </label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#7a9caa]">$</span>
            <input
              id="calc-revenue"
              type="number"
              min="100000"
              step="50000"
              value={annualRevenue}
              onChange={(e) => handleRevenueChange(Number(e.target.value) || 0)}
              className="w-full rounded-md border border-[#21424f] bg-[#040b10] py-2 pl-7 pr-3 text-white placeholder-[#4a6776] outline-none transition focus:border-[#69d4ff]"
              aria-label="Annual Revenue in dollars"
            />
          </div>
        </div>

        <div>
          <label htmlFor="calc-margin" className="mb-2 block text-sm font-medium text-[#a5c2cf]">
            Current EBITDA Margin: <span className="text-[#69d4ff]">{currentMargin}%</span>
          </label>
          <input
            id="calc-margin"
            type="range"
            min="2"
            max="25"
            step="1"
            value={currentMargin}
            onChange={(e) => handleMarginChange(Number(e.target.value))}
            className="w-full accent-[#69d4ff]"
            aria-label="Current EBITDA Margin percentage"
          />
        </div>

        <div>
          <label htmlFor="calc-multiple" className="mb-2 block text-sm font-medium text-[#a5c2cf]">
            EBITDA Multiple: <span className="text-[#69d4ff]">{multiple.toFixed(1)}x</span>
          </label>
          <input
            id="calc-multiple"
            type="range"
            min="2"
            max="6"
            step="0.5"
            value={multiple}
            onChange={(e) => handleMultipleChange(Number(e.target.value))}
            className="w-full accent-[#69d4ff]"
            aria-label="EBITDA Multiple"
          />
        </div>
      </div>

      {/* Results */}
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {/* Current state */}
        <div className="rounded-xl border border-[#193341] bg-[#050f15] p-5">
          <p className="text-xs font-semibold uppercase tracking-wide text-[#5c8896]">Today</p>
          <div className="mt-3 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-[#a5c2cf]">EBITDA</span>
              <span className="font-semibold text-white">{formatCurrency(result.currentEbitda)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-[#a5c2cf]">Enterprise Value</span>
              <span className="font-semibold text-white">{formatCurrency(result.currentEnterpriseValue)}</span>
            </div>
          </div>
        </div>

        {/* Improved state */}
        <div className="rounded-xl border border-[#0a7d3e] bg-[#0a2a1a] p-5">
          <div className="flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-[#4ade80]" />
            <p className="text-xs font-semibold uppercase tracking-wide text-[#4ade80]">After Hidden Profit Recovery</p>
          </div>
          <div className="mt-3 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-[#a5c2cf]">EBITDA (margin → {result.improvedEbitdaMargin}%)</span>
              <span className="font-semibold text-white">{formatCurrency(result.improvedEbitda)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-[#a5c2cf]">Enterprise Value</span>
              <span className="font-semibold text-[#4ade80]">{formatCurrency(result.improvedEnterpriseValue)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Value uplift callout */}
      <div className="mt-4 rounded-xl border border-[#0f4f6b] bg-[#022e41] p-5 text-center">
        <p className="text-sm text-[#a5c2cf]">Potential enterprise value increase</p>
        <p className="mt-1 text-3xl font-bold text-[#69d4ff]">
          +{formatCurrency(result.valueUplift)}
        </p>
        <p className="mt-1 text-xs text-[#7a9caa]">
          Based on recovering {result.improvedEbitdaMargin - currentMargin} additional EBITDA margin points from leak fixes, follow-up automation, and customer reactivation.
        </p>
      </div>

      {/* CTA */}
      <div className="mt-6 flex flex-col items-center gap-3">
        <a
          href={bookingHref}
          target="_blank"
          rel="noreferrer"
          onClick={handleCalculate}
          className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#69d4ff] to-[#032636] px-6 py-3 text-sm font-semibold text-white transition hover:opacity-90"
        >
          See This Work for Your Business
        </a>
        <p className="text-xs text-[#7a9caa]">Free 30-minute strategy call. No pressure, no pitch deck.</p>
      </div>
    </div>
  );
}