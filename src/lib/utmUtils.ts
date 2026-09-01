// UTM Tracking Persistence — stores UTM params from URL to localStorage
// and makes them available throughout the funnel for analytics and booking links.

const UTM_STORAGE_KEY = 'laos_utm_params';
const KNOWN_UTM_PARAMS = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_term',
  'utm_content',
  'ref',
  'c',
] as const;

export type UtmParams = Record<string, string>;

/**
 * Capture UTM params from the current URL and merge them into localStorage.
 * Existing stored values are not overwritten by empty URL values.
 */
export function captureUtmParams(): UtmParams {
  if (typeof window === 'undefined') return {};

  const urlParams = new URLSearchParams(window.location.search);
  const stored = getStoredUtmParams();
  const updated: UtmParams = { ...stored };

  let changed = false;
  for (const key of KNOWN_UTM_PARAMS) {
    const value = urlParams.get(key);
    if (value) {
      updated[key] = value;
      changed = true;
    }
  }

  if (changed) {
    try {
      window.localStorage.setItem(UTM_STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // localStorage may be unavailable (private mode)
    }
  }

  return updated;
}

/**
 * Retrieve stored UTM params from localStorage.
 */
export function getStoredUtmParams(): UtmParams {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(UTM_STORAGE_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as UtmParams;
  } catch {
    return {};
  }
}

/**
 * Append stored UTM params to a URL as query string.
 */
export function appendUtmToUrl(baseUrl: string): string {
  const params = getStoredUtmParams();
  if (Object.keys(params).length === 0) return baseUrl;

  const url = new URL(baseUrl);
  for (const [key, value] of Object.entries(params)) {
    if (!url.searchParams.has(key)) {
      url.searchParams.set(key, value);
    }
  }
  return url.toString();
}

/**
 * Get UTM params as an object suitable for analytics properties.
 */
export function getUtmForAnalytics(): Record<string, string> {
  const params = getStoredUtmParams();
  const result: Record<string, string> = {};
  for (const key of ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'] as const) {
    if (params[key]) result[key] = params[key];
  }
  if (params.ref) result.ref = params.ref;
  if (params.c) result.c = params.c;
  return result;
}

/**
 * Clear stored UTM params (useful when the user completes the funnel).
 */
export function clearUtmParams(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(UTM_STORAGE_KEY);
  } catch {
    // no-op
  }
}