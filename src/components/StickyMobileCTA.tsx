import React from 'react';
import { Link } from 'react-router-dom';
import { scorecardPath } from '../lib/site';

const StickyMobileCTA: React.FC = () => {
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 bg-gradient-to-r from-[#69d4ff] to-[#032636] p-4 shadow-lg z-50">
      <Link
        to={scorecardPath}
        className="w-full bg-white text-[#032636] font-bold py-3 px-6 rounded-lg text-center block hover:bg-[#a5c2cf] transition-colors duration-200"
      >
        Take the 2-Minute Assessment
      </Link>
    </div>
  );
};

export default StickyMobileCTA;
