import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, Menu, X } from 'lucide-react';
import ThemeToggle from './ThemeToggle';

const NAV_ITEMS = [
  { path: '/services', label: 'Pricing' },
  { path: '/industries', label: 'Industries' },
  { path: '/about', label: 'About' },
  { path: '/blog', label: 'Blog' },
  { path: '/contact', label: 'Contact' },
];

const CHECKUP_URL = '/hidden-profit';

/**
 * Header — no animation library on the critical path.
 *
 * The sliding indicator is one element whose transform and width are measured
 * from the active link, and the drawer opens with a grid-rows transition. Both
 * are cheap enough to run on a phone, and neither blocks the first paint.
 */
const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [pill, setPill] = useState<{ x: number; width: number } | null>(null);
  const [progress, setProgress] = useState(0);

  const location = useLocation();
  const navRef = useRef<HTMLElement | null>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

  const measurePill = useCallback(() => {
    const nav = navRef.current;
    if (!nav) return;
    const active = NAV_ITEMS.find(
      (item) => location.pathname === item.path || location.pathname.startsWith(`${item.path}/`)
    );
    if (!active) {
      setPill(null);
      return;
    }
    const el = linkRefs.current[active.path];
    if (!el) {
      setPill(null);
      return;
    }
    setPill({ x: el.offsetLeft, width: el.offsetWidth });
  }, [location.pathname]);

  useLayoutEffect(() => {
    measurePill();
  }, [measurePill]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 10);
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', measurePill);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', measurePill);
    };
  }, [measurePill]);

  // Close the drawer on navigation, and lock the page behind it while open.
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMenuOpen]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-[background-color,border-color,box-shadow] duration-500 ease-smooth ${
        scrolled ? 'border-line bg-page shadow-card' : 'border-transparent bg-page'
      }`}
    >
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[2px] origin-left bg-accent transition-opacity duration-300"
        style={{ transform: `scaleX(${progress})`, opacity: scrolled ? 1 : 0 }}
      />

      <div className="mx-auto flex h-16 max-w-shell items-center justify-between gap-4 px-4 sm:px-6 lg:h-[4.5rem] lg:px-8">
        <Link to="/" className="group flex items-center gap-2.5" aria-label="Lillian Management — home">
          <span className="relative flex h-8 w-8 items-center justify-center">
            <img
              src="/Lillian_Head_White_192x192.png"
              alt=""
              width={32}
              height={32}
              className="brand-mark h-8 w-8 object-contain transition-transform duration-500 ease-smooth group-hover:scale-105"
            />
          </span>
          <span className="flex flex-col leading-none">
            <span className="text-[0.975rem] font-semibold tracking-tighter2 text-ink">Lillian Management</span>
            <span className="mt-0.5 text-[0.6875rem] font-medium tracking-wide text-ink-faint">
              Hidden profit recovery
            </span>
          </span>
        </Link>

        <nav ref={navRef} className="relative hidden items-center gap-1 md:flex" aria-label="Primary">
          <span
            aria-hidden="true"
            className="absolute left-0 top-1/2 -z-10 h-9 rounded-lg bg-accent-soft transition-[transform,width,opacity] duration-500 ease-smooth"
            style={{
              width: pill?.width ?? 0,
              transform: `translate3d(${pill?.x ?? 0}px, -50%, 0)`,
              opacity: pill ? 1 : 0,
            }}
          />
          {NAV_ITEMS.map((item) => {
            const active =
              location.pathname === item.path || location.pathname.startsWith(`${item.path}/`);
            return (
              <Link
                key={item.path}
                to={item.path}
                ref={(el) => {
                  linkRefs.current[item.path] = el;
                }}
                aria-current={active ? 'page' : undefined}
                className={`rounded-lg px-3.5 py-2 text-sm font-medium transition-colors duration-300 ${
                  active ? 'text-accent' : 'text-ink-soft hover:text-ink'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <ThemeToggle className="hidden sm:inline-flex" />
          <Link
            to={CHECKUP_URL}
            className="btn btn-primary btn-sheen hidden whitespace-nowrap px-5 py-2.5 text-sm text-accent-ink md:inline-flex"
          >
            Check for hidden profits
            <ArrowRight className="h-4 w-4" />
          </Link>
          <button
            type="button"
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            onClick={() => setIsMenuOpen((open) => !open)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-line text-ink transition-colors duration-300 hover:border-accent hover:text-accent md:hidden"
          >
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Drawer: always mounted, revealed by a grid-rows transition. */}
      <div
        id="mobile-menu"
        className={`grid overflow-hidden border-t border-line bg-page transition-[grid-template-rows,opacity] duration-500 ease-smooth md:hidden ${
          isMenuOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] border-transparent opacity-0'
        }`}
        aria-hidden={!isMenuOpen}
      >
        <div className="min-h-0">
          <div className="mx-auto max-w-shell px-4 pb-6 pt-4 sm:px-6">
            <nav className="flex flex-col" aria-label="Mobile">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  tabIndex={isMenuOpen ? 0 : -1}
                  className="flex items-center justify-between border-b border-line/70 py-3.5 text-base font-medium text-ink transition-colors duration-300 hover:text-accent"
                >
                  {item.label}
                  <ArrowRight className="h-4 w-4 text-ink-faint" />
                </Link>
              ))}
            </nav>

            <div className="mt-5 flex items-center justify-between gap-4">
              <span className="text-sm text-ink-soft">Appearance</span>
              <ThemeToggle />
            </div>

            <Link
              to={CHECKUP_URL}
              tabIndex={isMenuOpen ? 0 : -1}
              className="btn btn-primary btn-sheen mt-5 w-full whitespace-nowrap text-accent-ink"
            >
              Check for hidden profits
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
