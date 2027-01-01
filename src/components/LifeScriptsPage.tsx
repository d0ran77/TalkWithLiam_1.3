import React, { useState, useRef } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowDown, ArrowRight, ArrowUp, ArrowUpRight, Anchor, Waves, Check } from 'lucide-react';
import { playSoftThump } from '../utils/sound.ts';
import { MobileBrandHeader } from './MobileBrandHeader.tsx';
import { LifeScriptsInteractiveLab } from './LifeScriptsInteractiveLab.tsx';
import {
  LIFE_SCRIPTS_INTRO,
  TA_DRIVERS,
  TA_INJUNCTIONS,
  HOW_THEY_WORK_TOGETHER,
  LifeScriptStance,
  DriverId,
  InjunctionId,
} from '../data/lifeScripts.ts';

export interface LifeScriptsPageProps {
  onBackToLanding?: () => void;
  onGoToAboutLiam?: () => void;
  onGoToPractice?: () => void;
  onGoToTaTheory?: () => void;
  onGoToPacModel?: () => void;
  onGoToDramaTriangle?: () => void;
  onGoToFees?: () => void;
  onGoToContact?: () => void;
}

export const LifeScriptsPage: React.FC<LifeScriptsPageProps> = ({
  onBackToLanding,
  onGoToAboutLiam,
  onGoToPractice,
  onGoToTaTheory,
  onGoToPacModel,
  onGoToDramaTriangle,
  onGoToFees,
  onGoToContact,
}) => {
  // Three independent, predictable pieces of state (no hidden cross-page jumps)
  const [diagramStance, setDiagramStance] = useState<LifeScriptStance>('script');
  const [selectedDriverId, setSelectedDriverId] = useState<DriverId>('be-perfect');
  const [selectedInjunctionId, setSelectedInjunctionId] = useState<InjunctionId>('dont-make-it');

  const driversSectionRef = useRef<HTMLElement | null>(null);
  const injunctionsSectionRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const isPermission = diagramStance === 'permission';
  const animateWater = !isPermission && !prefersReducedMotion;

  const activeDriver =
    TA_DRIVERS.find((d) => d.id === selectedDriverId) ?? TA_DRIVERS[0];
  const activeInjunction =
    TA_INJUNCTIONS.find((inj) => inj.id === selectedInjunctionId) ?? TA_INJUNCTIONS[4];

  const linkedInjunctionsForDriver = TA_INJUNCTIONS.filter((inj) =>
    activeDriver.oftenMasksInjunctionIds.includes(inj.id)
  );
  const linkedDriversForInjunction = TA_DRIVERS.filter((d) =>
    activeInjunction.commonDriverIds.includes(d.id)
  );

  const handleStanceSwitch = (nextStance: LifeScriptStance) => {
    if (nextStance === diagramStance) return;
    playSoftThump(nextStance === 'permission' ? 'bright' : 'default');
    setDiagramStance(nextStance);
  };

  const handleSelectDriver = (driverId: DriverId) => {
    playSoftThump('default');
    setSelectedDriverId(driverId);
  };

  const handleSelectInjunction = (injunctionId: InjunctionId) => {
    playSoftThump('default');
    setSelectedInjunctionId(injunctionId);
  };

  const scrollToSection = (ref: React.RefObject<HTMLElement | null>) => {
    ref.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleJumpToInjunction = (injunctionId: InjunctionId) => {
    playSoftThump('default');
    setSelectedInjunctionId(injunctionId);
    scrollToSection(injunctionsSectionRef);
  };

  const handleJumpToDriver = (driverId: DriverId) => {
    playSoftThump('default');
    setSelectedDriverId(driverId);
    scrollToSection(driversSectionRef);
  };

  return (
    <div
      id="life-scripts-dedicated-page"
      className="w-full flex-1 h-full min-h-0 flex flex-col relative overflow-hidden bg-transparent text-[#18181B] select-text font-sans"
    >
      {/* Scrollable Main Canvas */}
      <div className="flex-1 w-full min-h-0 overflow-y-auto custom-scrollbar">
        {/* Uniform Mobile Header (< lg): Identical to About, Practice, TA Theory, PAC & Drama Triangle */}
        <div className="lg:hidden px-3 pt-1 pb-2 border-b border-[#E4E4E7]/80 bg-transparent relative z-50">
          <MobileBrandHeader
            activeView="life-scripts"
            onBrandClick={() => onBackToLanding?.()}
            onGoToAbout={() => onGoToAboutLiam?.()}
            onGoToPractice={() => onGoToPractice?.()}
            onGoToTaTheory={() => onGoToTaTheory?.()}
            onGoToPacModel={() => onGoToPacModel?.()}
            onGoToDramaTriangle={() => onGoToDramaTriangle?.()}
            onGoToLifeScripts={() => {}}
            onGoToContact={() => onGoToContact?.()}
          />
        </div>

        <div className="w-full max-w-5xl mx-auto lg:mx-0 lg:max-w-none px-5 sm:px-8 lg:px-10 xl:px-12 pt-6 sm:pt-8 lg:pt-8 pb-24 sm:pb-28 lg:pb-20">
          {/* 1. Editorial Header */}
          <header className="max-w-3xl space-y-3">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[11px] uppercase tracking-[0.18em] text-[#71717A]">
              <span>{LIFE_SCRIPTS_INTRO.kickerAuthors}</span>
              <span aria-hidden="true">·</span>
              <a
                href="/ta-theory/"
                onClick={(e) => {
                  if (onGoToTaTheory && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                    e.preventDefault();
                    playSoftThump('default');
                    onGoToTaTheory();
                  }
                }}
                className="hover:text-[#18181B] hover:underline underline-offset-4 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#18181B] rounded-xs"
              >
                TRANSACTIONAL ANALYSIS
              </a>
            </div>

            <h1 className="text-[30px] sm:text-[40px] lg:text-[46px] font-medium tracking-tight leading-[1.1] text-[#18181B] text-balance">
              {LIFE_SCRIPTS_INTRO.title}
            </h1>

            <h2 className="text-[16px] sm:text-[19px] leading-[1.55] text-[#71717A] font-normal max-w-[62ch]">
              {LIFE_SCRIPTS_INTRO.subtitle}
            </h2>

            <div className="pt-2 space-y-3 text-[15px] sm:text-[16px] leading-[1.7] text-[#3F3F46] max-w-[64ch]">
              {LIFE_SCRIPTS_INTRO.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
              <p className="text-[#18181B] font-medium">{LIFE_SCRIPTS_INTRO.promptLine}</p>
            </div>
          </header>

          {/* 2. Top Visual Overview: Adrienne Lee's Drowning Person Diagram */}
          <section
            aria-labelledby="drowning-person-overview-heading"
            className="mt-8 sm:mt-9 pt-7 sm:pt-8 border-t border-[#E4E4E7]"
          >
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <div className="space-y-1">
                <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#71717A]">
                  THE VISUAL METAPHOR · ADRIENNE LEE
                </p>
                <h2
                  id="drowning-person-overview-heading"
                  className="text-[20px] sm:text-[24px] font-medium tracking-tight text-[#18181B]"
                >
                  The Drowning Person diagram
                </h2>
              </div>

              {/* Clean Single Stance Switcher for the Overview Diagram */}
              <div
                role="tablist"
                aria-label="Toggle overview diagram between Tug-of-War and Adult Permission"
                className="inline-flex items-center p-1 rounded-full bg-white/55 border border-white/85 ring-1 ring-[#18181B]/[0.06] shadow-[0_2px_8px_rgba(24,24,27,0.04)] max-w-full"
              >
                <button
                  type="button"
                  role="tab"
                  id="overview-tab-script"
                  aria-selected={!isPermission}
                  aria-controls="overview-diagram-panel"
                  onClick={() => handleStanceSwitch('script')}
                  className={`px-3.5 sm:px-4 py-1.5 rounded-full text-xs sm:text-[13px] font-medium transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#18181B] ${
                    !isPermission
                      ? 'bg-[#18181B] text-[#FAF9F5] shadow-[0_2px_8px_rgba(24,24,27,0.16)]'
                      : 'text-[#71717A] hover:text-[#18181B]'
                  }`}
                >
                  The Tug-of-War
                </button>
                <button
                  type="button"
                  role="tab"
                  id="overview-tab-permission"
                  aria-selected={isPermission}
                  aria-controls="overview-diagram-panel"
                  onClick={() => handleStanceSwitch('permission')}
                  className={`px-3.5 sm:px-4 py-1.5 rounded-full text-xs sm:text-[13px] font-medium transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D5A43] ${
                    isPermission
                      ? 'bg-[#2D5A43] text-[#FFFFFF] shadow-[0_2px_10px_rgba(45,90,67,0.24)]'
                      : 'text-[#71717A] hover:text-[#2D5A43]'
                  }`}
                >
                  Adult Permission
                </button>
              </div>
            </div>

            <div
              id="overview-diagram-panel"
              role="tabpanel"
              aria-labelledby={isPermission ? 'overview-tab-permission' : 'overview-tab-script'}
              className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch"
            >
              {/* Left: Auto-Sizing Drivers & Injunctions Boxes Framing Clipped Animated Water Scene */}
              <div
                className={`lg:col-span-6 bg-white/45 border ring-1 ring-[#18181B]/[0.05] shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_4px_16px_-6px_rgba(24,24,27,0.05)] rounded-2xl p-4 sm:p-6 flex flex-col justify-between transition-colors duration-300 ${
                  isPermission ? 'border-[#2D5A43]/35' : 'border-white/80'
                }`}
              >
                <div className="flex items-center justify-between gap-2 pb-3">
                  <span
                    className={`font-mono text-[10.5px] uppercase tracking-[0.18em] font-medium transition-colors duration-300 ${
                      isPermission ? 'text-[#2D5A43]' : 'text-[#71717A]'
                    }`}
                  >
                    {isPermission ? 'SOLID GROUND · ADULT CHOICE' : 'CAUGHT IN THE SCRIPT'}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#71717A]">
                    {isPermission ? 'Redecision' : 'Survival loop'}
                  </span>
                </div>

                {/* Diagram Column: Top Auto-Sizing Drivers Box -> Animated SVG Water -> Bottom Auto-Sizing Injunctions Box */}
                <div className="w-full max-w-[460px] mx-auto my-1 flex flex-col items-center">
                  {/* ABOVE WATERLINE: Auto-Sizing Drivers Box */}
                  <div
                    className={`w-full rounded-xl px-4 py-3 text-center border transition-all duration-300 ${
                      isPermission
                        ? 'bg-[#2D5A43]/[0.07] border-[#2D5A43]/35 text-[#2D5A43]'
                        : 'bg-[#18181B] border-[#18181B] text-[#FAF9F5] shadow-[0_3px_12px_rgba(24,24,27,0.12)]'
                    }`}
                  >
                    <p
                      className={`font-mono text-[10px] sm:text-[10.5px] uppercase tracking-[0.15em] font-semibold leading-snug ${
                        isPermission ? 'text-[#2D5A43]' : 'text-[#FAF9F5]'
                      }`}
                    >
                      {isPermission
                        ? 'ADULT PERMISSION · DRIVERS SOFTENED'
                        : '5 DRIVERS ("DO" RULES) · KEEPING AFLOAT'}
                    </p>
                    <p
                      className={`mt-1 text-[12px] sm:text-[12.5px] leading-snug ${
                        isPermission ? 'text-[#3F3F46]' : 'text-[#E4E4E7]'
                      }`}
                    >
                      {isPermission
                        ? 'Room to be human, slow down, ask for help, and say no'
                        : 'Be Perfect · Please Others · Be Strong · Try Hard · Hurry Up'}
                    </p>
                  </div>

                  {/* Upward Effort Connector */}
                  <div
                    aria-hidden="true"
                    className={`flex flex-col items-center py-1 transition-opacity duration-300 ${
                      isPermission ? 'text-[#2D5A43] opacity-40' : 'text-[#18181B] opacity-70'
                    }`}
                  >
                    <ArrowUp className="w-3.5 h-3.5 -mb-1" strokeWidth={1.75} />
                    <span
                      className={`block w-px h-3.5 border-l border-dashed ${
                        isPermission ? 'border-[#2D5A43]' : 'border-[#18181B]'
                      }`}
                    />
                  </div>

                  {/* Clipped Animated Water & Bobbing Figure Stage */}
                  <div
                    className={`w-full rounded-xl border overflow-hidden select-none transition-colors duration-300 ${
                      isPermission
                        ? 'bg-[#FAF9F5]/90 border-[#2D5A43]/25'
                        : 'bg-[#FAF9F5]/90 border-[#18181B]/[0.1]'
                    }`}
                  >
                    <svg
                      viewBox="0 0 400 184"
                      className="w-full h-auto block"
                      role="img"
                      aria-label={
                        isPermission
                          ? 'Adult Permission view of Adrienne Lee diagram showing figure standing calmly on solid ground above still low water'
                          : 'Animated Adrienne Lee Drowning Person diagram showing gentle layered waves drifting while the figure bobs steadily in the tug-of-war between Drivers above and Injunctions below'
                      }
                    >
                      <defs>
                        <clipPath id="drowning-stage-clip">
                          <rect x="0" y="0" width="400" height="184" rx="10" />
                        </clipPath>
                        <linearGradient id="overview-water-back" x1="0" y1="0" x2="0" y2="1">
                          <stop
                            offset="0%"
                            stopColor={isPermission ? '#2D5A43' : '#18181B'}
                            stopOpacity={isPermission ? '0.03' : '0.045'}
                          />
                          <stop
                            offset="100%"
                            stopColor={isPermission ? '#2D5A43' : '#18181B'}
                            stopOpacity={isPermission ? '0.01' : '0.085'}
                          />
                        </linearGradient>
                        <linearGradient id="overview-water-front" x1="0" y1="0" x2="0" y2="1">
                          <stop
                            offset="0%"
                            stopColor={isPermission ? '#2D5A43' : '#18181B'}
                            stopOpacity={isPermission ? '0.045' : '0.075'}
                          />
                          <stop
                            offset="100%"
                            stopColor={isPermission ? '#2D5A43' : '#18181B'}
                            stopOpacity={isPermission ? '0.015' : '0.145'}
                          />
                        </linearGradient>
                      </defs>

                      <g clipPath="url(#drowning-stage-clip)">
                        {/* Subtle Upward Pull Line inside stage */}
                        <line
                          x1="200"
                          y1="0"
                          x2="200"
                          y2={isPermission ? '34' : '46'}
                          stroke={isPermission ? '#2D5A43' : '#18181B'}
                          strokeWidth="1.25"
                          strokeDasharray="3 3"
                          style={{
                            opacity: isPermission ? 0.3 : 0.55,
                            transition: 'all 360ms ease',
                          }}
                        />

                        {/* Rear Wave Layer (slower seamless horizontal swell) */}
                        <motion.g
                          initial={false}
                          animate={{ y: isPermission ? 148 : 88 }}
                          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                        >
                          <motion.g
                            animate={animateWater ? { x: [0, -160] } : { x: 0 }}
                            transition={
                              animateWater
                                ? { duration: 10.5, repeat: Infinity, ease: 'linear' }
                                : { duration: 0.5, ease: 'easeOut' }
                            }
                          >
                            <path
                              d="M 0 0 Q 40 -5.5 80 0 T 160 0 T 240 0 T 320 0 T 400 0 T 480 0 T 560 0 T 640 0 L 640 160 L 0 160 Z"
                              fill="url(#overview-water-back)"
                            />
                            <path
                              d="M 0 0 Q 40 -5.5 80 0 T 160 0 T 240 0 T 320 0 T 400 0 T 480 0 T 560 0 T 640 0"
                              fill="none"
                              stroke={isPermission ? '#2D5A43' : '#18181B'}
                              strokeOpacity={isPermission ? '0.24' : '0.28'}
                              strokeWidth="1.25"
                              strokeLinecap="round"
                            />
                          </motion.g>
                        </motion.g>

                        {/* Solid Ground Arc (Adult Permission stance) */}
                        <path
                          d="M 106 141 Q 200 130 294 141"
                          fill="none"
                          stroke="#2D5A43"
                          strokeWidth="2"
                          strokeLinecap="round"
                          style={{
                            opacity: isPermission ? 0.92 : 0,
                            transition: 'opacity 420ms ease',
                          }}
                        />

                        {/* Downward Weight Tether (connects beneath torso to bottom Injunctions box) */}
                        <line
                          x1="200"
                          y1={isPermission ? '137' : '116'}
                          x2="200"
                          y2="184"
                          stroke={isPermission ? '#2D5A43' : '#18181B'}
                          strokeWidth="1.4"
                          strokeDasharray={isPermission ? '3 5' : 'none'}
                          style={{
                            opacity: isPermission ? 0.3 : 0.72,
                            transition: 'all 400ms ease',
                          }}
                        />

                        {/* Minimalist Human Figure (layered between rear and front waves) */}
                        <motion.g
                          initial={false}
                          style={{ originX: '200px', originY: '96px' }}
                          animate={
                            isPermission
                              ? { y: -10, rotate: 0 }
                              : animateWater
                                ? {
                                    y: [0, -5.5, 1.5, -3.5, 0],
                                    rotate: [-1.6, 1.5, -1.1, 1.3, -1.6],
                                  }
                                : { y: 0, rotate: 0 }
                          }
                          transition={
                            isPermission
                              ? { duration: 0.65, ease: [0.16, 1, 0.3, 1] }
                              : animateWater
                                ? { duration: 4.2, repeat: Infinity, ease: 'easeInOut' }
                                : { duration: 0.4, ease: 'easeOut' }
                          }
                        >
                          {/* Calm Adult Permission Halo */}
                          <circle
                            cx="200"
                            cy="80"
                            r="29"
                            fill="#2D5A43"
                            fillOpacity={isPermission ? '0.07' : '0'}
                            stroke="#2D5A43"
                            strokeOpacity={isPermission ? '0.32' : '0'}
                            strokeWidth="1.2"
                            style={{ transition: 'all 380ms ease' }}
                          />
                          {/* Head */}
                          <circle
                            cx="200"
                            cy="72"
                            r="10.5"
                            fill="#FAF9F5"
                            stroke={isPermission ? '#2D5A43' : '#18181B'}
                            strokeWidth="1.75"
                          />
                          {/* Arms (treading water vs relaxed grounded stance) */}
                          <path
                            d={
                              isPermission
                                ? 'M 177 101 Q 200 88 223 101'
                                : 'M 164 90 Q 182 98 200 91 Q 218 98 236 90'
                            }
                            fill="none"
                            stroke={isPermission ? '#2D5A43' : '#18181B'}
                            strokeWidth="1.75"
                            strokeLinecap="round"
                            style={{ transition: 'all 420ms cubic-bezier(0.16, 1, 0.3, 1)' }}
                          />
                          {/* Torso */}
                          <line
                            x1="200"
                            y1="82.5"
                            x2="200"
                            y2={isPermission ? '126' : '121'}
                            stroke={isPermission ? '#2D5A43' : '#18181B'}
                            strokeWidth="1.75"
                            strokeLinecap="round"
                          />
                          {/* Grounded Legs (Adult Permission stance) */}
                          <path
                            d="M 200 126 L 189 145 M 200 126 L 211 145"
                            fill="none"
                            stroke="#2D5A43"
                            strokeWidth="1.65"
                            strokeLinecap="round"
                            style={{
                              opacity: isPermission ? 0.92 : 0,
                              transition: 'opacity 360ms ease',
                            }}
                          />
                        </motion.g>

                        {/* Front Waterline Layer (steady seamless parallax drift lapping across torso) */}
                        <motion.g
                          initial={false}
                          animate={{ y: isPermission ? 156 : 96 }}
                          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                        >
                          <motion.g
                            animate={animateWater ? { x: [-50, -210] } : { x: -50 }}
                            transition={
                              animateWater
                                ? { duration: 6.8, repeat: Infinity, ease: 'linear' }
                                : { duration: 0.5, ease: 'easeOut' }
                            }
                          >
                            <path
                              d="M 0 0 Q 40 -7 80 0 T 160 0 T 240 0 T 320 0 T 400 0 T 480 0 T 560 0 T 640 0 L 640 160 L 0 160 Z"
                              fill="url(#overview-water-front)"
                            />
                            <path
                              d="M 0 0 Q 40 -7 80 0 T 160 0 T 240 0 T 320 0 T 400 0 T 480 0 T 560 0 T 640 0"
                              fill="none"
                              stroke={isPermission ? '#2D5A43' : '#18181B'}
                              strokeOpacity={isPermission ? '0.45' : '0.6'}
                              strokeWidth="1.6"
                              strokeLinecap="round"
                            />
                          </motion.g>
                        </motion.g>

                        {/* Gentle Waterline Ripple Cue around the bobbing figure */}
                        {!isPermission && (
                          <motion.ellipse
                            cx="200"
                            cy="98"
                            rx="32"
                            ry="4.5"
                            fill="none"
                            stroke="#18181B"
                            strokeWidth="1"
                            style={{ originX: '200px', originY: '98px' }}
                            animate={
                              animateWater
                                ? { scaleX: [0.92, 1.18, 0.92], opacity: [0.22, 0.05, 0.22] }
                                : { scaleX: 1, opacity: 0.16 }
                            }
                            transition={
                              animateWater
                                ? { duration: 4.2, repeat: Infinity, ease: 'easeInOut' }
                                : { duration: 0.3 }
                            }
                          />
                        )}
                      </g>
                    </svg>
                  </div>

                  {/* Downward Weight Connector */}
                  <div
                    aria-hidden="true"
                    className={`flex flex-col items-center py-1 transition-opacity duration-300 ${
                      isPermission ? 'text-[#2D5A43] opacity-35' : 'text-[#18181B] opacity-75'
                    }`}
                  >
                    <span
                      className={`block w-px h-3.5 border-l ${
                        isPermission
                          ? 'border-dashed border-[#2D5A43]'
                          : 'border-solid border-[#18181B]'
                      }`}
                    />
                    <ArrowDown className="w-3.5 h-3.5 -mt-1" strokeWidth={1.75} />
                  </div>

                  {/* BELOW WATERLINE: Auto-Sizing Injunctions Box */}
                  <div
                    className={`w-full rounded-xl px-4 py-3 text-center border transition-all duration-300 ${
                      isPermission
                        ? 'bg-[#FAF9F5] border-dashed border-[#2D5A43]/45'
                        : 'bg-[#FAF9F5] border-[#18181B]/75'
                    }`}
                  >
                    <p
                      className={`font-mono text-[10px] sm:text-[10.5px] uppercase tracking-[0.15em] font-semibold leading-snug ${
                        isPermission ? 'text-[#2D5A43]' : 'text-[#18181B]'
                      }`}
                    >
                      {isPermission
                        ? 'INJUNCTIONS NAMED & RELEASED'
                        : '12 INJUNCTIONS ("DON\'T" MESSAGES) · HEAVY WEIGHTS'}
                    </p>
                    <p className="mt-1 text-[12px] sm:text-[12.5px] leading-snug text-[#71717A]">
                      {isPermission
                        ? 'Recognised as old childhood survival decisions, not fixed truth'
                        : 'Unspoken early limits pulling quietly beneath the surface'}
                    </p>
                  </div>
                </div>

                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#71717A] text-center pt-3 mt-3 border-t border-[#E4E4E7]">
                  {isPermission
                    ? 'Adult Permission steps out of the tug-of-war onto steady ground'
                    : 'Trying harder keeps you afloat briefly, until exhaustion pulls you back down'}
                </p>
              </div>

              {/* Right: Plain-English Meaning & Quick Step Navigation */}
              <div className="lg:col-span-6 bg-white/45 border border-white/80 ring-1 ring-[#18181B]/[0.05] shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_4px_16px_-6px_rgba(24,24,27,0.05)] rounded-2xl p-5 sm:p-7 flex flex-col justify-between gap-6">
                <div className="space-y-5">
                  {HOW_THEY_WORK_TOGETHER.map((item) => (
                    <div
                      key={item.index}
                      className="space-y-1.5 pb-5 last:pb-0 border-b last:border-b-0 border-[#E4E4E7]"
                    >
                      <span className="block font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#71717A] tabular-nums">
                        {item.index}
                      </span>
                      <h3 className="text-[17px] sm:text-[18.5px] font-medium tracking-tight text-[#18181B]">
                        {item.title}
                      </h3>
                      <p className="text-[14.5px] sm:text-[15px] leading-[1.7] text-[#3F3F46]">
                        {item.body}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Clear Two-Step Jump Strip */}
                <div className="pt-4 border-t border-[#E4E4E7] flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      playSoftThump('default');
                      scrollToSection(driversSectionRef);
                    }}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#18181B] hover:bg-stone-800 text-[#FAF9F5] text-xs sm:text-[13px] font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <span>Step 1: Explore the 5 Drivers</span>
                    <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      playSoftThump('default');
                      scrollToSection(injunctionsSectionRef);
                    }}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#18181B]/25 bg-white/75 hover:bg-white hover:border-[#18181B] text-[#18181B] text-xs sm:text-[13px] font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <span>Step 2: Explore the 12 Injunctions</span>
                    <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* 3. STEP 01: Self-Contained 5 Drivers Explorer (Buttons + Detail Card Directly Below) */}
          <section
            ref={driversSectionRef}
            aria-labelledby="step-drivers-heading"
            className="mt-11 sm:mt-14 pt-8 sm:pt-10 border-t border-[#E4E4E7] scroll-mt-4"
          >
            <div className="space-y-1.5 mb-5 max-w-3xl">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#71717A]">
                STEP 01 · ABOVE THE WATERLINE · KAHLER &amp; CAPERS
              </p>
              <h2
                id="step-drivers-heading"
                className="text-[22px] sm:text-[26px] font-medium tracking-tight text-[#18181B]"
              >
                The 5 Drivers (&ldquo;Do&rdquo; rules)
              </h2>
              <p className="text-[14.5px] sm:text-[15.5px] leading-[1.68] text-[#71717A]">
                Select any Driver below to see the unspoken internal rule, how it plays out in relationships, and the Adult Permission that softens it.
              </p>
            </div>

            {/* 5 Tactile Full-Width-Friendly Driver Buttons */}
            <div
              role="group"
              aria-label="Select one of the five TA Drivers"
              className="flex flex-wrap items-center gap-2 sm:gap-2.5 mb-5"
            >
              {TA_DRIVERS.map((driver) => {
                const isSelected = driver.id === selectedDriverId;
                return (
                  <button
                    key={driver.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => handleSelectDriver(driver.id)}
                    className={`min-h-[44px] px-4 py-2 rounded-full text-[13px] sm:text-[13.5px] font-medium tracking-wide transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0 border inline-flex items-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#18181B] ${
                      isSelected
                        ? 'bg-[#18181B] text-[#FAF9F5] border-[#18181B] shadow-[0_4px_12px_rgba(24,24,27,0.16)]'
                        : 'bg-white/60 text-[#3F3F46] border-white/85 ring-1 ring-[#18181B]/[0.08] hover:text-[#18181B] hover:border-[#18181B]/60 hover:bg-white/90'
                    }`}
                  >
                    <span className="font-mono text-[10.5px] opacity-70 tabular-nums">
                      {driver.index}
                    </span>
                    <span>{driver.label}</span>
                    {isSelected && <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />}
                  </button>
                );
              })}
            </div>

            {/* Driver Detail Card Directly Underneath */}
            <div
              aria-live="polite"
              className="bg-white/50 border border-white/85 ring-1 ring-[#18181B]/[0.06] shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_4px_16px_-6px_rgba(24,24,27,0.05)] rounded-2xl p-5 sm:p-8 space-y-5"
            >
              <div className="space-y-1.5 pb-4 border-b border-[#E4E4E7]">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#71717A] tabular-nums">
                  <span className="text-[#18181B] font-medium">
                    DRIVER {activeDriver.index} OF 05
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>COUNTER-INJUNCTION</span>
                </div>
                <h3 className="text-[21px] sm:text-[25px] font-semibold tracking-tight text-[#18181B] leading-snug">
                  {activeDriver.label}:{' '}
                  <span className="font-serif italic font-normal text-[#71717A]">
                    {activeDriver.shortHint}
                  </span>
                </h3>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-7">
                <div className="lg:col-span-7 space-y-4">
                  <div className="space-y-1.5">
                    <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#71717A]">
                      Internal rule
                    </p>
                    <p className="font-serif italic text-[18px] sm:text-[20px] leading-[1.55] text-[#18181B]">
                      &ldquo;{activeDriver.internalRule}&rdquo;
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#71717A]">
                      Relational cost
                    </p>
                    <p className="text-[15px] sm:text-[16px] leading-[1.7] text-[#3F3F46]">
                      {activeDriver.relationalCost}
                    </p>
                  </div>
                </div>

                {/* Adult Permission Card */}
                <div className="lg:col-span-5 p-4 sm:p-5 rounded-xl bg-[#2D5A43]/[0.055] border border-[#2D5A43]/25 flex flex-col justify-center space-y-2">
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#2D5A43] font-medium">
                    Adult permission
                  </p>
                  <p className="font-serif italic text-[17px] sm:text-[18.5px] leading-[1.6] text-[#18181B]">
                    &ldquo;{activeDriver.adultPermission}&rdquo;
                  </p>
                </div>
              </div>

              {/* Quiet Jump to Related Injunctions in Step 2 */}
              <div className="pt-4 border-t border-[#E4E4E7] flex flex-wrap items-center gap-2.5">
                <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#71717A] mr-1">
                  Often sits on top of:
                </span>
                {linkedInjunctionsForDriver.map((inj) => (
                  <button
                    key={inj.id}
                    type="button"
                    onClick={() => handleJumpToInjunction(inj.id)}
                    className="max-w-full inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-[#E4E4E7] bg-[#FAF9F5]/85 hover:bg-white hover:border-[#18181B] text-[12.5px] font-medium text-[#18181B] transition-colors cursor-pointer whitespace-normal text-left leading-snug focus:outline-none focus-visible:ring-2 focus-visible:ring-[#18181B]"
                  >
                    <Anchor className="w-3 h-3 text-[#71717A] shrink-0" aria-hidden="true" />
                    <span>{inj.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </section>

          {/* 4. STEP 02: Self-Contained 12 Injunctions Explorer (Wrapped Full-Title Buttons + Detail Card Directly Below) */}
          <section
            ref={injunctionsSectionRef}
            aria-labelledby="step-injunctions-heading"
            className="mt-11 sm:mt-14 pt-8 sm:pt-10 border-t border-[#E4E4E7] scroll-mt-4"
          >
            <div className="space-y-1.5 mb-5 max-w-3xl">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#71717A]">
                STEP 02 · BELOW THE SURFACE · BOB &amp; MARY GOULDING
              </p>
              <h2
                id="step-injunctions-heading"
                className="text-[22px] sm:text-[26px] font-medium tracking-tight text-[#18181B]"
              >
                The 12 Classic Injunctions (&ldquo;Don&apos;t&rdquo; messages)
              </h2>
              <p className="text-[14.5px] sm:text-[15.5px] leading-[1.68] text-[#71717A]">
                Absorbed mostly non-verbally during childhood, injunctions are unspoken limits we adopted to stay safe. Select any Injunction below to read what it means and the Adult Permission that answers it.
              </p>
            </div>

            {/* Clean Wrapped Full-Title Buttons (Auto-Sized, Zero Clipping or Truncation) */}
            <div
              role="group"
              aria-label="Select one of the twelve Goulding Injunctions"
              className="flex flex-wrap items-center gap-2 sm:gap-2.5 mb-5"
            >
              {TA_INJUNCTIONS.map((injunction) => {
                const isSelected = injunction.id === selectedInjunctionId;
                return (
                  <button
                    key={injunction.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => handleSelectInjunction(injunction.id)}
                    className={`max-w-full min-h-[44px] px-4 py-2 rounded-full text-[13px] sm:text-[13.5px] font-medium tracking-wide transition-all duration-150 cursor-pointer border inline-flex items-center gap-2 text-left whitespace-normal focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#18181B] ${
                      isSelected
                        ? 'bg-[#18181B] text-[#FAF9F5] border-[#18181B] shadow-[0_4px_12px_rgba(24,24,27,0.16)]'
                        : 'bg-white/60 text-[#3F3F46] border-white/85 ring-1 ring-[#18181B]/[0.08] hover:text-[#18181B] hover:border-[#18181B]/60 hover:bg-white/90'
                    }`}
                  >
                    <span className="font-mono text-[10.5px] opacity-70 tabular-nums shrink-0">
                      {injunction.index}
                    </span>
                    <span className="leading-snug">{injunction.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Injunction Detail Card Directly Underneath */}
            <div
              aria-live="polite"
              className="bg-white/50 border border-white/85 ring-1 ring-[#18181B]/[0.06] shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_4px_16px_-6px_rgba(24,24,27,0.05)] rounded-2xl p-5 sm:p-8 space-y-5"
            >
              <div className="space-y-1.5 pb-4 border-b border-[#E4E4E7]">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#71717A] tabular-nums">
                  <span className="text-[#18181B] font-medium">
                    INJUNCTION {activeInjunction.index} OF 12
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>EARLY &ldquo;DON&apos;T&rdquo; MESSAGE</span>
                </div>
                <h3 className="text-[21px] sm:text-[25px] font-semibold tracking-tight text-[#18181B] leading-snug">
                  {activeInjunction.label}:{' '}
                  <span className="font-serif italic font-normal text-[#71717A]">
                    {activeInjunction.subtitle}
                  </span>
                </h3>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-7">
                <div className="lg:col-span-7 space-y-4">
                  <div className="space-y-1.5">
                    <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#71717A]">
                      The unspoken early message
                    </p>
                    <p className="text-[15px] sm:text-[16px] leading-[1.7] text-[#18181B]">
                      {activeInjunction.unspokenMessage}
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#71717A]">
                      How it shows up in adult life
                    </p>
                    <p className="text-[15px] sm:text-[16px] leading-[1.7] text-[#3F3F46]">
                      {activeInjunction.adultImpact}
                    </p>
                  </div>
                </div>

                {/* Adult Permission & Redecision Card */}
                <div className="lg:col-span-5 p-4 sm:p-5 rounded-xl bg-[#2D5A43]/[0.055] border border-[#2D5A43]/25 flex flex-col justify-center space-y-2">
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#2D5A43] font-medium">
                    Adult permission &amp; redecision
                  </p>
                  <p className="font-serif italic text-[17px] sm:text-[18.5px] leading-[1.6] text-[#18181B]">
                    &ldquo;{activeInjunction.adultPermission}&rdquo;
                  </p>
                </div>
              </div>

              {/* Quiet Jump to Related Drivers in Step 1 */}
              <div className="pt-4 border-t border-[#E4E4E7] flex flex-wrap items-center gap-2.5">
                <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#71717A] mr-1">
                  Drivers often used to stay afloat:
                </span>
                {linkedDriversForInjunction.map((drv) => (
                  <button
                    key={drv.id}
                    type="button"
                    onClick={() => handleJumpToDriver(drv.id)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#E4E4E7] bg-[#FAF9F5]/85 hover:bg-white hover:border-[#18181B] text-[12.5px] font-medium text-[#18181B] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#18181B]"
                  >
                    <Waves className="w-3 h-3 text-[#71717A]" aria-hidden="true" />
                    <span>{drv.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </section>

          {/* Interactive Driver Pressure to Adult Permission Lab */}
          <LifeScriptsInteractiveLab />

          {/* Quiet Client Reflection Prompt */}
          <section
            aria-label="Personal reflection prompt"
            className="mt-10 sm:mt-12 p-5 sm:p-6 rounded-2xl bg-[#FAF9F5] border border-stone-200/90 max-w-3xl space-y-1.5"
          >
            <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#2D5A43] font-medium">
              SOMETHING TO BRING INTO THE ROOM
            </p>
            <p className="font-serif italic text-[18px] sm:text-[20px] leading-[1.55] text-[#18181B]">
              Which of the five drivers works you the hardest right now, and what happens in your body if you imagine easing off it for ten minutes?
            </p>
          </section>

          {/* 5. Low-Pressure Closing Note & Cross-Links */}
          <section
            aria-label="Closing note and initial chat"
            className="mt-11 sm:mt-14 pt-8 border-t border-[#E4E4E7] max-w-3xl space-y-4"
          >
            <p className="text-[15px] sm:text-[16px] leading-[1.7] text-[#71717A]">
              Noticing which rules keep you exhausted is already the first step off autopilot. If you would like steady, Adult-to-Adult space to untangle these patterns in your own life, you can read through{' '}
              <a
                href="/fees/"
                onClick={(e) => {
                  if (onGoToFees && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                    e.preventDefault();
                    playSoftThump('default');
                    onGoToFees();
                  }
                }}
                className="text-[#18181B] border-b border-[#18181B]/45 hover:border-[#2D5A43] hover:text-[#2D5A43] transition-colors"
              >
                fees and practicalities
              </a>{' '}
              or arrange a{' '}
              <a
                href="/contact/"
                onClick={(e) => {
                  if (onGoToContact && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                    e.preventDefault();
                    playSoftThump('bright');
                    onGoToContact();
                  }
                }}
                className="text-[#18181B] border-b border-[#18181B]/45 hover:border-[#2D5A43] hover:text-[#2D5A43] transition-colors"
              >
                free initial consultation
              </a>{' '}
              in Willerby or online.
            </p>

            <div className="flex flex-wrap items-center gap-6">
              {onGoToContact && (
                <a
                  href="/contact/"
                  onClick={(e) => {
                    if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                      e.preventDefault();
                      playSoftThump('bright');
                      onGoToContact();
                    }
                  }}
                  className="inline-flex items-center gap-2 text-[14px] sm:text-[15px] font-medium text-[#18181B] hover:text-[#2D5A43] border-b border-[#18181B] hover:border-[#2D5A43] pb-0.5 transition-colors cursor-pointer group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#18181B]"
                >
                  <span>Book a free initial consultation</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </a>
              )}

              {onGoToFees && (
                <a
                  href="/fees/"
                  onClick={(e) => {
                    if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                      e.preventDefault();
                      playSoftThump('default');
                      onGoToFees();
                    }
                  }}
                  className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#71717A] hover:text-[#18181B] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#18181B]"
                >
                  <span>View fees (£30)</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              )}

              {onGoToPacModel && (
                <button
                  type="button"
                  onClick={() => {
                    playSoftThump('default');
                    onGoToPacModel();
                  }}
                  className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#71717A] hover:text-[#18181B] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#18181B]"
                >
                  <span>Explore The PAC Model</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>
              )}

              {onGoToDramaTriangle && (
                <button
                  type="button"
                  onClick={() => {
                    playSoftThump('default');
                    onGoToDramaTriangle();
                  }}
                  className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#71717A] hover:text-[#18181B] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#18181B]"
                >
                  <span>Explore The Drama Triangle</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default LifeScriptsPage;
