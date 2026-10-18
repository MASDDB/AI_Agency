import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * GA4 page views for a single-page app.
 *
 * The Google tag is installed once in index.html with `send_page_view: false`,
 * so the only page_view hits are the ones sent here: one per route, including
 * the first. Without this a whole session looks like a single page view,
 * because the document never reloads.
 */

type GtagWindow = Window & { gtag?: (...args: unknown[]) => void };

export default function AnalyticsPageViews() {
  const location = useLocation();

  useEffect(() => {
    const send = () => {
      const gtag = (window as GtagWindow).gtag;
      if (typeof gtag !== 'function') return;
      const path = `${location.pathname}${location.search}`;
      gtag('event', 'page_view', {
        page_path: path,
        page_location: window.location.href,
        page_title: document.title,
      });
    };

    // Let RouteMetadata/Helmet settle the title before the hit is sent.
    const frame = window.requestAnimationFrame(() => window.setTimeout(send, 60));
    return () => window.cancelAnimationFrame(frame);
  }, [location.pathname, location.search]);

  return null;
}
