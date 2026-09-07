import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import HiddenProfitQuiz from './HiddenProfitQuiz';
import HiddenProfitAdaptiveQuiz from './HiddenProfitAdaptiveQuiz';
import { getAssessmentVariant, persistAssessmentVariant, type AssessmentVariant } from '../lib/assessmentExperiment';
import { trackEvent } from '../lib/analytics';

export default function HiddenProfitQuizExperiment(): React.ReactElement {
  const [searchParams] = useSearchParams();
  const [variant, setVariant] = useState<AssessmentVariant | null>(null);

  useEffect(() => {
    const assigned = getAssessmentVariant(window.location.search, window.localStorage);
    persistAssessmentVariant(assigned, window.localStorage);
    setVariant(assigned);
    trackEvent('assessment_experiment_viewed', { experiment: 'hidden_profit_quiz_v1', variant: assigned });
  }, []);

  if (!variant) return <div className="min-h-[80vh] bg-[#03070a]" aria-label="Loading assessment" />;
  if (searchParams.get('variant') === 'b' || variant === 'b') return <HiddenProfitAdaptiveQuiz />;
  return <HiddenProfitQuiz />;
}
