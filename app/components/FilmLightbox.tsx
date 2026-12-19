'use client';

import { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';

interface FilmLightboxProps {
  stills: string[];
  title: string;
  labels: { still: string; previous: string; next: string; close: string };
}

export default function FilmLightbox({ stills, title, labels }: FilmLightboxProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const goNext = useCallback(() => {
    setSelectedIndex((prev) => {
      if (prev === null) return null;
      return (prev + 1) % stills.length;
    });
  }, [stills.length]);

  const goPrev = useCallback(() => {
    setSelectedIndex((prev) => {
      if (prev === null) return null;
      return (prev - 1 + stills.length) % stills.length;
    });
  }, [stills.length]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowRight') goNext();
      if (e.key === 'ArrowLeft') goPrev();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [goNext, goPrev]);

  return (
    <>
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
        {stills.map((still, index) => (
          <motion.button
            key={index}
            onClick={() => setSelectedIndex(index)}
            className="relative aspect-video overflow-hidden cursor-pointer"
            whileHover={{ scale: 1.03 }}
            transition={{ duration: 0.2 }}
          >
            <Image
              src={still}
              alt={`${title} ${labels.still} ${index + 1}`}
              fill
              className="object-cover"
            />
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {selectedIndex !== null && (
          <motion.div
            className="fixed inset-0 bg-black z-50 flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <button
              onClick={() => setSelectedIndex(null)}
              className="absolute top-10 right-10 w-[30px] h-[30px] flex items-center justify-center"
              aria-label={labels.close}
            >
              <svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M6 6L24 24M24 6L6 24" stroke="white" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </button>

            <button
              onClick={goPrev}
              className="absolute left-10 w-[30px] h-[30px] flex items-center justify-center"
              aria-label={labels.previous}
            >
              <svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M19 5L9 15L19 25" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>

            <AnimatePresence mode="wait">
              <motion.div
                key={selectedIndex}
                className="relative w-full xs:w-[960px] aspect-[960/700]"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.15 }}
              >
                <Image
                  src={stills[selectedIndex]}
                  alt={`${title} ${labels.still} ${selectedIndex + 1}`}
                  fill
                  className="object-contain"
                />
              </motion.div>
            </AnimatePresence>

            <button
              onClick={goNext}
              className="absolute right-10 w-[30px] h-[30px] flex items-center justify-center"
              aria-label={labels.next}
            >
              <svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M11 5L21 15L11 25" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
