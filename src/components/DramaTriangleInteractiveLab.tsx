import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, RotateCcw, Sparkles } from 'lucide-react';
import { playSoftThump } from '../utils/sound.ts';

type SwitchStepId = 0 | 1 | 2 | 3;

const BREATH_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface SwitchStep {
  id: SwitchStepId;
  shortLabel: string;
  badge: string;
  roleTitle: string;
  quote: string;
  whatHappens: string;
  feltSense: string;
  isWinner: boolean;
  markerPos: { x: number; y: number };
  trailFrom?: { x: number; y: number };
}

// Inverted Drama Triangle vertices: Persecutor (62, 54), Rescuer (258, 54), Victim (160, 194)
// Upright Winner's Triangle vertices: Vulnerable (160, 44), Assertive (62, 186), Caring (258, 186)
const DRAMA_POINTS = '62,54 258,54 160,194';
const WINNER_POINTS = '160,44 258,186 62,186';

const SWITCH_STEPS: SwitchStep[] = [
  {
    id: 0,
    shortLabel: '1. Rescuer',
    badge: 'KARPMAN DRAMA TRIANGLE · START',
    roleTitle: 'Stepping in as Rescuer',
    quote: '"Leave it with me, I\'ll stay late and sort it out so you don\'t have to worry."',
    whatHappens:
      'It feels kind and capable at first. Underneath, you have just taken over someone else\'s responsibility without being asked, quietly setting up a debt.',
    feltSense: 'Driven, tense, trying to keep the peace',
    isWinner: false,
    markerPos: { x: 258, y: 54 },
  },
  {
    id: 1,
    shortLabel: '2. Persecutor',
    badge: 'THE KARPMAN SWITCH · RESENTMENT',
    roleTitle: 'Flipping to Persecutor',
    quote: '"Why do I always have to carry everything? Nobody else around here pulls their weight."',
    whatHappens:
      'Because the rescue wasn\'t sustainable, frustration boils over. You slide across the top of the triangle and snap at the very person you tried to save.',
    feltSense: 'Hot, sharp, righteous anger',
    isWinner: false,
    markerPos: { x: 62, y: 54 },
    trailFrom: { x: 258, y: 54 },
  },
  {
    id: 2,
    shortLabel: '3. Victim',
    badge: 'THE KARPMAN SWITCH · PAYOFF',
    roleTitle: 'Landing in Victim',
    quote: '"I\'m completely worn out and nobody even notices how hard I try."',
    whatHappens:
      'After the blow-up comes the crash. You drop to the bottom corner feeling unheard, guilty and stuck in the exact familiar ache you were trying to avoid.',
    feltSense: 'Heavy, deflated, alone',
    isWinner: false,
    markerPos: { x: 160, y: 194 },
    trailFrom: { x: 62, y: 54 },
  },
  {
    id: 3,
    shortLabel: '4. Winner\'s Triangle',
    badge: 'ACEY CHOY · STEPPING OFF THE LOOP',
    roleTitle: 'Shifting into the Winner\'s Triangle',
    quote: '"I care about how this goes, and I\'m at my limit today. Let\'s look at what we can each realistically take on."',
    whatHappens:
      'Instead of rescuing, blaming or collapsing, you stay Adult-to-Adult. Care stays warm without taking over, boundaries stay clear without attacking, and vulnerability is named plainly.',
    feltSense: 'Steady, grounded, honest',
    isWinner: true,
    markerPos: { x: 160, y: 128 },
  },
];

export const DramaTriangleInteractiveLab: React.FC = () => {
  const [stepIndex, setStepIndex] = useState<SwitchStepId>(0);
  const step = SWITCH_STEPS[stepIndex];
  const isWinner = step.isWinner;

  const handleSelectStep = (idx: SwitchStepId) => {
    playSoftThump(idx === 3 ? 'bright' : 'default');
    setStepIndex(idx);
  };

  const handleNext = () => {
    const next = ((stepIndex + 1) % 4) as SwitchStepId;
    handleSelectStep(next);
  };

  return (
    <section
      aria-label="Interactive Karpman Switch and Winner's Triangle animation"
      className="mt-12 sm:mt-14 pt-8 sm:pt-10 border-t border-[#E4E4E7] space-y-5"
    >
      <div className="max-w-2xl space-y-2">
        <p className="font-mono text-[10.5px] sm:text-[11px] uppercase tracking-[0.2em] text-[#71717A] font-medium">
          02 · WATCH THE SWITCH IN MOTION
        </p>
        <h2 className="text-[22px] sm:text-[26px] font-medium tracking-tight text-[#18181B]">
          How one person travels round all three corners.
        </h2>
        <p className="text-[14.5px] sm:text-[15.5px] leading-[1.7] text-[#52525B]">
          Most of us don&apos;t stay in one role for long. Step through a typical Karpman Switch below, then watch the inverted triangle flip upright into Acey Choy&apos;s Winner&apos;s Triangle.
        </p>
      </div>

      <div className="rounded-3xl bg-white/80 border border-stone-200/90 p-5 sm:p-7 shadow-[0_8px_30px_rgba(24,24,27,0.04)] space-y-6">
        {/* Step pills */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-stone-200/80">
          <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Drama Triangle switch steps">
            {SWITCH_STEPS.map((s) => {
              const active = s.id === stepIndex;
              return (
                <button
                  key={s.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleSelectStep(s.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs sm:text-[13px] font-medium transition-colors cursor-pointer ${
                    active
                      ? s.isWinner
                        ? 'bg-[#2D5A43] text-[#FAF9F5]'
                        : 'bg-[#18181B] text-[#FAF9F5]'
                      : 'bg-[#FAF9F5] text-stone-600 border border-stone-200 hover:text-[#18181B] hover:border-stone-300'
                  }`}
                >
                  {s.shortLabel}
                </button>
              );
            })}
          </div>

          <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#71717A]">
            {step.badge}
          </span>
        </div>

        {/* Two-column visual + narrative */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-center">
          {/* Animated Morphing SVG */}
          <div className="md:col-span-6 flex flex-col items-center">
            <svg
              viewBox="-10 0 340 242"
              className="w-full max-w-[340px] h-auto overflow-visible"
              role="img"
              aria-label="Animated Drama Triangle morphing into Winner's Triangle"
            >
              <defs>
                <marker id="dt-arrow-rust" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#9A3412" />
                </marker>
              </defs>

              {/* Morphing Triangle Polygon */}
              <motion.polygon
                animate={{
                  points: isWinner ? WINNER_POINTS : DRAMA_POINTS,
                  fill: isWinner ? 'rgba(45, 90, 67, 0.08)' : 'rgba(154, 52, 18, 0.05)',
                  stroke: isWinner ? '#2D5A43' : '#18181B',
                }}
                transition={{ duration: 0.75, ease: BREATH_EASE }}
                strokeWidth="2"
                strokeLinejoin="round"
              />

              {/* Animated Switch Trail Line */}
              {!isWinner && step.trailFrom && (
                <motion.line
                  key={`trail-${step.id}`}
                  x1={step.trailFrom.x}
                  y1={step.trailFrom.y}
                  x2={step.markerPos.x}
                  y2={step.markerPos.y}
                  stroke="#9A3412"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeDasharray="6 5"
                  markerEnd="url(#dt-arrow-rust)"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 0.65, ease: BREATH_EASE }}
                />
              )}

              {/* Corner Nodes & Labels */}
              {isWinner ? (
                <g key="winner-labels">
                  {[
                    { x: 160, y: 44, label: 'Vulnerable', lx: 160, ly: 22 },
                    { x: 62, y: 186, label: 'Assertive', lx: 56, ly: 214 },
                    { x: 258, y: 186, label: 'Caring', lx: 264, ly: 214 },
                  ].map((v) => (
                    <g key={v.label}>
                      <motion.circle
                        cx={v.x}
                        cy={v.y}
                        r="10"
                        fill="#2D5A43"
                        initial={{ scale: 0.6, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.45, ease: BREATH_EASE }}
                      />
                      <text
                        x={v.lx}
                        y={v.ly}
                        textAnchor="middle"
                        fontSize="12"
                        fontWeight="600"
                        fill="#2D5A43"
                      >
                        {v.label}
                      </text>
                    </g>
                  ))}
                  <text x="160" y="138" textAnchor="middle" fontSize="11" fontWeight="600" fill="#2D5A43">
                    ADULT-TO-ADULT
                  </text>
                </g>
              ) : (
                <g key="drama-labels">
                  {[
                    { id: 1, x: 62, y: 54, label: 'Persecutor', lx: 62, ly: 30 },
                    { id: 0, x: 258, y: 54, label: 'Rescuer', lx: 258, ly: 30 },
                    { id: 2, x: 160, y: 194, label: 'Victim', lx: 160, ly: 222 },
                  ].map((v) => {
                    const active = stepIndex === v.id;
                    return (
                      <g key={v.label}>
                        <circle
                          cx={v.x}
                          cy={v.y}
                          r={active ? 11 : 7}
                          fill={active ? '#9A3412' : '#FAF9F5'}
                          stroke={active ? '#9A3412' : '#18181B'}
                          strokeWidth="2"
                          style={{ transition: 'all 300ms ease' }}
                        />
                        <text
                          x={v.lx}
                          y={v.ly}
                          textAnchor="middle"
                          fontSize="12"
                          fontWeight={active ? '700' : '500'}
                          fill={active ? '#9A3412' : '#52525B'}
                        >
                          {v.label}
                        </text>
                      </g>
                    );
                  })}

                  {/* Gliding Pulse Ring around Active Corner */}
                  <motion.circle
                    animate={{ cx: step.markerPos.x, cy: step.markerPos.y }}
                    transition={{ duration: 0.65, ease: BREATH_EASE }}
                    r="18"
                    fill="#9A3412"
                    fillOpacity="0.12"
                    stroke="#9A3412"
                    strokeWidth="1.25"
                  />
                </g>
              )}
            </svg>
          </div>

          {/* Narrative Card & Step Controls */}
          <div className="md:col-span-6 space-y-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={step.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.28, ease: BREATH_EASE }}
                className="space-y-3.5"
              >
                <h3 className="text-[18px] sm:text-[20px] font-medium tracking-tight text-[#18181B]">
                  {step.roleTitle}
                </h3>

                <div
                  className={`p-4 rounded-2xl border space-y-2 ${
                    isWinner
                      ? 'bg-[#F0FDF4]/70 border-[#2D5A43]/30'
                      : 'bg-[#FAF9F5] border-stone-200/90'
                  }`}
                >
                  <p className="font-serif italic text-[17px] sm:text-[18.5px] leading-[1.45] text-[#18181B]">
                    {step.quote}
                  </p>
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#71717A]">
                    In the body: {step.feltSense}
                  </p>
                </div>

                <p className="text-[13.5px] sm:text-[14.5px] leading-[1.7] text-stone-600">
                  {step.whatHappens}
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={handleNext}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-[13px] font-medium transition-colors cursor-pointer ${
                  stepIndex === 2
                    ? 'bg-[#2D5A43] text-[#FAF9F5] hover:bg-[#234735]'
                    : 'bg-[#18181B] text-[#FAF9F5] hover:bg-stone-800'
                }`}
              >
                {stepIndex === 3 ? (
                  <>
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Replay the loop</span>
                  </>
                ) : stepIndex === 2 ? (
                  <>
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Step into the Winner&apos;s Triangle</span>
                  </>
                ) : (
                  <>
                    <span>Watch the next switch</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
