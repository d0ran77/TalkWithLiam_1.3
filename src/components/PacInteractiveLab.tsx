import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { RotateCcw, Sparkles } from 'lucide-react';
import { playSoftThump } from '../utils/sound.ts';

type TransactionMode = 'complementary' | 'crossed' | 'ulterior';
type ContaminationMode = 'parent' | 'child' | 'double';

const BREATH_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface TransactionSpec {
  label: string;
  tag: string;
  lineA: string;
  lineB: string;
  repairB?: string;
  note: string;
  repairNote?: string;
  activeNodes: string[];
  vectors: {
    id: string;
    x1: number;
    y1: number;
    x2: number;
    y2: number;
    stroke: string;
    marker: string;
    delay: number;
    dashed?: boolean;
  }[];
  crossPoint?: { cx: number; cy: number };
}

const TRANSACTIONS: Record<TransactionMode, TransactionSpec> = {
  complementary: {
    label: 'Complementary',
    tag: 'Adult <-> Adult',
    lineA: '"What time are we setting off for your mum\'s?"',
    lineB: '"About two, if that works for you. I\'ll grab the keys."',
    note: 'Both vectors stay parallel. Each person stays grounded in the here and now, so the conversation moves along without friction.',
    activeNodes: ['a-A', 'b-A'],
    vectors: [
      { id: 'c1', x1: 90, y1: 108, x2: 226, y2: 108, stroke: '#18181B', marker: 'url(#pac-arrow-dark)', delay: 0.05 },
      { id: 'c2', x1: 230, y1: 120, x2: 94, y2: 120, stroke: '#2D5A43', marker: 'url(#pac-arrow-sage)', delay: 0.34 },
    ],
  },
  crossed: {
    label: 'Crossed',
    tag: 'A->A met with P->C',
    lineA: '"What time are we setting off for your mum\'s?"',
    lineB: '"Why are you always rushing me? You never let me sit down for five minutes."',
    repairB: '"Sorry, I snapped there. I\'m worn out today. Can we give it another twenty minutes?"',
    note: 'The vectors cross in mid-air. A plain Adult question gets met from a reactive Parent or Child place, and the room suddenly heats up.',
    repairNote: 'One person pausing and stepping back into Adult uncrosses the lines. The argument loses its fuel.',
    activeNodes: ['a-A', 'b-P', 'a-C'],
    vectors: [
      { id: 'x1', x1: 90, y1: 114, x2: 226, y2: 114, stroke: '#18181B', marker: 'url(#pac-arrow-dark)', delay: 0.05 },
      { id: 'x2', x1: 232, y1: 62, x2: 92, y2: 164, stroke: '#9A3412', marker: 'url(#pac-arrow-rust)', delay: 0.36 },
    ],
    crossPoint: { cx: 161, cy: 114 },
  },
  ulterior: {
    label: 'Ulterior',
    tag: 'Two levels at once',
    lineA: '"Don\'t worry, I\'ll sort the whole house out myself again."',
    lineB: '"Fine, I\'ll do it then." (pulls away, simmering)',
    repairB: '"I\'m knackered and feeling resentful. Could you help me clear the kitchen for ten minutes?"',
    note: 'On the surface the words look practical (solid line). Underneath, a quiet Parent-to-Child guilt hook is running the show (dashed line). In TA, the hidden level decides what happens next.',
    repairNote: 'Naming what you actually need from Adult drops the hidden hook and makes an honest conversation possible.',
    activeNodes: ['a-A', 'a-P', 'b-A', 'b-C'],
    vectors: [
      { id: 'u1', x1: 90, y1: 110, x2: 226, y2: 110, stroke: '#18181B', marker: 'url(#pac-arrow-dark)', delay: 0.05 },
      { id: 'u2', x1: 230, y1: 118, x2: 94, y2: 118, stroke: '#52525B', marker: 'url(#pac-arrow-muted)', delay: 0.32 },
      { id: 'u3', x1: 88, y1: 64, x2: 228, y2: 164, stroke: '#9A3412', marker: 'url(#pac-arrow-rust)', delay: 0.56, dashed: true },
    ],
  },
};

const CONTAMINATION_MODES: Record<
  ContaminationMode,
  {
    label: string;
    tangledThought: string;
    clearThought: string;
    explanation: string;
  }
> = {
  parent: {
    label: 'Parent Contamination',
    tangledThought: '"If I stop and rest, I\'m being lazy."',
    clearThought: '"I\'ve worked a full week and my body is tired. Resting makes sense."',
    explanation:
      'An old inherited rule from Parent bleeds into Adult and masquerades as a fact. Decontamination lets you hear it as a learnt rule rather than the truth.',
  },
  child: {
    label: 'Child Contamination',
    tangledThought: '"They didn\'t text back for two hours, so they\'re definitely annoyed with me."',
    clearThought: '"My stomach dropped because that used to mean trouble. In reality, they might just be busy."',
    explanation:
      'An old childhood fear bleeds up into Adult and feels like present danger. Sliding the circles apart separates what happened then from what is happening now.',
  },
  double: {
    label: 'Double Contamination',
    tangledThought: '"I should always cope alone, and if I ask for help I\'ll be rejected."',
    clearThought: '"Both the old rule and the old fear are loud right now. Asking a trusted person for support is allowed."',
    explanation:
      'Parent rules press down from above while Child fears push up from below, squeezing the Adult space in the middle.',
  },
};

export const PacInteractiveLab: React.FC = () => {
  const [txMode, setTxMode] = useState<TransactionMode>('complementary');
  const [shiftedToAdult, setShiftedToAdult] = useState<boolean>(false);

  const [contamMode, setContamMode] = useState<ContaminationMode>('parent');
  const [clarity, setClarity] = useState<number>(15); // 0 = overlapped, 100 = clear Adult

  const activeTx = TRANSACTIONS[txMode];
  const isRepaired = shiftedToAdult && txMode !== 'complementary';

  const displayVectors = isRepaired ? TRANSACTIONS.complementary.vectors : activeTx.vectors;
  const displayActiveNodes = isRepaired ? ['a-A', 'b-A'] : activeTx.activeNodes;

  const handleSelectTx = (mode: TransactionMode) => {
    playSoftThump(mode === 'complementary' ? 'default' : 'bright');
    setTxMode(mode);
    setShiftedToAdult(false);
  };

  const handleShiftToAdult = () => {
    playSoftThump('bright');
    setShiftedToAdult((prev) => !prev);
  };

  // Compute circle positions for Contamination diagram (Adult fixed at cy=110, r=36)
  // Overlap amount decreases linearly as clarity goes 0 -> 100
  const overlapFactor = 1 - clarity / 100;
  const parentShift = contamMode === 'parent' || contamMode === 'double' ? 28 * overlapFactor : 0;
  const childShift = contamMode === 'child' || contamMode === 'double' ? 28 * overlapFactor : 0;

  const parentCy = 38 + parentShift; // 38 (clear) to 66 (overlapping Adult)
  const adultCy = 110;
  const childCy = 182 - childShift; // 182 (clear) to 154 (overlapping Adult)

  const contamMeta = CONTAMINATION_MODES[contamMode];
  const isClear = clarity >= 75;

  return (
    <section
      aria-label="Interactive PAC transactions and decontamination studio"
      className="mt-12 sm:mt-14 pt-8 sm:pt-10 border-t border-[#A1A1AA]/40 space-y-10 sm:space-y-12"
    >
      {/* Part 1: Live Transactions in Motion */}
      <div className="space-y-5">
        <div className="max-w-2xl space-y-2">
          <p className="font-mono text-[10.5px] sm:text-[11px] uppercase tracking-[0.2em] text-[#71717A] font-medium">
            INTERACTIVE TRANSACTIONS
          </p>
          <h2 className="text-[22px] sm:text-[26px] font-medium tracking-tight text-[#18181B]">
            Watching conversations cross and untangle.
          </h2>
          <p className="text-[14.5px] sm:text-[15.5px] leading-[1.7] text-[#52525B]">
            Switch between the three classic TA transactions below to see how the same everyday moment plays out depending on which ego state answers.
          </p>
        </div>

        <div className="rounded-3xl bg-white/80 border border-stone-200/90 p-5 sm:p-7 shadow-[0_8px_30px_rgba(24,24,27,0.04)] space-y-6">
          {/* Top controls */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-stone-200/80">
            <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Transaction type">
              {(['complementary', 'crossed', 'ulterior'] as TransactionMode[]).map((mode) => {
                const isActive = txMode === mode;
                return (
                  <button
                    key={mode}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleSelectTx(mode)}
                    className={`px-3.5 py-1.5 rounded-full text-xs sm:text-[13px] font-medium transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#18181B] text-[#FAF9F5]'
                        : 'bg-[#FAF9F5] text-stone-600 border border-stone-200 hover:text-[#18181B] hover:border-stone-300'
                    }`}
                  >
                    {TRANSACTIONS[mode].label}
                  </button>
                );
              })}
            </div>

            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#71717A]">
              {isRepaired ? 'Shifted -> Adult <-> Adult' : activeTx.tag}
            </span>
          </div>

          {/* Two-column stage */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-center">
            {/* Animated SVG */}
            <div className="md:col-span-6 flex flex-col items-center">
              <svg
                viewBox="0 0 320 220"
                className="w-full max-w-[330px] h-auto overflow-visible"
                role="img"
                aria-label="Animated two-person PAC transaction diagram"
              >
                <defs>
                  <marker id="pac-arrow-dark" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                    <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#18181B" />
                  </marker>
                  <marker id="pac-arrow-sage" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                    <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#2D5A43" />
                  </marker>
                  <marker id="pac-arrow-rust" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                    <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#9A3412" />
                  </marker>
                  <marker id="pac-arrow-muted" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                    <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#52525B" />
                  </marker>
                </defs>

                <text x="64" y="16" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#71717A">
                  Person A
                </text>
                <text x="256" y="16" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#71717A">
                  Person B
                </text>

                {[
                  { id: 'a-P', cx: 64, cy: 54, label: 'P' },
                  { id: 'a-A', cx: 64, cy: 114, label: 'A' },
                  { id: 'a-C', cx: 64, cy: 174, label: 'C' },
                  { id: 'b-P', cx: 256, cy: 54, label: 'P' },
                  { id: 'b-A', cx: 256, cy: 114, label: 'A' },
                  { id: 'b-C', cx: 256, cy: 174, label: 'C' },
                ].map((node) => {
                  const lit = displayActiveNodes.includes(node.id);
                  return (
                    <g key={node.id}>
                      <motion.circle
                        cx={node.cx}
                        cy={node.cy}
                        r="24"
                        animate={{
                          fill: lit ? '#FAF9F5' : '#FFFFFF',
                          stroke: lit ? '#18181B' : '#D6D3D1',
                          strokeWidth: lit ? 2.2 : 1.3,
                        }}
                        transition={{ duration: 0.32, ease: BREATH_EASE }}
                      />
                      <text
                        x={node.cx}
                        y={node.cy + 4.5}
                        textAnchor="middle"
                        fontSize="13"
                        fontWeight={lit ? '600' : '500'}
                        fill={lit ? '#18181B' : '#71717A'}
                      >
                        {node.label}
                      </text>
                    </g>
                  );
                })}

                {/* Animated Vectors */}
                <g key={`${txMode}-${isRepaired ? 'repaired' : 'raw'}`}>
                  {displayVectors.map((v) => (
                    <motion.line
                      key={v.id}
                      x1={v.x1}
                      y1={v.y1}
                      x2={v.x2}
                      y2={v.y2}
                      stroke={v.stroke}
                      strokeWidth={v.dashed ? 2 : 2.25}
                      strokeLinecap="round"
                      strokeDasharray={v.dashed ? '5 5' : undefined}
                      markerEnd={v.marker}
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: 1 }}
                      transition={{
                        pathLength: { duration: 0.72, delay: v.delay, ease: BREATH_EASE },
                        opacity: { duration: 0.25, delay: v.delay },
                      }}
                    />
                  ))}

                  {!isRepaired && activeTx.crossPoint && (
                    <motion.circle
                      cx={activeTx.crossPoint.cx}
                      cy={activeTx.crossPoint.cy}
                      r="6"
                      fill="#9A3412"
                      fillOpacity="0.18"
                      stroke="#9A3412"
                      strokeWidth="1.5"
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ duration: 0.4, delay: 0.78, ease: BREATH_EASE }}
                    />
                  )}
                </g>
              </svg>

              {txMode === 'ulterior' && !isRepaired && (
                <div className="mt-2 flex items-center gap-4 text-[11.5px] text-stone-500">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-4 h-0.5 bg-[#18181B] inline-block" />
                    Social words
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-4 border-t-2 border-dashed border-[#9A3412] inline-block" />
                    Hidden hook
                  </span>
                </div>
              )}
            </div>

            {/* Dialogue & Repair Controls */}
            <div className="md:col-span-6 space-y-4">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${txMode}-${isRepaired ? 'repaired' : 'raw'}`}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.28, ease: BREATH_EASE }}
                  className="space-y-3.5"
                >
                  <div className="p-4 rounded-2xl bg-[#FAF9F5] border border-stone-200/90 space-y-3">
                    <div>
                      <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#71717A]">
                        Person A
                      </span>
                      <p className="text-[14px] sm:text-[14.5px] font-medium text-[#18181B] mt-0.5 leading-snug">
                        {activeTx.lineA}
                      </p>
                    </div>
                    <div className="pt-2.5 border-t border-stone-200/80">
                      <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#71717A]">
                        {isRepaired ? 'Adult shift' : 'Person B'}
                      </span>
                      <p className="text-[14px] sm:text-[14.5px] font-medium text-[#18181B] mt-0.5 leading-snug">
                        {isRepaired && activeTx.repairB ? activeTx.repairB : activeTx.lineB}
                      </p>
                    </div>
                  </div>

                  <p className="text-[13.5px] sm:text-[14px] leading-[1.7] text-stone-600">
                    {isRepaired && activeTx.repairNote ? activeTx.repairNote : activeTx.note}
                  </p>
                </motion.div>
              </AnimatePresence>

              {txMode !== 'complementary' && (
                <button
                  type="button"
                  onClick={handleShiftToAdult}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-[13px] font-medium transition-colors cursor-pointer ${
                    isRepaired
                      ? 'bg-[#FAF9F5] text-stone-700 border border-stone-300 hover:bg-stone-100'
                      : 'bg-[#2D5A43] text-[#FAF9F5] hover:bg-[#234735]'
                  }`}
                >
                  {isRepaired ? (
                    <>
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Replay the hook</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Shift back to Adult</span>
                    </>
                  )}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Part 2: Contamination & Decontamination Slider */}
      <div className="space-y-5">
        <div className="max-w-2xl space-y-2">
          <p className="font-mono text-[10.5px] sm:text-[11px] uppercase tracking-[0.2em] text-[#71717A] font-medium">
            CONTAMINATION &amp; DECONTAMINATION
          </p>
          <h2 className="text-[22px] sm:text-[26px] font-medium tracking-tight text-[#18181B]">
            When old rules or old fears feel like facts.
          </h2>
          <p className="text-[14.5px] sm:text-[15.5px] leading-[1.7] text-[#52525B]">
            In therapy, much of the early work is gently separating what belongs to the past from what is true today. Drag the slider below to watch the Adult ego state clear.
          </p>
        </div>

        <div className="rounded-3xl bg-white/80 border border-stone-200/90 p-5 sm:p-7 shadow-[0_8px_30px_rgba(24,24,27,0.04)] space-y-6">
          {/* Preset selector */}
          <div className="flex flex-wrap items-center gap-1.5 pb-4 border-b border-stone-200/80">
            {(['parent', 'child', 'double'] as ContaminationMode[]).map((mode) => {
              const active = contamMode === mode;
              return (
                <button
                  key={mode}
                  type="button"
                  onClick={() => {
                    playSoftThump('default');
                    setContamMode(mode);
                    setClarity(15);
                  }}
                  className={`px-3.5 py-1.5 rounded-full text-xs sm:text-[13px] font-medium transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#18181B] text-[#FAF9F5]'
                      : 'bg-[#FAF9F5] text-stone-600 border border-stone-200 hover:text-[#18181B]'
                  }`}
                >
                  {CONTAMINATION_MODES[mode].label}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-center">
            {/* Overlapping circles SVG */}
            <div className="md:col-span-5 flex justify-center">
              <svg
                viewBox="0 0 220 220"
                className="w-[210px] sm:w-[220px] h-auto overflow-visible"
                role="img"
                aria-label="Interactive PAC contamination and decontamination diagram"
              >
                {/* Adult circle (anchor) */}
                <circle
                  cx="110"
                  cy={adultCy}
                  r="36"
                  fill={isClear ? '#F0FDF4' : '#FAF9F5'}
                  stroke={isClear ? '#2D5A43' : '#18181B'}
                  strokeWidth="2"
                  style={{ transition: 'fill 300ms ease, stroke 300ms ease' }}
                />
                <text x="110" y={adultCy + 5} textAnchor="middle" fontSize="14" fontWeight="600" fill="#18181B">
                  A
                </text>

                {/* Parent circle */}
                <circle
                  cx="110"
                  cy={parentCy}
                  r="34"
                  fill="#9A3412"
                  fillOpacity={contamMode === 'child' ? 0.04 : 0.1 + 0.12 * overlapFactor}
                  stroke={contamMode === 'child' ? '#A8A29E' : '#9A3412'}
                  strokeWidth={contamMode === 'child' ? 1.4 : 1.8}
                />
                <text x="110" y={parentCy + 5} textAnchor="middle" fontSize="13.5" fontWeight="600" fill="#18181B">
                  P
                </text>

                {/* Child circle */}
                <circle
                  cx="110"
                  cy={childCy}
                  r="34"
                  fill="#18181B"
                  fillOpacity={contamMode === 'parent' ? 0.04 : 0.08 + 0.12 * overlapFactor}
                  stroke={contamMode === 'parent' ? '#A8A29E' : '#18181B'}
                  strokeWidth={contamMode === 'parent' ? 1.4 : 1.8}
                />
                <text x="110" y={childCy + 5} textAnchor="middle" fontSize="13.5" fontWeight="600" fill="#18181B">
                  C
                </text>
              </svg>
            </div>

            {/* Slider + thought card */}
            <div className="md:col-span-7 space-y-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-mono text-[#71717A]">
                  <span>Tangled</span>
                  <span className="text-[#18181B] font-semibold">
                    {isClear ? 'Clear Adult' : `${clarity}% separated`}
                  </span>
                  <span>Clear Adult</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={clarity}
                  onChange={(e) => setClarity(Number(e.target.value))}
                  aria-label="Decontamination clarity slider"
                  className="w-full accent-[#18181B] cursor-pointer"
                />
              </div>

              <div className="p-4 rounded-2xl bg-[#FAF9F5] border border-stone-200/90 space-y-1.5">
                <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#71717A]">
                  {isClear ? 'Grounded Adult reality' : 'How it feels when overlapped'}
                </span>
                <p className="text-[14.5px] sm:text-[15.5px] font-medium text-[#18181B] leading-relaxed">
                  {isClear ? contamMeta.clearThought : contamMeta.tangledThought}
                </p>
              </div>

              <p className="text-[13.5px] sm:text-[14px] leading-[1.7] text-stone-600">
                {contamMeta.explanation}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
