import { useEffect, useState } from 'react';
import HiddenProfitGoalQuiz from './HiddenProfitGoalQuiz';
import { getAssessmentVariant, persistAssessmentVariant, type AssessmentVariant } from '../lib/assessmentExperiment';
import { trackEvent } from '../lib/analytics';

export default function HiddenProfitQuizExperiment(): React.ReactElement {
  const [variant, setVariant] = useState<AssessmentVariant | null>(null);

  useEffect(() => {
    const assigned = getAssessmentVariant(window.location.search, window.localStorage);
    persistAssessmentVariant(assigned, window.localStorage);
    setVariant(assigned);
    trackEvent('assessment_experiment_viewed', { experiment: 'hidden_profit_quiz_v2_goal_routed', variant: assigned });
  }, []);

  if (!variant) return <div className="min-h-[80vh] bg-[#03070a]" aria-label="Loading assessment" />;
  return <HiddenProfitGoalQuiz />;
}
