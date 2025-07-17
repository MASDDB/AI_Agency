import React from 'react';

const StickyMobileCTA: React.FC = () => {
  const assessmentUrl = 'https://effervescent-tiramisu-83b151.netlify.app';

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 bg-gradient-to-r from-blue-600 to-purple-600 p-4 shadow-lg z-50">
      <a
        href={assessmentUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="w-full bg-white text-blue-600 font-bold py-3 px-6 rounded-lg text-center block hover:bg-gray-50 transition-colors duration-200"
      >
        Take the 2-Minute Assessment
      </a>
    </div>
  );
};

export default StickyMobileCTA;