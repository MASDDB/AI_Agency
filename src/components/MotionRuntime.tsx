import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const REVEAL_TARGETS = '.reveal, .reveal-child > *';

/**
 * Motion runtime — one small safety net, not a framework.
 *
 * Browsers with CSS scroll-driven animations (`animation-timeline: view()`)
 * run the reveal system with zero JavaScript. Everywhere else (Firefox today,
 * older Safari) this component applies the same rise with an
 * IntersectionObserver, and only then does the CSS hide anything — so a
 * failure here can never leave content invisible.
 */
export default function MotionRuntime() {
  const { pathname } = useLocation();

  useEffect(() => {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const supportsViewTimeline =
      typeof CSS !== 'undefined' &&
      typeof CSS.supports === 'function' &&
      CSS.supports('animation-timeline: view()');

    const root = document.documentElement;

    if (supportsViewTimeline) {
      root.classList.remove('vt-fallback', 'vt-ready');
      root.classList.add('vt-ready');
      return;
    }

    root.classList.add('vt-fallback');

    let observer: IntersectionObserver | null = null;

    const connect = () => {
      observer?.disconnect();
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-revealed');
              observer?.unobserve(entry.target);
            }
          });
        },
        { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
      );

      const targets = Array.from(document.querySelectorAll<HTMLElement>(REVEAL_TARGETS));
      targets.forEach((el, index) => {
        // Anything already on screen (the first viewport) shows immediately.
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.92) {
          el.classList.add('is-revealed');
          return;
        }
        el.style.setProperty('--reveal-delay', `${Math.min(index % 6, 5) * 55}ms`);
        observer?.observe(el);
      });
    };

    // Content is rendered by React after this effect — wait a frame.
    const frame = window.requestAnimationFrame(() => window.requestAnimationFrame(connect));

    return () => {
      window.cancelAnimationFrame(frame);
      observer?.disconnect();
    };
  }, [pathname]);

  return null;
}
