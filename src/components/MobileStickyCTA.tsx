import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

/**
 * One bar, two actions, sits above the thumb-safe area.
 * Replaces the old pair of duplicate sticky CTAs.
 */
const MobileStickyCTA: React.FC = () => {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-page/95 px-3 pb-[env(safe-area-inset-bottom)] pt-3 md:hidden"
      style={{ backdropFilter: 'blur(10px)' }}
    >
      <div className="flex items-center gap-2">
        <Link to="/hidden-profit" className="btn btn-primary btn-sheen flex-1 whitespace-nowrap py-3 text-sm text-accent-ink">
          Check for hidden profits
          <ArrowRight className="h-4 w-4" />
        </Link>
        <Link
          to="/book-demo"
          className="btn btn-secondary shrink-0 px-4 py-3 text-sm"
          aria-label="Book a review"
        >
          Book
        </Link>
      </div>
    </div>
  );
};

export default MobileStickyCTA;
