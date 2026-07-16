import { defaultBookingUrl } from './scorecard';

const env = (import.meta as ImportMeta & { env?: Record<string, string> }).env ?? {};

export const bookingUrl = env.NEXT_PUBLIC_BOOKING_URL || env.VITE_BOOKING_URL || defaultBookingUrl;

export const isScorecardHost = typeof window !== 'undefined' && window.location.hostname.startsWith('scorecard.');

export const scorecardPath = isScorecardHost ? '/' : '/scorecard';
export const scorecardAssessmentPath = isScorecardHost ? '/assessment' : '/scorecard/assessment';
export const scorecardResultsPath = isScorecardHost ? '/results' : '/scorecard/results';
export const scorecardBookPath = isScorecardHost ? '/book' : '/scorecard/book';
export const scorecardPrivacyPath = isScorecardHost ? '/privacy' : '/scorecard/privacy';
