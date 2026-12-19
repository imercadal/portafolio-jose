'use client';

import { motion } from 'framer-motion';

interface HeroContentProps {
  title: string;
  year: number;
  country: string;
  language: string;
  duration?: number;
  logline: string;
}

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' as const } },
};

export default function HeroContent({ title, year, country, language, duration, logline }: HeroContentProps) {
  return (
    <div className="flex w-full items-end justify-between">
      <motion.div
        className="max-w-[500px]"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.h1 className="tracking-[0.5px] leading-[23px]" variants={itemVariants}>
          {title}
        </motion.h1>
        <motion.p className="body-text" variants={itemVariants}>
          {year}, {country}{language ? ` \u2014 ${language}` : ''}{duration ? ` \u2014 ${duration} min.` : ''}
        </motion.p>
        <motion.p className="body-text italic" variants={itemVariants}>
          {logline}
        </motion.p>
      </motion.div>

      <motion.div
        className="hidden w-[35px] h-[100px] xs:flex flex-col items-center justify-end"
        animate={{ y: [0, 12, 0], opacity: [1, 0.6, 1] }}
        transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="30" height="54" viewBox="0 0 30 54" fill="none">
          <path d="M15 54L0 39.8955L3 37.0746L12.8571 46.2929V29.9972V0H17.1429V46.2929L27 37.0243L30 39.8955L15 54Z" fill="white"/>
        </svg>
      </motion.div>
    </div>
  );
}
