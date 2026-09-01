// EBITDA & Enterprise Value Calculator Logic
// Interactive calculator that shows how improving EBITDA impacts enterprise value.

export interface EbitdaInputs {
  annualRevenue: number;
  currentEbitdaMargin: number; // percentage, e.g. 10 means 10%
  ebitdaMultiple: number; // e.g. 3.5x
}

export interface EbitdaCalcResult {
  currentEbitda: number;
  currentEnterpriseValue: number;
  improvedEbitdaMargin: number;
  improvedEbitda: number;
  improvedEnterpriseValue: number;
  valueUplift: number;
}

/**
 * Calculate enterprise value change from improving EBITDA margin.
 * The "improved" margin assumes the business recovers hidden profit leaks,
 * which industry data suggests adds 3-8 points to EBITDA margin.
 */
export function calculateEnterpriseValue(inputs: EbitdaInputs): EbitdaCalcResult {
  const { annualRevenue, currentEbitdaMargin, ebitdaMultiple } = inputs;

  const currentEbitda = Math.round((annualRevenue * currentEbitdaMargin) / 100);
  const currentEnterpriseValue = Math.round(currentEbitda * ebitdaMultiple);

  // Realistic improvement from hidden profit recovery: 3-8 points depending on starting margin
  const improvementPoints = currentEbitdaMargin < 8 ? 8 : currentEbitdaMargin < 12 ? 6 : 4;
  const improvedEbitdaMargin = currentEbitdaMargin + improvementPoints;
  const improvedEbitda = Math.round((annualRevenue * improvedEbitdaMargin) / 100);
  const improvedEnterpriseValue = Math.round(improvedEbitda * ebitdaMultiple);
  const valueUplift = improvedEnterpriseValue - currentEnterpriseValue;

  return {
    currentEbitda,
    currentEnterpriseValue,
    improvedEbitdaMargin,
    improvedEbitda,
    improvedEnterpriseValue,
    valueUplift,
  };
}

/**
 * Map revenue range string to a numeric midpoint for the calculator default.
 */
export function revenueRangeToNumber(revenueRange: string): number {
  const map: Record<string, number> = {
    '< $500k': 350000,
    '$500k – $1M': 750000,
    '$1M – $3M': 2000000,
    '$3M – $5M': 4000000,
    '$5M+': 6500000,
    'Under $500k': 350000,
    '$500k–$1M': 750000,
    '$1M–$3M': 2000000,
    '$3M–$5M': 4000000,
    '$5M–$10M': 6500000,
    '$10M+': 10000000,
  };
  return map[revenueRange] ?? 1000000;
}

/**
 * Suggest a default EBITDA multiple based on revenue size.
 * Smaller businesses trade at lower multiples.
 */
export function suggestMultiple(annualRevenue: number): number {
  if (annualRevenue >= 5000000) return 4.0;
  if (annualRevenue >= 2000000) return 3.5;
  if (annualRevenue >= 750000) return 3.0;
  return 2.5;
}

/**
 * Suggest a default EBITDA margin based on revenue size and industry.
 */
export function suggestEbitdaMargin(annualRevenue: number): number {
  if (annualRevenue >= 5000000) return 12;
  if (annualRevenue >= 2000000) return 10;
  if (annualRevenue >= 750000) return 8;
  return 6;
}