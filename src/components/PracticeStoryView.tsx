import React, { useRef, useState, useEffect, useCallback } from 'react';
import {
  motion,
  useScroll,
  useSpring,
  useReducedMotion,
  useMotionValueEvent,
  AnimatePresence,
} from 'motion/react';
import { ArrowDown, ArrowUpRight, ChevronDown, MapPin, MessageCircle, Mail, MessageSquare } from 'lucide-react';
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

// One unbroken continuous calligraphic line (viewBox 0 0 1000 3200)
// Starts top-centre (500,0) -> weaves into 5 continuous one-line motifs -> terminates at centre (500,3160)
const CONTINUOUS_STORY_PATH = [
  // Drop from hero centre
  'M 500 0',
  'C 500 120, 560 190, 680 250',
  // Beat 01 motif (Right, ~740,340): Two continuous meeting loops (two humans in a room)
  'C 760 290, 815 310, 815 365',
  'C 815 425, 735 445, 705 395',
  'C 675 345, 745 295, 795 340',
  'C 840 380, 810 455, 740 465',
  'C 665 475, 650 405, 690 365',
  'C 720 335, 650 490, 520 560',
  // Sweep across centre to Beat 02 (Left, ~250,940): Continuous three-loop P-A-C vertical calligraphy
  'C 390 630, 260 690, 250 790',
  'C 242 845, 315 845, 315 885',
  'C 315 925, 225 925, 225 885',
  'C 225 845, 312 855, 312 945',
  'C 312 990, 225 990, 225 945',
  'C 225 900, 315 920, 315 1005',
  'C 315 1050, 225 1050, 225 1005',
  'C 225 965, 275 1085, 420 1160',
  // Sweep across centre to Beat 03 (Right, ~740,1520): Tight tangled knot unwinding into a calm open curve
  'C 560 1230, 680 1290, 725 1385',
  'C 760 1455, 675 1475, 690 1425',
  'C 705 1375, 795 1395, 775 1465',
  'C 755 1530, 665 1510, 705 1465',
  'C 745 1420, 825 1470, 795 1540',
  'C 765 1605, 670 1625, 560 1690',
  // Sweep across centre to Beat 04 (Left, ~260,2080): Continuous 50-minute circle & hands
  'C 430 1765, 275 1825, 265 1935',
  'C 255 2015, 345 2055, 345 1975',
  'C 345 1895, 215 1895, 215 1975',
  'C 215 2055, 325 2075, 340 2015',
  'C 350 1975, 280 1975, 280 1930',
  'C 280 1975, 245 2075, 390 2195',
  // Sweep across centre to Beat 05 (Right, ~740,2650): Slow inhale-exhale continuous breath wave
  'C 535 2310, 680 2370, 735 2475',
  'C 780 2560, 670 2595, 710 2655',
  'C 750 2715, 835 2670, 795 2755',
  'C 755 2840, 610 2880, 520 2970',
  // Return cleanly to dead-centre above the Contact finale
  'C 495 3000, 500 3080, 500 3160',
].join(' ');

export const PracticeStoryView: React.FC<PracticeStoryViewProps> = ({
  activeSectionIndex,
  sectionJumpRequest,
  onSectionChange,
  onBackToLanding,
  onGoToAbout,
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

  // Live path drawing & pen-tip coordinates
  const [pathLength, setPathLength] = useState<number>(4800);
  const [dashOffset, setDashOffset] = useState<number>(isAnimated ? 4800 : 0);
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

  // Measure actual SVG path length on mount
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

  // Update line dashOffset AND ringed charcoal pen-tip dot smoothly as user scrolls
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

      {/* Minimal Floating Top Corner Pills */}
      <header className="pointer-events-none fixed top-4 sm:top-6 inset-x-4 sm:inset-x-8 z-40 flex items-center justify-between gap-3">
        <div className="pointer-events-auto flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              playSoftThump('default');
              onBackToLanding();
            }}
            className="px-4 py-2 rounded-full bg-white/80 backdrop-blur-xl border border-stone-200/90 shadow-[0_6px_20px_-6px_rgba(24,24,27,0.10)] text-xs sm:text-[13px] font-medium tracking-tight text-[#18181B] hover:bg-white transition-colors cursor-pointer"
          >
            Talk With Liam
          </button>

          <button
            type="button"
            onClick={() => jumpToBeat(5)}
            className="px-3.5 py-2 rounded-full bg-[#18181B] text-[#FAF9F5] shadow-[0_6px_20px_-6px_rgba(24,24,27,0.22)] text-xs sm:text-[13px] font-medium hover:bg-stone-800 transition-colors cursor-pointer"
          >
            Contact
          </button>
        </div>

        <div className="pointer-events-auto flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              playSoftThump('default');
              onGoToAbout();
            }}
            className="hidden sm:inline-flex px-3.5 py-2 rounded-full bg-white/80 backdrop-blur-xl border border-stone-200/90 shadow-[0_6px_20px_-6px_rgba(24,24,27,0.08)] text-xs sm:text-[13px] font-medium text-stone-700 hover:text-[#18181B] hover:bg-white transition-colors cursor-pointer"
          >
            About
          </button>
          <button
            type="button"
            onClick={() => {
              playSoftThump('default');
              onGoToTaTheory();
            }}
            className="px-3.5 py-2 rounded-full bg-white/80 backdrop-blur-xl border border-stone-200/90 shadow-[0_6px_20px_-6px_rgba(24,24,27,0.08)] text-xs sm:text-[13px] font-medium text-stone-700 hover:text-[#18181B] hover:bg-white transition-colors cursor-pointer"
          >
            TA Theory
          </button>
        </div>
      </header>

      {/* Right-Edge Minimal Vertical Progress & Jump Rail (Desktop only, appears after hero) */}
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
        <section className="min-h-[88vh] w-full flex flex-col items-center justify-center text-center px-6 pt-24 pb-10 relative">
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
              Behind every pattern is{' '}
              <span className="text-stone-500 font-serif italic font-normal">a human story.</span>
            </h1>
            <p className="text-[16px] sm:text-[19px] leading-[1.65] text-stone-600 max-w-xl mx-auto">
              Grounded, Adult-to-Adult therapy without pedestals, scripts or waiting lists.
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
          {/* The Continuous Scroll-Drawn Line + Live Ringed Tip Dot + Inline One-Line Drawings (Desktop) */}
          <div ref={storyBodyRef} className="relative w-full">
            <div
              aria-hidden="true"
              className="hidden lg:block pointer-events-none absolute inset-0 z-0"
            >
              <svg
                viewBox="0 0 1000 3200"
                preserveAspectRatio="none"
                className="w-full h-full overflow-visible"
              >
                {/* Faint warm-grey ghost guide of the full path */}
                <path
                  d={CONTINUOUS_STORY_PATH}
                  fill="none"
                  stroke="#E7E5E4"
                  strokeWidth="1.5"
                  vectorEffect="non-scaling-stroke"
                />

                {/* Live scroll-drawn charcoal ink path (draws the motifs as you scroll past!) */}
                <path
                  ref={pathRef}
                  d={CONTINUOUS_STORY_PATH}
                  fill="none"
                  stroke="#18181B"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  vectorEffect="non-scaling-stroke"
                  style={{
                    strokeDasharray: pathLength,
                    strokeDashoffset: dashOffset,
                  }}
                />

                {/* Live ringed charcoal pen-tip dot riding the exact leading tip of the line */}
                <g transform={`translate(${tipPoint.x}, ${tipPoint.y})`}>
                  <circle r="13" fill="#18181B" fillOpacity="0.12" />
                  <circle r="5" fill="#18181B" />
                </g>
              </svg>
            </div>

            {/* BEAT 01 — LEFT TEXT, CONTINUOUS LINE DRAWS ON RIGHT */}
            <section
              id="story-beat-0"
              className="min-h-[640px] py-20 sm:py-28 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10"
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
            </section>

            {/* BEAT 02 — CONTINUOUS LINE DRAWS ON LEFT, RIGHT TEXT */}
            <section
              id="story-beat-1"
              className="min-h-[640px] py-20 sm:py-28 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10"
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
            </section>

            {/* BEAT 03 — LEFT TEXT, CONTINUOUS LINE UNWINDS KNOT ON RIGHT */}
            <section
              id="story-beat-2"
              className="min-h-[640px] py-20 sm:py-28 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10"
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
            </section>

            {/* BEAT 04 — CONTINUOUS LINE DRAWS 50-MIN CIRCLE ON LEFT, RIGHT £30 STAT */}
            <section
              id="story-beat-3"
              className="min-h-[640px] py-20 sm:py-28 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10"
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
            </section>

            {/* BEAT 05 — LEFT FAQS, CONTINUOUS BREATH WAVE ON RIGHT */}
            <section
              id="story-beat-4"
              className="min-h-[640px] py-20 sm:py-28 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10"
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
            </section>
          </div>

          {/* BEAT 06 — FINALE: Thread Terminates into Contact & Free Intro Chat */}
          <section id="story-beat-5" className="pt-14 sm:pt-20 pb-10 relative z-10">
            <div className="max-w-3xl mx-auto text-center space-y-5 mb-12">
              {/* Quiet charcoal termination emblem */}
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

              {/* Quick direct channel pills */}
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

            {/* Minimal Single-Row Footer */}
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
