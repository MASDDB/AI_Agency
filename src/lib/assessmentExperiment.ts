export type AssessmentVariant = 'a' | 'b';
export const ASSESSMENT_EXPERIMENT_ID = 'hidden_profit_quiz_v1';

const VARIANT_STORAGE_KEY = 'lillian-hidden-profit-assessment-variant';

export function getAssessmentVariant(search: string, storage: Storage | null): AssessmentVariant {
  const requested = new URLSearchParams(search).get('variant')?.toLowerCase();
  if (requested === 'a' || requested === 'b') return requested;

  const stored = storage?.getItem(VARIANT_STORAGE_KEY);
  if (stored === 'a' || stored === 'b') return stored;

  const assigned: AssessmentVariant = Math.random() < 0.5 ? 'a' : 'b';
  storage?.setItem(VARIANT_STORAGE_KEY, assigned);
  return assigned;
}

export function persistAssessmentVariant(variant: AssessmentVariant, storage: Storage | null): void {
  storage?.setItem(VARIANT_STORAGE_KEY, variant);
}
