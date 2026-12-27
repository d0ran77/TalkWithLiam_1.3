import React, { useRef, useState, useEffect, useCallback } from 'react';
import {
  motion,
  useScroll,
  useSpring,
  useReducedMotion,
  useMotionValueEvent,
  AnimatePresence,
} from 'motion/react';
import {
  ArrowDown,
  ArrowUpRight,
  ChevronDown,
  MapPin,
  MessageCircle,
  Mail,
  MessageSquare,
} from 'lucide-react';
import { playSoftThump } from '../utils/sound.ts';
import { SlideContact } from './slides/SlideContact.tsx';
import { FAQS, SPECIALISMS, PRACTICAL_DETAILS } from '../data/content.ts';
import { PracticeGuideSectionJump } from './PracticeGuideView.tsx';

interface PracticeStoryViewProps {
  activeSectionIndex: number;
  sectionJumpRequest?: PracticeGuideSectionJump | null;
  onSectionChange: (index: number, source: 'scroll' | 'nav') => void;
  onBackToLanding: () => void;
  onGoToAbout: () => void;
  onGoToTaTheory: () => void;
  onCopyEmail: () => void;
  copiedEmail: boolean;
  onOpenPrivacy: () => void;
  onOpenHelpline: () => void;
  onOpenLocation: () => void;
}

const BREATH_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const BEATS = [
  { id: 'story-beat-0', num: '01', label: 'How We Work' },
  { id: 'story-beat-1', num: '02', label: 'Approach' },
  { id: 'story-beat-2', num: '03', label: 'Areas of Work' },
  { id: 'story-beat-3', num: '04', label: 'Fees (£30)' },
  { id: 'story-beat-4', num: '05', label: 'FAQs' },
  { id: 'story-beat-5', num: '06', label: 'Get in Touch' },
] as const;

// Desktop unbroken continuous charcoal line (viewBox 0 0 1000 3200, uniform 1:1 geometry)
const CONTINUOUS_STORY_PATH = [
  'M 500 0',
  'C 500 130, 560 190, 625 255',
  // 1. TWO FACING CHAIRS (Right side)
  'L 625 385',
  'L 625 330',
  'L 685 330',
  'L 685 385',
  'L 795 385',
  'L 795 330',
  'L 855 330',
  'L 855 255',
  'L 855 385',
  'C 855 470, 560 540, 390 650',
  'C 290 715, 190 760, 185 835',
  // 2. TWO SPEECH BUBBLES (Left side)
  'L 315 835',
  'Q 335 835 335 855',
  'L 335 905',
  'Q 335 925 315 925',
  'L 230 925',
  'L 195 950',
  'L 205 925',
  'L 185 925',
  'Q 165 925 165 905',
  'L 165 855',
  'Q 165 835 185 835',
  'L 245 835',
  'C 245 885, 255 895, 270 895',
  'L 365 895',
  'Q 385 895 385 915',
  'L 385 965',
  'Q 385 985 365 985',
  'L 345 985',
  'L 360 1012',
  'L 318 985',
  'L 265 985',
  'Q 245 985 245 965',
  'L 245 935',
  'C 245 1090, 520 1180, 625 1355',
  // 3. MOUNTAIN PEAKS & CALM HORIZON (Right side)
  'L 605 1525',
  'L 685 1405',
  'L 730 1475',
  'L 785 1375',
  'L 875 1525',
  'L 605 1525',
  'C 695 1525, 735 1495, 765 1545',
  'C 800 1605, 510 1730, 320 1860',
  'C 245 1910, 195 1940, 180 1985',
  // 4. HOUSE / CONSULTING ROOM (Left side)
  'L 270 1905',
  'L 315 1945',
  'L 315 1915',
  'L 335 1915',
  'L 335 1962',
  'L 360 1985',
  'L 342 1985',
  'L 342 2095',
  'L 290 2095',
  'L 290 2032',
  'L 250 2032',
  'L 250 2095',
  'L 198 2095',
  'L 198 1985',
  'L 180 1985',
  'C 180 2195, 480 2310, 635 2475',
  // 5. OPEN BOOK (Right side)
  'L 625 2595',
  'Q 685 2575 745 2605',
  'L 745 2490',
  'Q 685 2465 625 2485',
  'L 625 2595',
  'Q 685 2575 745 2605',
  'Q 805 2575 865 2595',
  'L 865 2485',
  'Q 805 2465 745 2490',
  'L 745 2605',
  'C 745 2760, 520 2860, 500 3020',
  'L 500 3150',
].join(' ');

// Mobile continuous one-line drawings (each flows cleanly from top-centre stem -> picture -> bottom-centre stem)
const MOBILE_MOTIF_PATHS: { d: string; endX: number; endY: number }[] = [
  // 0: Two facing chairs
  {
    d: 'M 140 0 L 140 24 C 140 40, 54 32, 54 50 L 54 126 L 54 90 L 96 90 L 96 126 L 184 126 L 184 90 L 226 90 L 226 50 L 226 126 C 226 146, 140 142, 140 168',
    endX: 140,
    endY: 168,
  },
  // 1: Two speech bubbles
  {
    d: 'M 140 0 L 140 24 C 140 36, 72 32, 68 44 L 160 44 Q 174 44 174 58 L 174 90 Q 174 104 160 104 L 100 104 L 78 120 L 84 104 L 68 104 Q 54 104 54 90 L 54 58 Q 54 44 68 44 L 116 44 C 116 74, 122 80, 134 80 L 208 80 Q 222 80 222 94 L 222 124 Q 222 138 208 138 L 194 138 L 204 154 L 176 138 L 140 138 L 140 168',
    endX: 140,
    endY: 168,
  },
  // 2: Mountain peaks
  {
    d: 'M 140 0 L 140 24 C 140 40, 56 44, 48 128 L 106 54 L 136 98 L 176 38 L 232 128 L 48 128 C 104 128, 140 132, 140 168',
    endX: 140,
    endY: 168,
  },
  // 3: House / Willerby room
  {
    d: 'M 140 0 L 140 22 L 76 74 L 90 74 L 90 144 L 126 144 L 126 102 L 154 102 L 154 144 L 190 144 L 190 74 L 204 74 L 182 56 L 182 36 L 168 36 L 168 44 L 140 22 M 140 144 L 140 168',
    endX: 140,
    endY: 168,
  },
  // 4: Open book
  {
    d: 'M 140 0 L 140 42 Q 100 28 58 42 L 58 122 Q 100 108 140 126 L 140 42 Q 180 28 222 42 L 222 122 Q 180 108 140 126 L 140 168',
    endX: 140,
    endY: 168,
  },
];

const MobileScrollDrawing: React.FC<{ index: number; animated: boolean }> = ({
  index,
  animated,
}) => {
  const motif = MOBILE_MOTIF_PATHS[index];
  if (!motif) return null;

  return (
    <div className="lg:hidden flex justify-center py-4" aria-hidden="true">
      <svg viewBox="0 0 280 176" className="w-[240px] sm:w-[268px] h-auto overflow-visible">
        <path
          d={motif.d}
          fill="none"
          stroke="#E7E5E4"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <motion.path
          d={motif.d}
          fill="none"
          stroke="#18181B"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={animated ? { pathLength: 0, opacity: 0.4 } : { pathLength: 1, opacity: 1 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 1.35, ease: BREATH_EASE }}
        />
        <motion.g
          initial={animated ? { scale: 0, opacity: 0 } : { scale: 1, opacity: 1 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ delay: 1.0, duration: 0.35, ease: BREATH_EASE }}
          style={{ originX: `${motif.endX}px`, originY: `${motif.endY}px` }}
        >
          <circle cx={motif.endX} cy={motif.endY} r="9" fill="#18181B" fillOpacity="0.12" />
          <circle cx={motif.endX} cy={motif.endY} r="3.8" fill="#18181B" />
        </motion.g>
      </svg>
    </div>
  );
};

export const PracticeStoryView: React.FC<PracticeStoryViewProps> = ({
  activeSectionIndex,
  sectionJumpRequest,
  onSectionChange,
  onBackToLanding,
  onGoToTaTheory,
  onCopyEmail,
  copiedEmail,
  onOpenPrivacy,
  onOpenHelpline,
  onOpenLocation,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const isAnimated = !prefersReducedMotion;

  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const storyBodyRef = useRef<HTMLDivElement | null>(null);
  const pathRef = useRef<SVGPathElement | null>(null);

  const [activeBeat, setActiveBeat] = useState<number>(activeSectionIndex);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [showRail, setShowRail] = useState<boolean>(false);

  const [pathLength, setPathLength] = useState<number>(6200);
  const [dashOffset, setDashOffset] = useState<number>(isAnimated ? 6200 : 0);
  const [tipPoint, setTipPoint] = useState<{ x: number; y: number }>({ x: 500, y: 0 });

  const { scrollYProgress } = useScroll({
    container: scrollContainerRef,
    target: storyBodyRef,
    offset: ['start 72%', 'end 82%'],
  });

  const smoothThread = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 24,
    restDelta: 0.0005,
  });

  useEffect(() => {
    const el = pathRef.current;
    if (!el) return;
    try {
      const total = el.getTotalLength();
      setPathLength(total);
      if (!isAnimated) {
        setDashOffset(0);
        const endPt = el.getPointAtLength(total);
        setTipPoint({ x: endPt.x, y: endPt.y });
      } else {
        const current = smoothThread.get();
        const len = Math.max(0, Math.min(total, current * total));
        setDashOffset(total - len);
        const pt = el.getPointAtLength(len);
        setTipPoint({ x: pt.x, y: pt.y });
      }
    } catch {
      // ignore SVG measurement fallback
    }
  }, [isAnimated, smoothThread]);

  useMotionValueEvent(smoothThread, 'change', (latest) => {
    const el = pathRef.current;
    if (!el || !isAnimated) return;
    try {
      const total = pathLength || el.getTotalLength();
      const clamped = Math.max(0, Math.min(1, latest));
      const drawnLen = clamped * total;
      setDashOffset(total - drawnLen);
      const pt = el.getPointAtLength(drawnLen);
      setTipPoint({ x: pt.x, y: pt.y });
    } catch {
      // ignore
    }
  });

  const jumpToBeat = useCallback(
    (idx: number) => {
      const beat = BEATS[idx];
      const container = scrollContainerRef.current;
      if (!beat || !container) return;
      const el = document.getElementById(beat.id);
      if (!el) return;
      playSoftThump('default');
      setActiveBeat(idx);
      onSectionChange(idx, 'nav');
      const top =
        container.scrollTop + (el.getBoundingClientRect().top - container.getBoundingClientRect().top) - 64;
      container.scrollTo({
        top: Math.max(0, top),
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
    },
    [onSectionChange, prefersReducedMotion]
  );

  useEffect(() => {
    if (!sectionJumpRequest) return;
    const mapped =
      sectionJumpRequest.index === 4 ? 5 : sectionJumpRequest.index === 5 ? 4 : sectionJumpRequest.index;
    const timer = window.setTimeout(() => jumpToBeat(mapped), 60);
    return () => window.clearTimeout(timer);
  }, [sectionJumpRequest, jumpToBeat]);

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;
    const onScroll = () => {
      setShowRail(container.scrollTop > 220);
      const containerRect = container.getBoundingClientRect();
      const focusY = containerRect.top + containerRect.height * 0.42;
      let closest = 0;
      let minDist = Infinity;
      BEATS.forEach((b, idx) => {
        const el = document.getElementById(b.id);
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const dist = Math.abs(rect.top + rect.height * 0.25 - focusY);
        if (dist < minDist) {
          minDist = dist;
          closest = idx;
        }
      });
      setActiveBeat(closest);
    };
    container.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => container.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div
      id="practice-story-fullbleed"
      className="fixed inset-0 z-30 bg-[#FAF9F5] text-[#18181B] font-sans select-text flex flex-col overflow-hidden"
    >
      {/* Subtle Paper Grain Overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 opacity-[0.035] mix-blend-multiply z-0"
        style={{
          backgroundImage:
            'radial-gradient(#18181B 0.6px, transparent 0.6px), radial-gradient(#71717A 0.6px, transparent 0.6px)',
          backgroundSize: '26px 26px',
          backgroundPosition: '0 0, 13px 13px',
        }}
      />

      {/* Animated Home Icon: Centred on Mobile, Top-Left on Desktop */}
      <div className="fixed top-4 left-1/2 -translate-x-1/2 lg:left-6 lg:translate-x-0 lg:top-6 z-40">
        <motion.button
          type="button"
          id="practice-story-home-btn"
          initial={isAnimated ? { opacity: 0, y: -10, scale: 0.9 } : false}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.55, ease: BREATH_EASE }}
          whileHover={isAnimated ? { scale: 1.08, y: -1 } : undefined}
          whileTap={isAnimated ? { scale: 0.94 } : undefined}
          onClick={() => {
            playSoftThump('default');
            onBackToLanding();
          }}
          aria-label="Return to homepage"
          title="Return to homepage"
          className="group relative w-11 h-11 rounded-full bg-white/85 backdrop-blur-xl border border-stone-200/90 shadow-[0_8px_22px_-8px_rgba(24,24,27,0.16)] flex items-center justify-center text-[#18181B] hover:bg-white transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-stone-400"
        >
          {/* Subtle animated breathing ring */}
          {isAnimated && (
            <motion.span
              aria-hidden="true"
              animate={{ scale: [1, 1.22, 1], opacity: [0.3, 0, 0.3] }}
              transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
              className="pointer-events-none absolute inset-0 rounded-full border border-[#18181B]/25"
            />
          )}
          {/* Self-drawing minimalist charcoal Home SVG */}
          <svg
            viewBox="0 0 24 24"
            className="w-[18px] h-[18px] text-[#18181B]"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <motion.path
              d="M3 10.5 L12 3 L21 10.5"
              initial={isAnimated ? { pathLength: 0 } : { pathLength: 1 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.7, delay: 0.15, ease: BREATH_EASE }}
            />
            <motion.path
              d="M5 9.5 V20 H19 V9.5 M9.5 20 V14.5 H14.5 V20"
              initial={isAnimated ? { pathLength: 0 } : { pathLength: 1 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.85, delay: 0.35, ease: BREATH_EASE }}
            />
          </svg>
        </motion.button>
      </div>

      {/* Right-Edge Minimal Vertical Progress & Jump Rail (Desktop only) */}
      <AnimatePresence>
        {showRail && (
          <motion.nav
            aria-label="Jump to a moment"
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 12 }}
            transition={{ duration: 0.28, ease: BREATH_EASE }}
            className="hidden lg:flex fixed right-6 top-1/2 -translate-y-1/2 z-40 flex-col items-center gap-3 py-2.5 px-1.5"
          >
            {BEATS.map((beat, idx) => {
              const isActive = activeBeat === idx;
              return (
                <button
                  key={beat.id}
                  type="button"
                  onClick={() => jumpToBeat(idx)}
                  aria-label={`Jump to ${beat.num} ${beat.label}`}
                  aria-current={isActive ? 'true' : undefined}
                  className="group relative flex items-center justify-center w-6 h-5 cursor-pointer focus:outline-none"
                >
                  <span
                    className={`block rounded-full transition-all duration-300 ${
                      isActive
                        ? 'w-3 h-6 bg-[#18181B] ring-2 ring-[#18181B]/15'
                        : 'w-1.5 h-1.5 bg-stone-400 group-hover:bg-[#18181B] group-hover:scale-125'
                    }`}
                  />
                  <span className="pointer-events-none absolute right-8 opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap text-[10.5px] font-mono uppercase tracking-[0.14em] text-[#18181B] bg-white/95 border border-stone-200 px-2.5 py-1 rounded-full shadow-xs">
                    {beat.num} · {beat.label}
                  </span>
                </button>
              );
            })}
          </motion.nav>
        )}
      </AnimatePresence>

      {/* Main Full-Bleed Scrollable Canvas */}
      <div
        ref={scrollContainerRef}
        id="practice-story-scroll-container"
        className="flex-1 w-full overflow-y-auto relative z-10 scroll-smooth"
      >
        {/* HERO INTRO BEAT */}
        <section className="min-h-[86vh] w-full flex flex-col items-center justify-center text-center px-6 pt-24 pb-10 relative">
          <motion.div
            initial={isAnimated ? { opacity: 0, y: 18 } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: BREATH_EASE }}
            className="max-w-3xl space-y-5"
          >
            <p className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.24em] text-stone-500">
              PSYCHOTHERAPEUTIC COUNSELLING · WILLERBY &amp; ONLINE UK
            </p>
            <h1 className="text-[40px] sm:text-[60px] lg:text-[72px] font-medium tracking-[-0.03em] leading-[1.04] text-[#18181B] text-balance">
              Behind every human story is{' '}
              <span className="text-stone-500 font-serif italic font-normal">a pattern.</span>
            </h1>
            <p className="text-[16px] sm:text-[19px] leading-[1.65] text-stone-600 max-w-xl mx-auto">
              I sit down with you as another human being and help unpick what keeps pulling you back into the same loops.
            </p>
          </motion.div>

          {/* Scroll cue connecting seamlessly into the continuous thread */}
          <motion.button
            type="button"
            onClick={() => jumpToBeat(0)}
            initial={isAnimated ? { opacity: 0 } : false}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.45, duration: 0.6 }}
            className="mt-14 flex flex-col items-center gap-3 text-stone-500 hover:text-[#18181B] transition-colors cursor-pointer group"
          >
            <span className="font-mono text-[10.5px] uppercase tracking-[0.22em]">Scroll</span>
            <ArrowDown className="w-3.5 h-3.5 text-stone-400 group-hover:translate-y-0.5 transition-transform" />
            <span className="w-px h-14 bg-gradient-to-b from-stone-300 to-[#18181B]" />
          </motion.button>
        </section>

        {/* CONTINUOUS SINGLE-LINE STORY BODY */}
        <div className="relative w-full max-w-6xl mx-auto px-6 sm:px-10 lg:px-14 pb-24">
          <div ref={storyBodyRef} className="relative w-full lg:min-h-[3200px]">
            {/* Desktop Continuous Unbroken Path + Live Ringed Tip Dot */}
            <div
              aria-hidden="true"
              className="hidden lg:block pointer-events-none absolute inset-x-0 top-0 h-[3200px] z-0"
            >
              <svg
                viewBox="0 0 1000 3200"
                preserveAspectRatio="xMidYMin meet"
                className="w-full h-full overflow-visible"
              >
                <path
                  d={CONTINUOUS_STORY_PATH}
                  fill="none"
                  stroke="#E7E5E4"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  ref={pathRef}
                  d={CONTINUOUS_STORY_PATH}
                  fill="none"
                  stroke="#18181B"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{
                    strokeDasharray: pathLength,
                    strokeDashoffset: dashOffset,
                  }}
                />
                <g transform={`translate(${tipPoint.x}, ${tipPoint.y})`}>
                  <circle r="13" fill="#18181B" fillOpacity="0.12" />
                  <circle r="4.8" fill="#18181B" />
                </g>
              </svg>
            </div>

            {/* BEAT 01 — LEFT TEXT, TWO FACING CHAIRS */}
            <section
              id="story-beat-0"
              className="lg:h-[620px] py-10 lg:py-0 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center relative z-10"
            >
              <motion.div
                initial={isAnimated ? { opacity: 0, y: 20 } : false}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.7, ease: BREATH_EASE }}
                className="lg:col-span-5 space-y-5"
              >
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-stone-500">
                  01 / 06 · HOW WE WORK
                </p>
                <h2 className="text-[32px] sm:text-[42px] font-medium tracking-[-0.02em] leading-[1.1] text-[#18181B]">
                  Two humans in a room.
                </h2>
                <p className="text-[15.5px] sm:text-[17px] leading-[1.75] text-stone-600">
                  No clipboards, no clinical pedestals and no rushing to stick a label on you. We sit down as equals and look honestly at what has been weighing on you.
                </p>
                <p className="text-[15px] sm:text-[16px] leading-[1.75] text-stone-500">
                  You don&apos;t need to arrive with a tidy summary of your symptoms. If all you can say is &ldquo;I just feel worn out and stuck,&rdquo; that is a completely fair place to start.
                </p>
              </motion.div>
              <div className="hidden lg:block lg:col-span-7" />
              <MobileScrollDrawing index={0} animated={isAnimated} />
            </section>

            {/* BEAT 02 — TWO SPEECH BUBBLES, RIGHT TEXT */}
            <section
              id="story-beat-1"
              className="lg:h-[620px] py-10 lg:py-0 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center relative z-10"
            >
              <div className="hidden lg:block lg:col-span-7" />
              <motion.div
                initial={isAnimated ? { opacity: 0, y: 20 } : false}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.7, ease: BREATH_EASE }}
                className="lg:col-span-5 space-y-5"
              >
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-stone-500">
                  02 / 06 · HOW WE WORK TOGETHER
                </p>
                <h2 className="text-[32px] sm:text-[42px] font-medium tracking-[-0.02em] leading-[1.1] text-[#18181B]">
                  Making sense of old survival habits.
                </h2>
                <p className="text-[15.5px] sm:text-[17px] leading-[1.75] text-stone-600">
                  Most of the patterns that exhaust us as adults made complete sense once. Using relational Transactional Analysis, we notice how early scripts and body reactions still pull the strings today.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    playSoftThump('default');
                    onGoToTaTheory();
                  }}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#18181B] border-b border-[#18181B] pb-0.5 hover:text-stone-600 hover:border-stone-500 transition-colors cursor-pointer"
                >
                  <span>Explore the interactive TA guides</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </motion.div>
              <MobileScrollDrawing index={1} animated={isAnimated} />
            </section>

            {/* BEAT 03 — LEFT TEXT, MOUNTAIN PEAKS */}
            <section
              id="story-beat-2"
              className="lg:h-[620px] py-10 lg:py-0 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center relative z-10"
            >
              <motion.div
                initial={isAnimated ? { opacity: 0, y: 20 } : false}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.7, ease: BREATH_EASE }}
                className="lg:col-span-5 space-y-5"
              >
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-stone-500">
                  03 / 06 · AREAS OF WORK
                </p>
                <h2 className="text-[32px] sm:text-[42px] font-medium tracking-[-0.02em] leading-[1.1] text-[#18181B]">
                  What people usually bring.
                </h2>
                <div className="space-y-3 pt-1">
                  {SPECIALISMS.slice(0, 5).map((item) => (
                    <div key={item.id} className="pb-3 border-b border-stone-200/80 last:border-b-0">
                      <p className="text-[15.5px] font-medium text-[#18181B]">{item.title}</p>
                      <p className="text-[13.5px] leading-relaxed text-stone-500 mt-0.5">
                        {item.subtitle}
                      </p>
                    </div>
                  ))}
                </div>
              </motion.div>
              <div className="hidden lg:block lg:col-span-7" />
              <MobileScrollDrawing index={2} animated={isAnimated} />
            </section>

            {/* BEAT 04 — HOUSE, RIGHT £30 STAT */}
            <section
              id="story-beat-3"
              className="lg:h-[620px] py-10 lg:py-0 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center relative z-10"
            >
              <div className="hidden lg:block lg:col-span-7" />
              <motion.div
                initial={isAnimated ? { opacity: 0, y: 20 } : false}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.7, ease: BREATH_EASE }}
                className="lg:col-span-5 space-y-5"
              >
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-stone-500">
                  04 / 06 · FEES &amp; PRACTICALITIES
                </p>
                <div className="space-y-1">
                  <p className="text-[54px] sm:text-[68px] font-medium tracking-[-0.04em] leading-none text-[#18181B]">
                    £30
                  </p>
                  <p className="text-[18px] sm:text-[21px] font-normal text-stone-600">
                    per 50-minute session. Free initial chat.
                  </p>
                </div>
                <p className="text-[15px] sm:text-[16px] leading-[1.75] text-stone-600">
                  Because I am completing my UKCP clinical training under regular supervision, sessions stay accessible at £30 (with concession slots for students and low incomes). No GP referral and no waiting list.
                </p>
                <div className="pt-1 space-y-1.5 font-mono text-[11.5px] text-stone-500">
                  <p>In person: 1b The Square, Willerby, Hull (HU10 7UA)</p>
                  <p>Online: Google Meet UK-wide · Mon to Thu, 8am to 8pm</p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    playSoftThump('default');
                    onOpenLocation();
                  }}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#18181B] border-b border-[#18181B] pb-0.5 hover:text-stone-600 transition-colors cursor-pointer"
                >
                  <MapPin className="w-3.5 h-3.5" />
                  <span>Parking &amp; Willerby room guide</span>
                </button>
              </motion.div>
              <MobileScrollDrawing index={3} animated={isAnimated} />
            </section>

            {/* BEAT 05 — LEFT FAQS, OPEN BOOK */}
            <section
              id="story-beat-4"
              className="lg:h-[620px] py-10 lg:py-0 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center relative z-10"
            >
              <motion.div
                initial={isAnimated ? { opacity: 0, y: 20 } : false}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.7, ease: BREATH_EASE }}
                className="lg:col-span-6 space-y-5"
              >
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-stone-500">
                  05 / 06 · COMMON QUESTIONS
                </p>
                <h2 className="text-[32px] sm:text-[42px] font-medium tracking-[-0.02em] leading-[1.1] text-[#18181B]">
                  Straight answers before you begin.
                </h2>

                <div className="divide-y divide-stone-200/90 border-t border-b border-stone-200/90">
                  {FAQS.slice(0, 6).map((faq, idx) => {
                    const isOpen = openFaqIdx === idx;
                    return (
                      <div key={faq.question} className="py-3.5">
                        <button
                          type="button"
                          onClick={() => {
                            playSoftThump('default');
                            setOpenFaqIdx(isOpen ? null : idx);
                          }}
                          className="w-full flex items-center justify-between gap-4 text-left cursor-pointer"
                        >
                          <span className="text-[14.5px] sm:text-[15.5px] font-medium text-[#18181B]">
                            {faq.question}
                          </span>
                          <ChevronDown
                            className={`w-4 h-4 text-stone-400 shrink-0 transition-transform duration-200 ${
                              isOpen ? 'rotate-180 text-[#18181B]' : ''
                            }`}
                          />
                        </button>
                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.p
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.24, ease: BREATH_EASE }}
                              className="overflow-hidden text-[14px] leading-[1.7] text-stone-600 pt-2.5 pr-4"
                            >
                              {faq.answer}
                            </motion.p>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
              <div className="hidden lg:block lg:col-span-6" />
              <MobileScrollDrawing index={4} animated={isAnimated} />
            </section>
          </div>

          {/* BEAT 06 — FINALE: Thread Terminates into Contact & Free Intro Chat */}
          <section id="story-beat-5" className="pt-10 sm:pt-16 pb-10 relative z-10">
            <div className="max-w-3xl mx-auto text-center space-y-5 mb-12">
              <div className="flex justify-center">
                <svg viewBox="0 0 64 64" className="w-12 h-12 text-[#18181B]" aria-hidden="true">
                  <circle cx="32" cy="32" r="24" fill="none" stroke="currentColor" strokeWidth="1.2" opacity="0.25" />
                  <circle cx="32" cy="32" r="12" fill="none" stroke="currentColor" strokeWidth="1.4" opacity="0.6" />
                  <circle cx="32" cy="32" r="4" fill="currentColor" />
                </svg>
              </div>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-stone-500">
                06 / 06 · GET IN TOUCH
              </p>
              <h2 className="text-[34px] sm:text-[48px] font-medium tracking-[-0.025em] leading-[1.08] text-[#18181B]">
                Start with a free intro chat.
              </h2>
              <p className="text-[15.5px] sm:text-[17px] leading-[1.7] text-stone-600 max-w-xl mx-auto">
                No obligation and no sales pitch. Reach out whichever way feels easiest to you.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
                <a
                  href={PRACTICAL_DETAILS.social.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#18181B] text-[#FAF9F5] text-xs sm:text-[13px] font-medium hover:bg-stone-800 transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>WhatsApp</span>
                </a>
                <a
                  href={`sms:${PRACTICAL_DETAILS.phoneRaw}?body=Hi%20Liam%2C%20I%27d%20like%20to%20enquire%20about%20a%20free%20initial%20chat.`}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white border border-stone-300 text-[#18181B] text-xs sm:text-[13px] font-medium hover:bg-stone-100 transition-colors"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>Text / SMS</span>
                </a>
                <a
                  href={`mailto:${PRACTICAL_DETAILS.email}?subject=${encodeURIComponent('Therapy Enquiry - Talk With Liam')}`}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white border border-stone-300 text-[#18181B] text-xs sm:text-[13px] font-medium hover:bg-stone-100 transition-colors"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Direct Email</span>
                </a>
              </div>
            </div>

            <div className="max-w-3xl mx-auto rounded-3xl bg-white/85 border border-stone-200/90 p-5 sm:p-8 shadow-[0_14px_40px_-14px_rgba(24,24,27,0.08)]">
              <SlideContact
                flowMode
                animateFlow={false}
                onCopyEmail={onCopyEmail}
                copied={copiedEmail}
                onNavigate={jumpToBeat}
                onOpenPrivacy={onOpenPrivacy}
                onOpenLocation={onOpenLocation}
              />
            </div>

            <footer className="max-w-3xl mx-auto mt-14 pt-6 border-t border-stone-200/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11.5px] font-mono text-stone-500">
              <span>Talk With Liam · Willerby &amp; Online UK</span>
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={onOpenPrivacy}
                  className="hover:text-[#18181B] transition-colors cursor-pointer"
                >
                  Privacy Policy
                </button>
                <button
                  type="button"
                  onClick={onOpenHelpline}
                  className="hover:text-[#18181B] transition-colors cursor-pointer"
                >
                  Confidential Support
                </button>
              </div>
            </footer>
          </section>
        </div>
      </div>
    </div>
  );
};
