import React from 'react';

const StickyMobileCTA: React.FC = () => {
  const assessmentUrl = 'https://lillianmgt.com';

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 bg-gradient-to-r from-[#69d4ff] to-[#032636] p-4 shadow-lg z-50">
      <a
        href={assessmentUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="w-full bg-white text-[#032636] font-bold py-3 px-6 rounded-lg text-center block hover:bg-[#a5c2cf] transition-colors duration-200"
      >
        Take the 2-Minute Assessment
      </a>
    </div>
  );
};

export default StickyMobileCTA;