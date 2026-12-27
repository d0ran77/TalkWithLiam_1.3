import React from 'react';
import { motion } from 'motion/react';

interface PracticeChapterSketchProps {
  chapterIndex: number;
  animated?: boolean;
}

const DRAW_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const PracticeChapterSketch: React.FC<PracticeChapterSketchProps> = ({
  chapterIndex,
  animated = true,
}) => {
  const strokeTransition = {
    pathLength: { duration: 1.15, ease: DRAW_EASE },
    opacity: { duration: 0.35 },
  };

  const secondaryTransition = {
    pathLength: { duration: 0.9, delay: 0.25, ease: DRAW_EASE },
    opacity: { duration: 0.35, delay: 0.25 },
  };

  const drawProps = animated
    ? {
        initial: { pathLength: 0, opacity: 0 },
        whileInView: { pathLength: 1, opacity: 1 },
        viewport: { once: true, amount: 0.4 },
      }
    : {
        initial: { pathLength: 1, opacity: 1 },
        animate: { pathLength: 1, opacity: 1 },
      };

  const dotProps = animated
    ? {
        initial: { scale: 0, opacity: 0 },
        whileInView: { scale: 1, opacity: 1 },
        viewport: { once: true, amount: 0.4 },
        transition: { duration: 0.4, delay: 0.85, ease: DRAW_EASE },
      }
    : {};

  // 0: Two Humans in a Room — Two facing chairs with quiet space between
  if (chapterIndex === 0) {
    return (
      <svg
        viewBox="0 0 180 84"
        className="w-[144px] sm:w-[172px] h-auto overflow-visible shrink-0"
        aria-hidden="true"
      >
        {/* Floor line & left chair continuous path */}
        <motion.path
          d="M 18 68 L 162 68 M 32 68 L 32 24 L 36 24 L 36 48 L 62 48 L 62 68"
          fill="none"
          stroke="#18181B"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          {...drawProps}
          transition={strokeTransition}
        />
        {/* Right facing chair */}
        <motion.path
          d="M 148 68 L 148 24 L 144 24 L 144 48 L 118 48 L 118 68"
          fill="none"
          stroke="#52525B"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          {...drawProps}
          transition={secondaryTransition}
        />
        {/* Quiet presence line between the two chairs */}
        <motion.path
          d="M 74 44 Q 90 38 106 44"
          fill="none"
          stroke="#A1A1AA"
          strokeWidth="1.25"
          strokeDasharray="3 4"
          strokeLinecap="round"
          {...drawProps}
          transition={secondaryTransition}
        />
        <motion.circle cx="90" cy="41" r="3" fill="#18181B" {...dotProps} />
        <motion.circle cx="90" cy="41" r="7" fill="none" stroke="#A1A1AA" strokeWidth="1" {...dotProps} />
      </svg>
    );
  }

  // 1: How We Work Together — Stacked PAC circles linked by parallel Adult-to-Adult line
  if (chapterIndex === 1) {
    return (
      <svg
        viewBox="0 0 180 84"
        className="w-[144px] sm:w-[172px] h-auto overflow-visible shrink-0"
        aria-hidden="true"
      >
        {/* Left P-A-C stack */}
        <motion.path
          d="M 42 16 A 9 9 0 1 0 42.1 16 M 42 36 A 9 9 0 1 0 42.1 36 M 42 56 A 9 9 0 1 0 42.1 56"
          fill="none"
          stroke="#52525B"
          strokeWidth="1.4"
          strokeLinecap="round"
          {...drawProps}
          transition={strokeTransition}
        />
        {/* Right P-A-C stack */}
        <motion.path
          d="M 138 16 A 9 9 0 1 0 138.1 16 M 138 36 A 9 9 0 1 0 138.1 36 M 138 56 A 9 9 0 1 0 138.1 56"
          fill="none"
          stroke="#A1A1AA"
          strokeWidth="1.4"
          strokeLinecap="round"
          {...drawProps}
          transition={secondaryTransition}
        />
        {/* Calm parallel Adult-to-Adult bridge */}
        <motion.path
          d="M 55 41 L 125 41 M 125 48 L 55 48"
          fill="none"
          stroke="#18181B"
          strokeWidth="1.6"
          strokeLinecap="round"
          {...drawProps}
          transition={secondaryTransition}
        />
        <motion.circle cx="125" cy="41" r="2.8" fill="#18181B" {...dotProps} />
      </svg>
    );
  }

  // 2: Areas of Work — Tight tangled knot unwinding into a calm straight line
  if (chapterIndex === 2) {
    return (
      <svg
        viewBox="0 0 180 84"
        className="w-[144px] sm:w-[172px] h-auto overflow-visible shrink-0"
        aria-hidden="true"
      >
        <motion.path
          d="M 18 46 C 28 18, 52 18, 44 46 C 36 72, 64 72, 66 42 C 68 20, 88 26, 86 46 C 84 60, 102 52, 114 44 C 128 38, 142 44, 162 44"
          fill="none"
          stroke="#18181B"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          {...drawProps}
          transition={strokeTransition}
        />
        <motion.circle cx="162" cy="44" r="3" fill="#18181B" {...dotProps} />
        <motion.circle cx="162" cy="44" r="7" fill="none" stroke="#A1A1AA" strokeWidth="1" {...dotProps} />
      </svg>
    );
  }

  // 3: Fees & Practicalities — Minimalist 50-minute clock face
  if (chapterIndex === 3) {
    return (
      <svg
        viewBox="0 0 180 84"
        className="w-[144px] sm:w-[172px] h-auto overflow-visible shrink-0"
        aria-hidden="true"
      >
        {/* Outer subtle ring */}
        <motion.circle
          cx="90"
          cy="42"
          r="28"
          fill="none"
          stroke="#A1A1AA"
          strokeWidth="1.35"
          {...drawProps}
          transition={strokeTransition}
        />
        {/* 50-minute charcoal arc (12 o'clock round to 10 o'clock) */}
        <motion.path
          d="M 90 14 A 28 28 0 1 1 65.7 28"
          fill="none"
          stroke="#18181B"
          strokeWidth="1.9"
          strokeLinecap="round"
          {...drawProps}
          transition={secondaryTransition}
        />
        {/* Clock hands */}
        <motion.path
          d="M 90 24 L 90 42 L 76 34"
          fill="none"
          stroke="#18181B"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          {...drawProps}
          transition={secondaryTransition}
        />
        <motion.circle cx="65.7" cy="28" r="2.8" fill="#18181B" {...dotProps} />
      </svg>
    );
  }

  // 4: Get in Touch — Minimalist envelope opening into a quiet line
  if (chapterIndex === 4) {
    return (
      <svg
        viewBox="0 0 180 84"
        className="w-[144px] sm:w-[172px] h-auto overflow-visible shrink-0"
        aria-hidden="true"
      >
        {/* Envelope body & flap */}
        <motion.path
          d="M 46 26 L 134 26 L 134 64 L 46 64 Z M 46 26 L 90 49 L 134 26"
          fill="none"
          stroke="#18181B"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          {...drawProps}
          transition={strokeTransition}
        />
        {/* Subtle trailing line */}
        <motion.path
          d="M 134 46 Q 148 46 160 38"
          fill="none"
          stroke="#A1A1AA"
          strokeWidth="1.35"
          strokeLinecap="round"
          {...drawProps}
          transition={secondaryTransition}
        />
        <motion.circle cx="160" cy="38" r="2.8" fill="#18181B" {...dotProps} />
      </svg>
    );
  }

  // 5: Common Questions — Open minimalist notebook
  return (
    <svg
      viewBox="0 0 180 84"
      className="w-[144px] sm:w-[172px] h-auto overflow-visible shrink-0"
      aria-hidden="true"
    >
      {/* Open book spine and curved pages */}
      <motion.path
        d="M 90 24 C 76 19, 54 19, 36 24 L 36 62 C 54 57, 76 57, 90 62 C 104 57, 126 57, 144 62 L 144 24 C 126 19, 104 19, 90 24 L 90 62"
        fill="none"
        stroke="#18181B"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        {...drawProps}
        transition={strokeTransition}
      />
      {/* Quiet page lines */}
      <motion.path
        d="M 48 34 L 78 34 M 48 43 L 74 43 M 102 34 L 132 34 M 102 43 L 128 43"
        fill="none"
        stroke="#A1A1AA"
        strokeWidth="1.25"
        strokeLinecap="round"
        {...drawProps}
        transition={secondaryTransition}
      />
      <motion.circle cx="90" cy="24" r="2.6" fill="#18181B" {...dotProps} />
    </svg>
  );
};
