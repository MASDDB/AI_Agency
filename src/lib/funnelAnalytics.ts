// 17 Analytics Events for the Hidden Profit Funnel
// All events use the shared trackEvent() from analytics.ts
import { trackEvent } from './analytics';
import { getUtmForAnalytics } from './utmUtils';

/**
 * Merge UTM params into every event payload automatically.
 */
function withUtm(properties?: Record<string, unknown>): Record<string, unknown> {
  return { ...getUtmForAnalytics(), ...(properties ?? {}) };
}

export function trackFunnelPageView(location: string): void {
  trackEvent('funnel_page_viewed', withUtm({ page: location }));
}

export function trackFunnelStart(location: string = 'landing_hero'): void {
  trackEvent('funnel_started', withUtm({ location }));
}

export function trackFunnelLeadCaptured(leadInfo: Record<string, unknown>): void {
  trackEvent('funnel_lead_captured', withUtm(leadInfo));
}

export function trackQuizStepCompleted(step: number, totalSteps: number): void {
  trackEvent('funnel_quiz_step_completed', withUtm({ step, totalSteps }));
}

export function trackQuizCompleted(answers: Record<string, unknown>): void {
  trackEvent('funnel_quiz_completed', withUtm(answers));
}

export function trackResultsViewed(results: Record<string, unknown>): void {
  trackEvent('funnel_results_viewed', withUtm(results));
}

export function trackCalculatorInteracted(property: string, value: unknown): void {
  trackEvent('funnel_calculator_interacted', withUtm({ property, value }));
}

export function trackBookingClicked(location: string, qualificationTier?: string): void {
  trackEvent('funnel_booking_clicked', withUtm({ location, qualificationTier }));
}

export function trackCaseStudyViewed(index: number, title: string): void {
  trackEvent('funnel_case_study_viewed', withUtm({ index, title }));
}

export function trackFaqExpanded(index: number, question: string): void {
  trackEvent('funnel_faq_expanded', withUtm({ index, question }));
}

export function trackObjectionViewed(objection: string): void {
  trackEvent('funnel_objection_viewed', withUtm({ objection }));
}

export function trackMissionSelected(missionId: string): void {
  trackEvent('funnel_mission_selected', withUtm({ missionId }));
}

export function trackFounderSectionScrolled(): void {
  trackEvent('funnel_founder_section_scrolled', withUtm({}));
}

export function trackNinetyDaySectionViewed(): void {
  trackEvent('funnel_90day_section_viewed', withUtm({}));
}

export function trackCalculatorCompleted(ebitda: number, multiplier: number, enterpriseValue: number): void {
  trackEvent('funnel_calculator_completed', withUtm({ ebitda, multiplier, enterpriseValue }));
}

export function trackQualificationTierShown(tier: 'A' | 'B' | 'C', reasons: string[]): void {
  trackEvent('funnel_qualification_tier_shown', withUtm({ tier, reasons }));
}

export function trackSocialProofViewed(itemId: string): void {
  trackEvent('funnel_social_proof_viewed', withUtm({ itemId }));
}