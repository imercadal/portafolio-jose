'use client';

import { useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';

interface StillsCarouselProps {
  stills: string[];
  title: string;
  labels: { still: string; previous: string; next: string };
  className?: string;
  sizes?: string;
  priority?: boolean;
}

// Incoming still slides in from the side of the arrow pressed while the current one slides out.
const slideVariants = {
  enter: (direction: number) => ({ x: direction > 0 ? '100%' : '-100%' }),
  center: { x: 0 },
  exit: (direction: number) => ({ x: direction > 0 ? '-100%' : '100%' }),
};

export default function StillsCarousel({ stills, title, labels, className = '', sizes = '100vw', priority = false }: StillsCarouselProps) {
  const [[index, direction], setState] = useState<[number, number]>([0, 0]);

  const paginate = (dir: number) => {
    setState(([i]) => [(i + dir + stills.length) % stills.length, dir]);
  };

  return (
    <div className={`relative overflow-hidden bg-black ${className}`}>
      <AnimatePresence initial={false} custom={direction}>
        <motion.div
          key={index}
          className="absolute inset-0"
          custom={direction}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.6, ease: [0.65, 0, 0.35, 1] }}
        >
          <Image
            src={stills[index]}
            alt={`${title} ${labels.still} ${index + 1}`}
            fill
            sizes={sizes}
            priority={priority && index === 0}
            className="object-cover"
          />
        </motion.div>
      </AnimatePresence>

      {stills.length > 1 && (
        <div className="absolute inset-0 z-10 flex items-center justify-between px-[30px] xs:px-10 pointer-events-none">
          <button
            onClick={() => paginate(-1)}
            aria-label={`${labels.previous}: ${title}`}
            className="pointer-events-auto rotate-180"
          >
            <Image src="/icons/gallery-arrow.svg" alt="" width={30} height={30} />
          </button>
          <button
            onClick={() => paginate(1)}
            aria-label={`${labels.next}: ${title}`}
            className="pointer-events-auto"
          >
            <Image src="/icons/gallery-arrow.svg" alt="" width={30} height={30} />
          </button>
        </div>
      )}
    </div>
  );
}
