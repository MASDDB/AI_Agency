import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const RotatingHeadline: React.FC = () => {
  const headlines = [
    'Tired of chasing leads?',
    'Too busy to follow up?',
    'Missing sales while you\'re working?',
    'Need help without hiring anyone?',
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % headlines.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="h-20 flex items-center justify-center">
      <AnimatePresence mode="wait">
        <motion.h1
          key={currentIndex}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.5 }}
          className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 text-center"
        >
          {headlines[currentIndex]}
        </motion.h1>
      </AnimatePresence>
    </div>
  );
};

export default RotatingHeadline;