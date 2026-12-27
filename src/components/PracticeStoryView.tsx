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

// Desktop unbroken continuous charcoal line (viewBox 0 0 1000 3200)
const DESKTOP_CONTINUOUS_PATH = [
  'M 500 0',
  'C 500 130, 560 190, 625 255',
  // 1. TWO FACING CHAIRS (Right side)
  'L 625 385 L 625 330 L 685 330 L 685 385 L 795 385 L 795 330 L 855 330 L 855 255 L 855 385',
  'C 855 470, 560 540, 390 650',
  'C 290 715, 190 760, 185 835',
  // 2. TWO SPEECH BUBBLES (Left side)
  'L 315 835 Q 335 835 335 855 L 335 905 Q 335 925 315 925 L 230 925 L 195 950 L 205 925 L 185 925 Q 165 925 165 905 L 165 855 Q 165 835 185 835',
  'L 245 835 C 245 885, 255 895, 270 895 L 365 895 Q 385 895 385 915 L 385 965 Q 385 985 365 985 L 345 985 L 360 1012 L 318 985 L 265 985 Q 245 985 245 965 L 245 935',
  'C 245 1090, 520 1180, 625 1355',
  // 3. MOUNTAIN PEAKS (Right side)
  'L 605 1525 L 685 1405 L 730 1475 L 785 1375 L 875 1525 L 605 1525',
  'C 695 1525, 735 1495, 765 1545',
  'C 800 1605, 510 1730, 320 1860',
  'C 245 1910, 195 1940, 180 1985',
  // 4. HOUSE / CONSULTING ROOM (Left side)
  'L 270 1905 L 315 1945 L 315 1915 L 335 1915 L 335 1962 L 360 1985 L 342 1985 L 342 2095 L 290 2095 L 290 2032 L 250 2032 L 250 2095 L 198 2095 L 198 1985 L 180 1985',
  'C 180 2195, 480 2310, 635 2475',
  // 5. OPEN BOOK (Right side)
  'L 625 2595 Q 685 2575 745 2605 L 745 2490 Q 685 2465 625 2485 L 625 2595 Q 685 2575 745 2605 Q 805 2575 865 2595 L 865 2485 Q 805 2465 745 2490 L 745 2605',
  'C 745 2760, 520 2860, 500 3020',
  'L 500 3150',
].join(' ');

// Mobile/tablet in-flow continuous one-line sketches (viewBox 0 0 360 180)
// Rendered directly in normal flow between beats on < lg so drawings NEVER clash with text or FAQs at any screen width,
// while each drawing is live scroll-scrubbed with its own moving ringed charcoal tip dot.
const MOBILE_BEAT_PATHS: Record<'chairs' | 'bubbles' | 'mountains' | 'house' | 'book', string> = {
  chairs:
    'M 180 4 C 180 28, 92 24, 92 48 L 92 136 L 92 96 L 138 96 L 138 136 L 222 136 L 222 96 L 268 96 L 268 48 L 268 136 C 268 158, 180 154, 180 176',
  bubbles:
    'M 180 4 C 180 24, 232 22, 232 36 L 116 36 Q 100 36 100 52 L 100 84 Q 100 100 116 100 L 134 100 L 122 118 L 154 100 L 216 100 Q 232 100 232 84 L 232 52 Q 232 36 216 36 L 168 36 C 168 68, 175 74, 188 74 L 254 74 Q 270 74 270 90 L 270 122 Q 270 138 254 138 L 238 138 L 250 156 L 218 138 L 180 138 L 180 176',
  mountains:
    'M 180 4 C 180 28, 86 38, 86 138 L 146 62 L 178 108 L 216 48 L 276 138 L 86 138 C 145 138, 180 150, 180 176',
  house:
    'M 180 4 C 180 26, 114 54, 114 80 L 180 26 L 208 49 L 208 40 L 222 40 L 222 60 L 246 80 L 232 80 L 232 150 L 196 150 L 196 108 L 164 108 L 164 150 L 128 150 L 128 80 L 128 150 L 180 150 L 180 176',
  book:
    'M 180 4 C 180 26, 96 24, 96 50 L 96 128 Q 138 115 180 133 L 180 55 Q 138 41 96 53 L 96 128 Q 138 115 180 133 Q 222 115 264 128 L 264 53 Q 222 41 180 55 L 180 133 L 180 176',
};

const MobileBeatSketch: React.FC<{
  kind: 'chairs' | 'bubbles' | 'mountains' | 'house' | 'book';
  scrollContainerRef: React.RefObject<HTMLDivElement | null>;
  isAnimated: boolean;
}> = ({ kind, scrollContainerRef, isAnimated }) => {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const pathRef = useRef<SVGPathElement | null>(null);
  const [totalLen, setTotalLen] = useState(900);
  const [offset, setOffset] = useState(isAnimated ? 900 : 0);
  const [tip, setTip] = useState<{ x: number; y: number }>({ x: 180, y: 4 });

  const { scrollYProgress } = useScroll({
    container: scrollContainerRef,
    target: wrapRef,
    offset: ['start 90%', 'end 38%'],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 135,
    damping: 24,
    restDelta: 0.0005,
  });

  const syncSketch = useCallback(
    (progress: number) => {
      const el = pathRef.current;
      if (!el) return;
      try {
        const len = el.getTotalLength();
        setTotalLen(len);
        const clamped = isAnimated ? Math.max(0, Math.min(1, progress)) : 1;
        const drawn = clamped * len;
        setOffset(len - drawn);
        const pt = el.getPointAtLength(drawn);
        setTip({ x: pt.x, y: pt.y });
      } catch {
        // ignore SVG measurement fallback
      }
    },
    [isAnimated]
  );

  useEffect(() => {
    syncSketch(smooth.get());
  }, [syncSketch, smooth]);

  useMotionValueEvent(smooth, 'change', (latest) => {
    if (!isAnimated) return;
    syncSketch(latest);
  });

  const d = MOBILE_BEAT_PATHS[kind];
  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      className="lg:hidden w-full max-w-[360px] mx-auto my-6 h-[180px] flex items-center justify-center pointer-events-none"
    >
      <svg viewBox="0 0 360 180" className="w-full h-full overflow-visible">
        <path
          d={d}
          fill="none"
          stroke="#E7E5E4"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          ref={pathRef}
          d={d}
          fill="none"
          stroke="#18181B"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ strokeDasharray: totalLen, strokeDashoffset: offset }}
        />
        <g transform={`translate(${tip.x}, ${tip.y})`}>
          <circle r="10.5" fill="#18181B" fillOpacity="0.14" />
          <circle r="4.2" fill="#18181B" />
        </g>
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
  const desktopPathRef = useRef<SVGPathElement | null>(null);
  const desktopSamplesRef = useRef<Array<{ len: number; maxY: number }>>([]);

  const [isDesktop, setIsDesktop] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true
  );
  const [activeBeat, setActiveBeat] = useState<number>(activeSectionIndex);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [showRail, setShowRail] = useState<boolean>(false);

  const [pathLength, setPathLength] = useState<number>(6200);
  const [dashOffset, setDashOffset] = useState<number>(isAnimated ? 6200 : 0);
  const [tipPoint, setTipPoint] = useState<{ x: number; y: number }>({
    x: 500,
    y: 0,
  });

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const { scrollYProgress } = useScroll({
    container: scrollContainerRef,
    target: storyBodyRef,
    offset: ['start 72%', 'end 84%'],
  });

  const smoothThread = useSpring(scrollYProgress, {
    stiffness: 115,
    damping: 24,
    restDelta: 0.0005,
  });

  // Pre-sample desktop SVG path so vertical scroll maps directly to SVG Y-position (pen never lags behind viewport!)
  useEffect(() => {
    if (!isDesktop) return;
    const el = desktopPathRef.current;
    if (!el) return;
    try {
      const total = el.getTotalLength();
      setPathLength(total);
      const steps = 400;
      const samples: Array<{ len: number; maxY: number }> = [];
      let runningMaxY = 0;
      for (let i = 0; i <= steps; i++) {
        const len = (i / steps) * total;
        const pt = el.getPointAtLength(len);
        if (pt.y > runningMaxY) runningMaxY = pt.y;
        samples.push({ len, maxY: runningMaxY });
      }
      desktopSamplesRef.current = samples;
    } catch {
      // ignore SVG measurement fallback
    }
  }, [isDesktop]);

  // Sync desktop dash + ringed tip dot by vertical Y so mountains, house & book always draw right in view
  const syncPathProgress = useCallback(
    (progress: number) => {
      if (!isDesktop) return;
      const el = desktopPathRef.current;
      if (!el) return;
      try {
        const total = el.getTotalLength();
        setPathLength(total);
        const clamped = isAnimated ? Math.max(0, Math.min(1, progress)) : 1;
        let drawnLen = clamped * total;
        const samples = desktopSamplesRef.current;
        if (samples.length > 1) {
          const maxPathY = samples[samples.length - 1].maxY || 3150;
          const targetY = clamped * maxPathY;
          let lo = 0;
          let hi = samples.length - 1;
          while (lo < hi) {
            const mid = (lo + hi) >> 1;
            if (samples[mid].maxY < targetY) lo = mid + 1;
            else hi = mid;
          }
          if (lo === 0) {
            drawnLen = samples[0].len;
          } else {
            const prev = samples[lo - 1];
            const curr = samples[lo];
            const span = curr.maxY - prev.maxY;
            const frac = span > 0.001 ? (targetY - prev.maxY) / span : 1;
            drawnLen = prev.len + Math.max(0, Math.min(1, frac)) * (curr.len - prev.len);
          }
        }
        setDashOffset(total - drawnLen);
        const pt = el.getPointAtLength(drawnLen);
        setTipPoint({ x: pt.x, y: pt.y });
      } catch {
        // ignore SVG measurement fallback
      }
    },
    [isDesktop, isAnimated]
  );

  useEffect(() => {
    syncPathProgress(smoothThread.get());
  }, [isDesktop, syncPathProgress, smoothThread]);

  useMotionValueEvent(smoothThread, 'change', (latest) => {
    if (!isAnimated) return;
    syncPathProgress(latest);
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

      {/* Darker Animated Home Icon: Centred on Mobile, Top-Left on Desktop */}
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
          className="group relative w-11 h-11 rounded-full bg-[#18181B] border border-[#18181B] shadow-[0_10px_24px_-6px_rgba(24,24,27,0.34)] flex items-center justify-center text-[#FAF9F5] hover:bg-stone-800 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-stone-500"
        >
          {isAnimated && (
            <motion.span
              aria-hidden="true"
              animate={{ scale: [1, 1.28, 1], opacity: [0.35, 0, 0.35] }}
              transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
              className="pointer-events-none absolute inset-0 rounded-full border border-[#18181B]/45"
            />
          )}
          <svg
            viewBox="0 0 24 24"
            className="w-[18px] h-[18px] text-[#FAF9F5]"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.9"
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
            {/* Desktop Continuous Unbroken Path + Live Ringed Tip Dot (Y-synced to viewport) */}
            {isDesktop && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[3200px] z-0"
              >
                <svg
                  viewBox="0 0 1000 3200"
                  preserveAspectRatio="xMidYMin meet"
                  className="w-full h-full overflow-visible"
                >
                  <path
                    d={DESKTOP_CONTINUOUS_PATH}
                    fill="none"
                    stroke="#E7E5E4"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    ref={desktopPathRef}
                    d={DESKTOP_CONTINUOUS_PATH}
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
                    <circle r="13" fill="#18181B" fillOpacity="0.14" />
                    <circle r="4.8" fill="#18181B" />
                  </g>
                </svg>
              </div>
            )}

            {/* BEAT 01 — TWO HUMANS IN A ROOM */}
            <section
              id="story-beat-0"
              className="py-10 lg:py-0 lg:h-[620px] grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start lg:items-center relative z-10"
            >
              <motion.div
                initial={isAnimated ? { opacity: 0, y: 20 } : false}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.7, ease: BREATH_EASE }}
                className="lg:col-span-5 space-y-4 sm:space-y-5"
              >
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-stone-500">
                  01 / 06 · HOW WE WORK
                </p>
                <h2 className="text-[30px] sm:text-[42px] font-medium tracking-[-0.02em] leading-[1.1] text-[#18181B]">
                  Two humans in a room.
                </h2>
                <p className="text-[15.5px] sm:text-[17px] leading-[1.7] text-stone-600">
                  No clipboards, no clinical pedestals and no rushing to stick a label on you. We sit down as equals and look honestly at what has been weighing on you.
                </p>
                <p className="text-[14.5px] sm:text-[16px] leading-[1.7] text-stone-500">
                  You don&apos;t need to arrive with a tidy summary of your symptoms. If all you can say is &ldquo;I just feel worn out and stuck,&rdquo; that is a completely fair place to start.
                </p>
              </motion.div>
              <div className="hidden lg:block lg:col-span-7" />
              <MobileBeatSketch kind="chairs" scrollContainerRef={scrollContainerRef} isAnimated={isAnimated} />
            </section>

            {/* BEAT 02 — HOW WE WORK TOGETHER */}
            <section
              id="story-beat-1"
              className="py-10 lg:py-0 lg:h-[620px] grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start lg:items-center relative z-10"
            >
              <div className="hidden lg:block lg:col-span-7" />
              <motion.div
                initial={isAnimated ? { opacity: 0, y: 20 } : false}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.7, ease: BREATH_EASE }}
                className="lg:col-span-5 space-y-4 sm:space-y-5"
              >
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-stone-500">
                  02 / 06 · HOW WE WORK TOGETHER
                </p>
                <h2 className="text-[30px] sm:text-[42px] font-medium tracking-[-0.02em] leading-[1.1] text-[#18181B]">
                  Making sense of old survival habits.
                </h2>
                <p className="text-[15.5px] sm:text-[17px] leading-[1.7] text-stone-600">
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
              <MobileBeatSketch kind="bubbles" scrollContainerRef={scrollContainerRef} isAnimated={isAnimated} />
            </section>

            {/* BEAT 03 — AREAS OF WORK */}
            <section
              id="story-beat-2"
              className="py-10 lg:py-0 lg:h-[620px] grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start lg:items-center relative z-10"
            >
              <motion.div
                initial={isAnimated ? { opacity: 0, y: 20 } : false}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.7, ease: BREATH_EASE }}
                className="lg:col-span-5 space-y-4 sm:space-y-5"
              >
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-stone-500">
                  03 / 06 · AREAS OF WORK
                </p>
                <h2 className="text-[30px] sm:text-[42px] font-medium tracking-[-0.02em] leading-[1.1] text-[#18181B]">
                  What people usually bring.
                </h2>
                <div className="space-y-2.5 pt-1">
                  {SPECIALISMS.slice(0, 5).map((item) => (
                    <div key={item.id} className="pb-2.5 border-b border-stone-200/80 last:border-b-0">
                      <p className="text-[15px] font-medium text-[#18181B]">{item.title}</p>
                      <p className="text-[13px] leading-relaxed text-stone-500 mt-0.5">
                        {item.subtitle}
                      </p>
                    </div>
                  ))}
                </div>
              </motion.div>
              <div className="hidden lg:block lg:col-span-7" />
              <MobileBeatSketch kind="mountains" scrollContainerRef={scrollContainerRef} isAnimated={isAnimated} />
            </section>

            {/* BEAT 04 — FEES & PRACTICALITIES */}
            <section
              id="story-beat-3"
              className="py-10 lg:py-0 lg:h-[620px] grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start lg:items-center relative z-10"
            >
              <div className="hidden lg:block lg:col-span-7" />
              <motion.div
                initial={isAnimated ? { opacity: 0, y: 20 } : false}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.7, ease: BREATH_EASE }}
                className="lg:col-span-5 space-y-4 sm:space-y-5"
              >
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-stone-500">
                  04 / 06 · FEES &amp; PRACTICALITIES
                </p>
                <div className="space-y-1">
                  <p className="text-[52px] sm:text-[68px] font-medium tracking-[-0.04em] leading-none text-[#18181B]">
                    £30
                  </p>
                  <p className="text-[17px] sm:text-[21px] font-normal text-stone-600">
                    per 50-minute session. Free initial chat.
                  </p>
                </div>
                <p className="text-[14.5px] sm:text-[16px] leading-[1.7] text-stone-600">
                  Because I am completing my UKCP clinical training under regular supervision, sessions stay accessible at £30 (with concession slots for students and low incomes). No GP referral and no waiting list.
                </p>
                <div className="pt-1 space-y-1.5 font-mono text-[11px] sm:text-[11.5px] text-stone-500">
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
              <MobileBeatSketch kind="house" scrollContainerRef={scrollContainerRef} isAnimated={isAnimated} />
            </section>

            {/* BEAT 05 — COMMON QUESTIONS */}
            <section
              id="story-beat-4"
              className="py-10 lg:py-0 lg:h-[620px] grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start lg:items-center relative z-10"
            >
              <motion.div
                initial={isAnimated ? { opacity: 0, y: 20 } : false}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.7, ease: BREATH_EASE }}
                className="lg:col-span-6 space-y-4 sm:space-y-5"
              >
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-stone-500">
                  05 / 06 · COMMON QUESTIONS
                </p>
                <h2 className="text-[30px] sm:text-[42px] font-medium tracking-[-0.02em] leading-[1.1] text-[#18181B]">
                  Straight answers before you begin.
                </h2>

                <div className="divide-y divide-stone-200/90 border-t border-b border-stone-200/90">
                  {FAQS.slice(0, 6).map((faq, idx) => {
                    const isOpen = openFaqIdx === idx;
                    return (
                      <div key={faq.question} className="py-3">
                        <button
                          type="button"
                          onClick={() => {
                            playSoftThump('default');
                            setOpenFaqIdx(isOpen ? null : idx);
                          }}
                          className="w-full flex items-center justify-between gap-4 text-left cursor-pointer"
                        >
                          <span className="text-[14px] sm:text-[15.5px] font-medium text-[#18181B]">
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
                              className="overflow-hidden text-[13.5px] sm:text-[14px] leading-[1.65] text-stone-600 pt-2 pr-4"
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
              <MobileBeatSketch kind="book" scrollContainerRef={scrollContainerRef} isAnimated={isAnimated} />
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
