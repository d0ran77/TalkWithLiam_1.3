import React, { useState, useEffect, useRef } from 'react';
import { motion, useReducedMotion, AnimatePresence } from 'motion/react';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
  RotateCcw,
  ArrowUpRight,
} from 'lucide-react';
import { playSoftThump } from '../utils/sound.ts';
import {
  TRIAL_PHILOSOPHY_INTRO,
  RELATIONSHIP_SCENARIOS,
  DISCONNECTION_LOOP_STAGES,
  MEN_RELATIONSHIP_EXPERIENCES,
  EgoStateKey,
  StickPosture,
  ScenarioId,
} from '../data/trialPacDialogues.ts';

export interface TrialPacDialoguePageProps {
  onBackToSite: () => void;
  onGoToContact?: () => void;
}

type LoopMode = 'stuck' | 'adult';

const CIRCLE_Y: Record<EgoStateKey, number> = {
  P: 76,
  A: 128,
  C: 180,
};

interface LimbGeometry {
  leftArm: string;
  rightArm: string;
  leftLeg: string;
  rightLeg: string;
  leanDeg: number;
}

function getPartnerLimbs(posture: StickPosture): LimbGeometry {
  // Partner stands on left (cx = 148), facing right
  switch (posture) {
    case 'critical-parent':
      return {
        leftArm: 'M 124 126 Q 108 138 118 154',
        rightArm: 'M 172 122 Q 198 112 222 104',
        leftLeg: 'M 138 202 L 122 252',
        rightLeg: 'M 158 202 L 174 252',
        leanDeg: 2.8,
      };
    case 'adapted-child':
      return {
        leftArm: 'M 124 128 Q 112 146 130 156',
        rightArm: 'M 172 128 Q 182 146 164 156',
        leftLeg: 'M 140 203 L 134 252',
        rightLeg: 'M 156 203 L 162 252',
        leanDeg: -2.2,
      };
    case 'withdrawn':
      return {
        leftArm: 'M 124 128 Q 114 148 136 154',
        rightArm: 'M 172 128 Q 160 148 142 152',
        leftLeg: 'M 140 203 L 135 252',
        rightLeg: 'M 156 203 L 160 252',
        leanDeg: -3.4,
      };
    case 'projected-guard':
      return {
        leftArm: 'M 124 128 Q 114 144 126 156',
        rightArm: 'M 172 126 Q 192 124 196 108',
        leftLeg: 'M 139 203 L 128 252',
        rightLeg: 'M 157 203 L 168 252',
        leanDeg: -1.8,
      };
    case 'distant':
      return {
        leftArm: 'M 124 128 Q 116 152 120 174',
        rightArm: 'M 172 128 Q 180 152 176 174',
        leftLeg: 'M 140 203 L 136 252',
        rightLeg: 'M 156 203 L 160 252',
        leanDeg: -1.2,
      };
    case 'warm-presence':
      return {
        leftArm: 'M 124 126 Q 110 146 122 166',
        rightArm: 'M 172 126 Q 194 136 208 128',
        leftLeg: 'M 139 203 L 130 252',
        rightLeg: 'M 157 203 L 168 252',
        leanDeg: 1.4,
      };
    case 'adult-open':
    default:
      return {
        leftArm: 'M 124 126 Q 112 146 122 168',
        rightArm: 'M 172 126 Q 192 140 204 134',
        leftLeg: 'M 139 203 L 130 252',
        rightLeg: 'M 157 203 L 166 252',
        leanDeg: 0,
      };
  }
}

function getSelfLimbs(posture: StickPosture): LimbGeometry {
  // You stand on right (cx = 492), facing left
  switch (posture) {
    case 'critical-parent':
      return {
        leftArm: 'M 468 122 Q 442 112 418 104',
        rightArm: 'M 516 126 Q 532 138 522 154',
        leftLeg: 'M 482 202 L 466 252',
        rightLeg: 'M 502 202 L 518 252',
        leanDeg: -2.8,
      };
    case 'adapted-child':
      return {
        leftArm: 'M 468 128 Q 458 146 476 156',
        rightArm: 'M 516 128 Q 528 146 510 156',
        leftLeg: 'M 484 203 L 478 252',
        rightLeg: 'M 500 203 L 506 252',
        leanDeg: 2.2,
      };
    case 'withdrawn':
      return {
        leftArm: 'M 468 128 Q 480 148 498 152',
        rightArm: 'M 516 128 Q 526 148 504 154',
        leftLeg: 'M 484 203 L 480 252',
        rightLeg: 'M 500 203 L 505 252',
        leanDeg: 3.4,
      };
    case 'projected-guard':
      return {
        leftArm: 'M 468 126 Q 448 124 444 108',
        rightArm: 'M 516 128 Q 526 144 514 156',
        leftLeg: 'M 483 203 L 472 252',
        rightLeg: 'M 501 203 L 512 252',
        leanDeg: 1.8,
      };
    case 'distant':
      return {
        leftArm: 'M 468 128 Q 460 152 464 174',
        rightArm: 'M 516 128 Q 524 152 520 174',
        leftLeg: 'M 484 203 L 480 252',
        rightLeg: 'M 500 203 L 504 252',
        leanDeg: 1.2,
      };
    case 'warm-presence':
      return {
        leftArm: 'M 468 126 Q 446 136 432 128',
        rightArm: 'M 516 126 Q 530 146 518 166',
        leftLeg: 'M 483 203 L 472 252',
        rightLeg: 'M 501 203 L 510 252',
        leanDeg: -1.4,
      };
    case 'adult-open':
    default:
      return {
        leftArm: 'M 468 126 Q 448 140 436 134',
        rightArm: 'M 516 126 Q 528 146 518 168',
        leftLeg: 'M 483 203 L 474 252',
        rightLeg: 'M 501 203 L 510 252',
        leanDeg: 0,
      };
  }
}

export const TrialPacDialoguePage: React.FC<TrialPacDialoguePageProps> = ({
  onBackToSite,
  onGoToContact,
}) => {
  const [activeScenarioId, setActiveScenarioId] = useState<ScenarioId>('defensiveness');
  const [loopMode, setLoopMode] = useState<LoopMode>('stuck');
  const [turnIndex, setTurnIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const stageSectionRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const scenario =
    RELATIONSHIP_SCENARIOS.find((s) => s.id === activeScenarioId) ?? RELATIONSHIP_SCENARIOS[0];
  const turns = loopMode === 'adult' ? scenario.adultShift : scenario.stuckLoop;
  const activeTurn = turns[turnIndex] ?? turns[0];
  const previousTurn = turnIndex > 0 ? turns[turnIndex - 1] : null;
  const isAdultMode = loopMode === 'adult';

  // Auto-advance turns cleanly when playing
  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setTimeout(() => {
      if (turnIndex < turns.length - 1) {
        setTurnIndex((prev) => prev + 1);
      } else {
        setIsPlaying(false);
      }
    }, 3600);
    return () => window.clearTimeout(timer);
  }, [isPlaying, turnIndex, turns.length]);

  const handleSelectScenario = (nextId: ScenarioId) => {
    playSoftThump('default');
    setActiveScenarioId(nextId);
    setTurnIndex(0);
    setIsPlaying(false);
  };

  const handleSwitchMode = (nextMode: LoopMode) => {
    if (nextMode === loopMode) return;
    playSoftThump(nextMode === 'adult' ? 'bright' : 'default');
    setLoopMode(nextMode);
    setTurnIndex(0);
    setIsPlaying(false);
  };

  const handlePrevTurn = () => {
    if (turnIndex === 0) return;
    playSoftThump('default');
    setIsPlaying(false);
    setTurnIndex((prev) => Math.max(0, prev - 1));
  };

  const handleNextTurn = () => {
    if (turnIndex >= turns.length - 1) return;
    playSoftThump('default');
    setIsPlaying(false);
    setTurnIndex((prev) => Math.min(turns.length - 1, prev + 1));
  };

  const handleTogglePlay = () => {
    playSoftThump('default');
    if (isPlaying) {
      setIsPlaying(false);
      return;
    }
    if (turnIndex >= turns.length - 1) {
      setTurnIndex(0);
    }
    setIsPlaying(true);
  };

  const handleJumpToScenario = (id: ScenarioId) => {
    playSoftThump('default');
    setActiveScenarioId(id);
    setLoopMode('stuck');
    setTurnIndex(0);
    setIsPlaying(false);
    stageSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  // Compute exact coordinates for active and ghosted transaction vectors
  const getArrowCoords = (
    speaker: 'partner' | 'self',
    fromState: EgoStateKey,
    toState: EgoStateKey
  ) => {
    const startX = speaker === 'partner' ? 182 : 458;
    const endX = speaker === 'partner' ? 458 : 182;
    const startY = CIRCLE_Y[fromState];
    const endY = CIRCLE_Y[toState];
    return { startX, startY, endX, endY };
  };

  const activeArrow = getArrowCoords(
    activeTurn.speaker,
    activeTurn.fromState,
    activeTurn.listenerTriggeredState
  );
  const ghostArrow = previousTurn
    ? getArrowCoords(
        previousTurn.speaker,
        previousTurn.fromState,
        previousTurn.listenerTriggeredState
      )
    : null;

  const partnerActiveState: EgoStateKey =
    activeTurn.speaker === 'partner'
      ? activeTurn.fromState
      : activeTurn.listenerTriggeredState;
  const selfActiveState: EgoStateKey =
    activeTurn.speaker === 'self'
      ? activeTurn.fromState
      : activeTurn.listenerTriggeredState;

  const partnerIsSpeaking = activeTurn.speaker === 'partner';
  const selfIsSpeaking = activeTurn.speaker === 'self';

  const partnerLimbs = getPartnerLimbs(activeTurn.partnerPosture);
  const selfLimbs = getSelfLimbs(activeTurn.selfPosture);

  const accentStroke = isAdultMode ? '#2D5A43' : '#18181B';
  const vectorAccent =
    activeTurn.transactionType === 'adult-to-adult'
      ? '#2D5A43'
      : activeTurn.transactionType === 'crossed'
        ? '#B45309'
        : '#18181B';

  const renderStickFigure = (side: 'partner' | 'self') => {
    const cx = side === 'partner' ? 148 : 492;
    const limbs = side === 'partner' ? partnerLimbs : selfLimbs;
    const isSpeaker = side === 'partner' ? partnerIsSpeaking : selfIsSpeaking;
    const activeCircle = side === 'partner' ? partnerActiveState : selfActiveState;
    const egoStates: EgoStateKey[] = ['P', 'A', 'C'];
    const figureStroke = isAdultMode ? '#2D5A43' : '#18181B';

    return (
      <motion.g
        initial={false}
        style={{ originX: `${cx}px`, originY: '205px' }}
        animate={{ rotate: prefersReducedMotion ? 0 : limbs.leanDeg }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* Ground shadow anchor */}
        <ellipse
          cx={cx}
          cy="254"
          rx="34"
          ry="4.5"
          fill={isAdultMode ? '#2D5A43' : '#18181B'}
          fillOpacity="0.08"
        />

        {/* Expressive Arms */}
        <motion.path
          d={limbs.leftArm}
          fill="none"
          stroke={figureStroke}
          strokeWidth="2.1"
          strokeLinecap="round"
          animate={{ d: limbs.leftArm }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        />
        <motion.path
          d={limbs.rightArm}
          fill="none"
          stroke={figureStroke}
          strokeWidth="2.1"
          strokeLinecap="round"
          animate={{ d: limbs.rightArm }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        />

        {/* Expressive Legs */}
        <motion.path
          d={limbs.leftLeg}
          fill="none"
          stroke={figureStroke}
          strokeWidth="2.1"
          strokeLinecap="round"
          animate={{ d: limbs.leftLeg }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        />
        <motion.path
          d={limbs.rightLeg}
          fill="none"
          stroke={figureStroke}
          strokeWidth="2.1"
          strokeLinecap="round"
          animate={{ d: limbs.rightLeg }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        />

        {/* Stacked P, A, C Circles forming the figure's body */}
        {egoStates.map((stateKey) => {
          const cy = CIRCLE_Y[stateKey];
          const isLit = activeCircle === stateKey;
          const isPrimarySpeakerCircle = isLit && isSpeaker;
          const isTriggeredListenerCircle = isLit && !isSpeaker;

          const circleFill = isPrimarySpeakerCircle
            ? isAdultMode
              ? '#2D5A43'
              : '#18181B'
            : isTriggeredListenerCircle
              ? isAdultMode
                ? '#E7F1EC'
                : '#F2EDE4'
              : '#FAF9F5';

          const circleStrokeColor = isLit
            ? isAdultMode
              ? '#2D5A43'
              : activeTurn.transactionType === 'crossed' && isTriggeredListenerCircle
                ? '#B45309'
                : '#18181B'
            : '#A1A1AA';

          const textFill = isPrimarySpeakerCircle
            ? '#FAF9F5'
            : isTriggeredListenerCircle
              ? isAdultMode
                ? '#2D5A43'
                : '#18181B'
              : '#71717A';

          return (
            <g key={`${side}-${stateKey}`}>
              {/* Gentle breathing activation ring on active ego state */}
              {isLit && (
                <motion.circle
                  cx={cx}
                  cy={cy}
                  r="31"
                  fill="none"
                  stroke={circleStrokeColor}
                  strokeWidth={isPrimarySpeakerCircle ? '1.4' : '1.15'}
                  strokeDasharray={isTriggeredListenerCircle ? '3 3' : 'none'}
                  style={{ originX: `${cx}px`, originY: `${cy}px` }}
                  animate={
                    prefersReducedMotion
                      ? { opacity: 0.45, scale: 1 }
                      : {
                          opacity: isPrimarySpeakerCircle ? [0.45, 0.14, 0.45] : [0.55, 0.25, 0.55],
                          scale: isPrimarySpeakerCircle ? [0.98, 1.07, 0.98] : [0.99, 1.04, 0.99],
                        }
                  }
                  transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
                />
              )}

              <circle
                cx={cx}
                cy={cy}
                r="24"
                fill={circleFill}
                stroke={circleStrokeColor}
                strokeWidth={isLit ? '2.2' : '1.6'}
                style={{ transition: 'all 260ms ease' }}
              />

              <text
                x={cx}
                y={cy + 5.5}
                textAnchor="middle"
                fill={textFill}
                className="font-mono text-[15px] font-semibold select-none"
                style={{ transition: 'fill 260ms ease' }}
              >
                {stateKey}
              </text>
            </g>
          );
        })}

        {/* Quiet Figure Caption underneath feet */}
        <text
          x={cx}
          y="273"
          textAnchor="middle"
          fill={isSpeaker ? accentStroke : '#71717A'}
          className="font-mono text-[10.5px] uppercase tracking-[0.16em] font-medium"
        >
          {side === 'partner' ? 'PARTNER' : 'YOU'}
        </text>
      </motion.g>
    );
  };

  return (
    <div
      id="trial-pac-dialogue-page"
      className="w-full flex-1 h-full min-h-0 flex flex-col relative overflow-hidden bg-[#FAF9F5] text-[#18181B] select-text font-sans"
    >
      {/* Clean Private Trial Top Bar (3-zone restraint, zero clutter) */}
      <header className="shrink-0 border-b border-[#E4E4E7] bg-[#FAF9F5]/95 backdrop-blur-md px-4 sm:px-8 py-3 flex items-center justify-between gap-4 z-20">
        <button
          type="button"
          onClick={() => {
            playSoftThump('default');
            onBackToSite();
          }}
          className="inline-flex items-center gap-2 text-xs sm:text-[13px] font-medium text-[#3F3F46] hover:text-[#18181B] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#18181B] rounded-lg px-2 py-1.5 -ml-2"
        >
          <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Return to Talk with Liam</span>
        </button>

        <div className="hidden sm:flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#71717A] whitespace-nowrap">
          <span>Private Trial</span>
          <span aria-hidden="true">·</span>
          <span>Unlisted Draft</span>
        </div>

        {onGoToContact ? (
          <button
            type="button"
            onClick={() => {
              playSoftThump('bright');
              onGoToContact();
            }}
            className="text-xs sm:text-[13px] font-medium text-[#18181B] hover:text-[#2D5A43] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#18181B] rounded-lg px-2 py-1.5"
          >
            Contact
          </button>
        ) : (
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#71717A]">
            PAC Lab
          </span>
        )}
      </header>

      {/* Scrollable Main Content */}
      <div className="flex-1 w-full min-h-0 overflow-y-auto custom-scrollbar">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 lg:px-10 pt-7 sm:pt-10 pb-24">
          {/* 1. Editorial Header */}
          <div className="max-w-3xl space-y-3">
            <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#71717A]">
              {TRIAL_PHILOSOPHY_INTRO.kicker}
            </p>
            <h1 className="text-[28px] sm:text-[38px] lg:text-[44px] font-medium tracking-tight leading-[1.1] text-[#18181B] text-balance">
              {TRIAL_PHILOSOPHY_INTRO.title}
            </h1>
            <p className="text-[16px] sm:text-[18.5px] leading-[1.55] text-[#71717A] max-w-[62ch]">
              {TRIAL_PHILOSOPHY_INTRO.subtitle}
            </p>
            <div className="pt-2 space-y-3 text-[15px] sm:text-[16px] leading-[1.7] text-[#3F3F46] max-w-[65ch]">
              {TRIAL_PHILOSOPHY_INTRO.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          </div>

          {/* 2. Interactive PAC Stick-Figure Dialogue Lab */}
          <section
            ref={stageSectionRef}
            aria-labelledby="pac-dialogue-stage-heading"
            className="mt-9 sm:mt-11 pt-7 sm:pt-8 border-t border-[#E4E4E7] scroll-mt-4"
          >
            {/* Scenario Selector + Stuck / Adult Toggle Row */}
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-5">
              <div className="space-y-1">
                <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#71717A]">
                  INTERACTIVE CONVERSATION LAB · SELECT A SCENARIO
                </p>
                <h2
                  id="pac-dialogue-stage-heading"
                  className="text-[20px] sm:text-[25px] font-medium tracking-tight text-[#18181B]"
                >
                  {scenario.index}. {scenario.title}{' '}
                  <span className="font-serif italic font-normal text-[#71717A] text-[18px] sm:text-[21px]">
                    {scenario.hookQuote}
                  </span>
                </h2>
              </div>

              {/* Stuck Loop vs Adult Shift Toggle */}
              <div
                role="tablist"
                aria-label="Compare Stuck Loop and Adult Shift"
                className="inline-flex items-center p-1 rounded-full bg-white/70 border border-[#E4E4E7] self-start lg:self-auto shrink-0"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={!isAdultMode}
                  onClick={() => handleSwitchMode('stuck')}
                  className={`min-h-[38px] px-4 py-1.5 rounded-full text-xs sm:text-[13px] font-medium transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#18181B] ${
                    !isAdultMode
                      ? 'bg-[#18181B] text-[#FAF9F5] shadow-[0_2px_8px_rgba(24,24,27,0.16)]'
                      : 'text-[#71717A] hover:text-[#18181B]'
                  }`}
                >
                  Stuck Loop
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={isAdultMode}
                  onClick={() => handleSwitchMode('adult')}
                  className={`min-h-[38px] px-4 py-1.5 rounded-full text-xs sm:text-[13px] font-medium transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D5A43] ${
                    isAdultMode
                      ? 'bg-[#2D5A43] text-[#FAF9F5] shadow-[0_2px_10px_rgba(45,90,67,0.22)]'
                      : 'text-[#71717A] hover:text-[#2D5A43]'
                  }`}
                >
                  Adult Shift
                </button>
              </div>
            </div>

            {/* 4 Scenario Selector Tabs */}
            <div
              role="group"
              aria-label="Choose a relationship scenario"
              className="flex flex-wrap items-center gap-2 mb-6"
            >
              {RELATIONSHIP_SCENARIOS.map((item) => {
                const isSelected = item.id === activeScenarioId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => handleSelectScenario(item.id)}
                    className={`min-h-[44px] px-4 py-2 rounded-full text-[13px] font-medium transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0 border inline-flex items-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#18181B] ${
                      isSelected
                        ? 'bg-[#18181B] text-[#FAF9F5] border-[#18181B] shadow-[0_4px_12px_rgba(24,24,27,0.14)]'
                        : 'bg-white/75 text-[#3F3F46] border-[#E4E4E7] hover:border-[#18181B]/60 hover:text-[#18181B]'
                    }`}
                  >
                    <span className="font-mono text-[10.5px] opacity-70 tabular-nums">
                      {item.index}
                    </span>
                    <span>{item.shortLabel}</span>
                  </button>
                );
              })}
            </div>

            {/* Main Interactive Stage Card (Single Elevation) */}
            <div
              className={`rounded-2xl border bg-white/65 p-4 sm:p-6 lg:p-8 transition-colors duration-300 ${
                isAdultMode ? 'border-[#2D5A43]/35' : 'border-[#E4E4E7]'
              }`}
            >
              {/* Stage Top Unboxed Metadata Strip */}
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#E4E4E7]">
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[10.5px] uppercase tracking-[0.16em] tabular-nums">
                  <span
                    className={`font-semibold ${
                      isAdultMode
                        ? 'text-[#2D5A43]'
                        : activeTurn.transactionType === 'crossed'
                          ? 'text-[#B45309]'
                          : 'text-[#18181B]'
                    }`}
                  >
                    {activeTurn.transactionLabel}
                  </span>
                  <span aria-hidden="true" className="text-[#A1A1AA]">
                    ·
                  </span>
                  <span className="text-[#71717A]">
                    Turn 0{activeTurn.turnNumber} of 0{turns.length}
                  </span>
                </div>

                <span className="text-[12.5px] text-[#71717A]">
                  {isAdultMode ? scenario.adultShiftSummary : scenario.stuckSummary}
                </span>
              </div>

              {/* Auto-Sizing HTML Speech Cards Above Both Figures (Zero Overflow) */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-5 mt-5">
                {/* Partner Speech / Internal Card */}
                <div
                  className={`rounded-xl p-4 border transition-all duration-200 ${
                    partnerIsSpeaking
                      ? isAdultMode
                        ? 'bg-[#2D5A43]/[0.06] border-[#2D5A43]/40'
                        : 'bg-[#FAF9F5] border-[#18181B]/65'
                      : 'bg-[#FAF9F5]/60 border-[#E4E4E7]'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-1.5 mb-2">
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] font-semibold text-[#18181B]">
                      Partner · {partnerIsSpeaking ? 'Speaking' : 'Listening'}
                    </span>
                    <span
                      className={`font-mono text-[10px] uppercase tracking-[0.12em] ${
                        isAdultMode ? 'text-[#2D5A43]' : 'text-[#71717A]'
                      }`}
                    >
                      {partnerActiveState} ·{' '}
                      {partnerIsSpeaking
                        ? activeTurn.speakerStateName
                        : activeTurn.listenerStateName}
                    </span>
                  </div>
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={`${activeScenarioId}-${loopMode}-${turnIndex}-partner`}
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.18 }}
                    >
                      {partnerIsSpeaking ? (
                        <p className="font-serif italic text-[16.5px] sm:text-[18px] leading-[1.55] text-[#18181B]">
                          &ldquo;{activeTurn.spokenLine}&rdquo;
                        </p>
                      ) : (
                        <p className="text-[13.5px] sm:text-[14px] leading-[1.6] text-[#71717A]">
                          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#71717A] mr-1.5">
                            Inside:
                          </span>
                          <span className="italic">&ldquo;{activeTurn.listenerInternalNote}&rdquo;</span>
                        </p>
                      )}
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Self ("You") Speech / Internal Card */}
                <div
                  className={`rounded-xl p-4 border transition-all duration-200 ${
                    selfIsSpeaking
                      ? isAdultMode
                        ? 'bg-[#2D5A43]/[0.06] border-[#2D5A43]/40'
                        : 'bg-[#FAF9F5] border-[#18181B]/65'
                      : 'bg-[#FAF9F5]/60 border-[#E4E4E7]'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-1.5 mb-2">
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] font-semibold text-[#18181B]">
                      You · {selfIsSpeaking ? 'Speaking' : 'Listening'}
                    </span>
                    <span
                      className={`font-mono text-[10px] uppercase tracking-[0.12em] ${
                        isAdultMode ? 'text-[#2D5A43]' : 'text-[#71717A]'
                      }`}
                    >
                      {selfActiveState} ·{' '}
                      {selfIsSpeaking
                        ? activeTurn.speakerStateName
                        : activeTurn.listenerStateName}
                    </span>
                  </div>
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={`${activeScenarioId}-${loopMode}-${turnIndex}-self`}
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.18 }}
                    >
                      {selfIsSpeaking ? (
                        <p className="font-serif italic text-[16.5px] sm:text-[18px] leading-[1.55] text-[#18181B]">
                          &ldquo;{activeTurn.spokenLine}&rdquo;
                        </p>
                      ) : (
                        <p className="text-[13.5px] sm:text-[14px] leading-[1.6] text-[#71717A]">
                          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#71717A] mr-1.5">
                            Inside:
                          </span>
                          <span className="italic">&ldquo;{activeTurn.listenerInternalNote}&rdquo;</span>
                        </p>
                      )}
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>

              {/* Animated Two-Figure PAC SVG Canvas */}
              <div
                className={`mt-5 rounded-xl border overflow-hidden select-none transition-colors duration-300 ${
                  isAdultMode
                    ? 'bg-[#FAF9F5] border-[#2D5A43]/25'
                    : 'bg-[#FAF9F5] border-[#E4E4E7]'
                }`}
              >
                <svg
                  viewBox="0 0 640 284"
                  className="w-full h-auto block"
                  role="img"
                  aria-label={`Two PAC stick figures showing ${scenario.title} in ${isAdultMode ? 'Adult Shift' : 'Stuck Loop'} mode, turn ${activeTurn.turnNumber}: ${activeTurn.transactionLabel}`}
                >
                  <defs>
                    <marker
                      id="pac-arrow-active"
                      viewBox="0 0 10 10"
                      refX="8.5"
                      refY="5"
                      markerWidth="6.5"
                      markerHeight="6.5"
                      orient="auto-start-reverse"
                    >
                      <path d="M 1 1.5 L 9 5 L 1 8.5 z" fill={vectorAccent} />
                    </marker>
                    <marker
                      id="pac-arrow-ghost"
                      viewBox="0 0 10 10"
                      refX="8.5"
                      refY="5"
                      markerWidth="5.5"
                      markerHeight="5.5"
                      orient="auto-start-reverse"
                    >
                      <path d="M 1 1.5 L 9 5 L 1 8.5 z" fill="#A1A1AA" />
                    </marker>
                  </defs>

                  {/* Quiet Horizontal Ego-State Guide Lines (P, A, C bands) */}
                  {(['P', 'A', 'C'] as EgoStateKey[]).map((key) => (
                    <g key={`guide-${key}`}>
                      <line
                        x1="28"
                        y1={CIRCLE_Y[key]}
                        x2="612"
                        y2={CIRCLE_Y[key]}
                        stroke="#E4E4E7"
                        strokeWidth="1"
                        strokeDasharray="2 6"
                      />
                      <text
                        x="26"
                        y={CIRCLE_Y[key] - 7}
                        fill="#A1A1AA"
                        className="font-mono text-[9px] uppercase tracking-[0.14em]"
                      >
                        {key === 'P' ? 'PARENT' : key === 'A' ? 'ADULT' : 'CHILD'}
                      </text>
                    </g>
                  ))}

                  {/* Subtle Floor Line */}
                  <line
                    x1="48"
                    y1="254"
                    x2="592"
                    y2="254"
                    stroke={isAdultMode ? '#2D5A43' : '#D4D4D8'}
                    strokeOpacity={isAdultMode ? '0.35' : '0.7'}
                    strokeWidth="1.25"
                    strokeLinecap="round"
                  />

                  {/* Previous Turn Ghost Vector (Makes Crossed Transactions Immediately Visible) */}
                  {ghostArrow && (
                    <line
                      x1={ghostArrow.startX}
                      y1={ghostArrow.startY}
                      x2={ghostArrow.endX}
                      y2={ghostArrow.endY}
                      stroke="#A1A1AA"
                      strokeOpacity="0.45"
                      strokeWidth="1.5"
                      strokeDasharray="4 4"
                      markerEnd="url(#pac-arrow-ghost)"
                    />
                  )}

                  {/* Active Transaction Vector */}
                  <motion.line
                    key={`vec-${activeScenarioId}-${loopMode}-${turnIndex}`}
                    x1={activeArrow.startX}
                    y1={activeArrow.startY}
                    x2={activeArrow.endX}
                    y2={activeArrow.endY}
                    stroke={vectorAccent}
                    strokeWidth="2.3"
                    strokeLinecap="round"
                    markerEnd="url(#pac-arrow-active)"
                    initial={prefersReducedMotion ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0.4 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  />

                  {/* Animated Signal Pulse Travelling Along the Active Transaction Vector */}
                  {!prefersReducedMotion && (
                    <motion.circle
                      key={`pulse-${activeScenarioId}-${loopMode}-${turnIndex}`}
                      r="4"
                      fill={vectorAccent}
                      initial={{ cx: activeArrow.startX, cy: activeArrow.startY, opacity: 0 }}
                      animate={{
                        cx: [activeArrow.startX, activeArrow.endX],
                        cy: [activeArrow.startY, activeArrow.endY],
                        opacity: [0, 0.9, 0.9, 0],
                      }}
                      transition={{
                        duration: 1.65,
                        repeat: Infinity,
                        repeatDelay: 0.9,
                        ease: 'easeInOut',
                      }}
                    />
                  )}

                  {/* Left Stick Figure: Partner */}
                  {renderStickFigure('partner')}

                  {/* Right Stick Figure: You */}
                  {renderStickFigure('self')}
                </svg>
              </div>

              {/* Playback Controls + Turn Scrubber */}
              <div className="mt-5 pt-4 border-t border-[#E4E4E7] flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePrevTurn}
                    disabled={turnIndex === 0}
                    className="min-h-[40px] px-3 py-1.5 rounded-full border border-[#E4E4E7] bg-[#FAF9F5] hover:border-[#18181B] disabled:opacity-40 disabled:hover:border-[#E4E4E7] text-xs font-medium text-[#18181B] inline-flex items-center gap-1 transition-colors cursor-pointer disabled:cursor-not-allowed whitespace-nowrap shrink-0"
                    aria-label="Previous turn"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Prev</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleTogglePlay}
                    className={`min-h-[40px] px-4 py-1.5 rounded-full text-xs font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      isAdultMode
                        ? 'bg-[#2D5A43] hover:bg-[#234835] text-[#FAF9F5]'
                        : 'bg-[#18181B] hover:bg-stone-800 text-[#FAF9F5]'
                    }`}
                  >
                    {isPlaying ? (
                      <>
                        <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Pause</span>
                      </>
                    ) : turnIndex === turns.length - 1 ? (
                      <>
                        <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Replay</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Play exchange</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleNextTurn}
                    disabled={turnIndex >= turns.length - 1}
                    className="min-h-[40px] px-3 py-1.5 rounded-full border border-[#E4E4E7] bg-[#FAF9F5] hover:border-[#18181B] disabled:opacity-40 disabled:hover:border-[#E4E4E7] text-xs font-medium text-[#18181B] inline-flex items-center gap-1 transition-colors cursor-pointer disabled:cursor-not-allowed whitespace-nowrap shrink-0"
                    aria-label="Next turn"
                  >
                    <span>Next</span>
                    <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>

                {/* Direct Turn Step Buttons + Opposite Mode Prompt */}
                <div className="flex flex-wrap items-center gap-2">
                  <div className="inline-flex items-center gap-1 p-1 rounded-full bg-[#FAF9F5] border border-[#E4E4E7]">
                    {turns.map((t, idx) => (
                      <button
                        key={t.turnNumber}
                        type="button"
                        onClick={() => {
                          playSoftThump('default');
                          setIsPlaying(false);
                          setTurnIndex(idx);
                        }}
                        className={`px-2.5 py-1 rounded-full font-mono text-[11px] tabular-nums transition-colors cursor-pointer whitespace-nowrap ${
                          idx === turnIndex
                            ? isAdultMode
                              ? 'bg-[#2D5A43] text-[#FAF9F5]'
                              : 'bg-[#18181B] text-[#FAF9F5]'
                            : 'text-[#71717A] hover:text-[#18181B]'
                        }`}
                      >
                        0{t.turnNumber}
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => handleSwitchMode(isAdultMode ? 'stuck' : 'adult')}
                    className={`min-h-[40px] px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      isAdultMode
                        ? 'border-[#18181B]/30 text-[#18181B] hover:border-[#18181B]'
                        : 'border-[#2D5A43]/45 text-[#2D5A43] bg-[#2D5A43]/[0.05] hover:bg-[#2D5A43]/[0.1]'
                    }`}
                  >
                    {isAdultMode ? 'Compare Stuck Loop' : 'See the Adult Shift'}
                  </button>
                </div>
              </div>

              {/* Plain-English TA Lens Readout Directly Underneath */}
              <div
                aria-live="polite"
                className={`mt-4 rounded-xl p-4 border transition-colors duration-200 ${
                  isAdultMode
                    ? 'bg-[#2D5A43]/[0.055] border-[#2D5A43]/25'
                    : 'bg-[#FAF9F5] border-[#E4E4E7]'
                }`}
              >
                <p
                  className={`font-mono text-[10px] uppercase tracking-[0.16em] font-medium mb-1 ${
                    isAdultMode ? 'text-[#2D5A43]' : 'text-[#71717A]'
                  }`}
                >
                  What is happening inside (TA Lens)
                </p>
                <p className="text-[14.5px] sm:text-[15.5px] leading-[1.68] text-[#18181B]">
                  {activeTurn.taLens}
                </p>
              </div>
            </div>
          </section>

          {/* 3. The 4-Stage Disconnection Loop Matrix */}
          <section
            aria-labelledby="disconnection-loop-heading"
            className="mt-12 sm:mt-16 pt-8 sm:pt-10 border-t border-[#E4E4E7]"
          >
            <div className="max-w-3xl space-y-2 mb-6">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#71717A]">
                MODULE 04 CONCEPT · THE DISCONNECTION LOOP
              </p>
              <h2
                id="disconnection-loop-heading"
                className="text-[22px] sm:text-[28px] font-medium tracking-tight text-[#18181B]"
              >
                How two partners get stuck, and how one Adult shift breaks it
              </h2>
              <p className="text-[15px] sm:text-[16px] leading-[1.7] text-[#71717A]">
                You do not need your partner sitting in the therapy room to change a crossed loop. Shifting how you listen and answer from your own Adult alters the entire exchange.
              </p>
            </div>

            <div className="divide-y divide-[#E4E4E7] border-t border-b border-[#E4E4E7]">
              {DISCONNECTION_LOOP_STAGES.map((row) => (
                <div
                  key={row.index}
                  className="py-5 sm:py-6 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6"
                >
                  <div className="lg:col-span-3 space-y-1">
                    <span className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#71717A] tabular-nums">
                      STAGE {row.index}
                    </span>
                    <h3 className="text-[17px] sm:text-[18.5px] font-medium text-[#18181B]">
                      {row.stage}
                    </h3>
                  </div>

                  <div className="lg:col-span-3 space-y-1">
                    <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-[#71717A]">
                      What happens externally
                    </p>
                    <p className="text-[14.5px] leading-[1.65] text-[#3F3F46]">{row.external}</p>
                  </div>

                  <div className="lg:col-span-3 space-y-1">
                    <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-[#71717A]">
                      Inside (TA lens)
                    </p>
                    <p className="text-[14.5px] leading-[1.65] text-[#3F3F46]">{row.internalTa}</p>
                  </div>

                  <div className="lg:col-span-3 space-y-1">
                    <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-[#2D5A43] font-medium">
                      The Adult shift
                    </p>
                    <p className="text-[14.5px] leading-[1.65] text-[#18181B]">{row.adultShift}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 4. Men & Relationship Friction Philosophy Section */}
          <section
            aria-labelledby="men-friction-heading"
            className="mt-12 sm:mt-16 pt-8 sm:pt-10 border-t border-[#E4E4E7]"
          >
            <div className="max-w-3xl space-y-2 mb-7">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#71717A]">
                LANDING SECTION DRAFT · MEN &amp; RELATIONSHIP FRICTION
              </p>
              <h2
                id="men-friction-heading"
                className="text-[22px] sm:text-[28px] font-medium tracking-tight text-[#18181B]"
              >
                Straight-talking space without lectures or blame
              </h2>
              <p className="text-[15px] sm:text-[16px] leading-[1.7] text-[#3F3F46]">
                Many men hesitate to book counselling because they expect to be criticised, told they are emotionally broken, or talked down to. Naming these four experiences plainly lowers the guard straight away.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
              {MEN_RELATIONSHIP_EXPERIENCES.map((exp) => (
                <article
                  key={exp.id}
                  className="pt-5 border-t border-[#E4E4E7] flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2">
                    <div className="flex items-baseline gap-2.5">
                      <span className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#71717A] tabular-nums">
                        {exp.index}
                      </span>
                      <h3 className="text-[18px] sm:text-[20px] font-medium tracking-tight text-[#18181B]">
                        {exp.title}
                      </h3>
                    </div>
                    <p className="font-serif italic text-[17px] leading-snug text-[#71717A]">
                      {exp.hookQuote}
                    </p>
                    <p className="text-[14.5px] sm:text-[15px] leading-[1.7] text-[#3F3F46]">
                      {exp.description}
                    </p>
                  </div>

                  <div>
                    <button
                      type="button"
                      onClick={() => handleJumpToScenario(exp.id)}
                      className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#18181B] hover:text-[#2D5A43] border-b border-[#18181B]/35 hover:border-[#2D5A43] pb-0.5 transition-colors cursor-pointer"
                    >
                      <span>Watch {exp.title} on the PAC stage</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default TrialPacDialoguePage;
