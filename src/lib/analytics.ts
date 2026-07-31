// Simple analytics stub — logs to GTM dataLayer if available
/* eslint-disable @typescript-eslint/no-explicit-any */
declare global {
  interface Window {
    dataLayer?: any[];
  }
}

export function trackEvent(eventName: string, properties?: Record<string, any>): void {
  if (typeof window !== 'undefined' && (window as any).dataLayer) {
    (window as any).dataLayer.push({ event: eventName, ...properties });
  }
}

export {};