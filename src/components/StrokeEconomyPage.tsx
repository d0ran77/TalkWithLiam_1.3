import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { playSoftThump } from '../utils/sound.ts';
import { MobileBrandHeader } from './MobileBrandHeader.tsx';
import { STROKE_ECONOMY_RULES } from '../data/strokeEconomy.ts';

export interface StrokeEconomyPageProps {
  onBackToLanding: () => void;
  onGoToAboutLiam: () => void;
  onGoToPractice: () => void;
  onGoToTaTheory: () => void;
  onGoToPacModel: () => void;
  onGoToDramaTriangle: () => void;
  onGoToLifeScripts: () => void;
  onGoToFees: () => void;
  onGoToContact: () => void;
}

const BREATH_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const StrokeEconomyPage: React.FC<StrokeEconomyPageProps> = ({
  onBackToLanding,
  onGoToAboutLiam,
  onGoToPractice,
  onGoToTaTheory,
  onGoToPacModel,
  onGoToDramaTriangle,
  onGoToLifeScripts,
  onGoToFees,
  onGoToContact,
}) => {
  const [selectedRuleId, setSelectedRuleId] = useState<string>(STROKE_ECONOMY_RULES[2].id);
  const [openness, setOpenness] = useState<number>(15); // 0 = deflecting, 100 = letting it land

  const activeRule =
    STROKE_ECONOMY_RULES.find((r) => r.id === selectedRuleId) ?? STROKE_ECONOMY_RULES[0];
  const isOpen = openness >= 75;
  const ratio = openness / 100;

  // Shield bar retracts as openness grows so the warm stroke pulse reaches the person
  const shieldOpacity = Math.max(0.08, 0.9 - ratio * 0.85);
  const pulseX = 72 + ratio * 124;

  return (
    <div
      id="stroke-economy-dedicated-page"
      className="w-full flex-1 h-full min-h-0 flex flex-col relative overflow-hidden bg-transparent text-[#18181B] select-text font-sans"
    >
      <div className="flex-1 w-full min-h-0 overflow-y-auto custom-scrollbar">
        <div className="lg:hidden px-3 pt-1 pb-2 border-b border-stone-200/70 bg-transparent relative z-50">
          <MobileBrandHeader
            activeView="stroke-economy"
            onBrandClick={onBackToLanding}
            onGoToAbout={onGoToAboutLiam}
            onGoToPractice={onGoToPractice}
            onGoToTaTheory={onGoToTaTheory}
            onGoToPacModel={onGoToPacModel}
            onGoToDramaTriangle={onGoToDramaTriangle}
            onGoToLifeScripts={onGoToLifeScripts}
            onGoToContact={onGoToContact}
          />
        </div>

        <div className="w-full max-w-5xl mx-auto lg:mx-0 lg:max-w-none px-5 sm:px-8 lg:px-10 xl:px-12 pt-6 sm:pt-8 lg:pt-8 pb-24 sm:pb-28 lg:pb-20">
          {/* Header */}
          <header className="max-w-2xl space-y-3.5 sm:space-y-4">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[11px] uppercase tracking-[0.18em] text-[#71717A]">
              <span>CLAUDE STEINER</span>
              <span aria-hidden="true">·</span>
              <a
                href="/ta-theory"
                onClick={(e) => {
                  if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                    e.preventDefault();
                    playSoftThump('default');
                    onGoToTaTheory();
                  }
                }}
                className="hover:text-[#18181B] hover:underline underline-offset-4 transition-colors"
              >
                TRANSACTIONAL ANALYSIS
              </a>
            </div>

            <h1 className="text-[30px] sm:text-[42px] lg:text-[48px] font-medium tracking-tight leading-[1.1] text-[#18181B] text-balance">
              The Stroke Economy.
            </h1>

            <p className="text-[15px] sm:text-[17px] leading-[1.7] text-[#52525B] font-normal max-w-[64ch]">
              In Transactional Analysis, a &ldquo;stroke&rdquo; simply means any unit of human recognition: a nod, a kind word, being listened to or a harsh look. Claude Steiner noticed that most of us grow up following five unspoken rules that ration warmth as if it might run out.
            </p>
          </header>

          {/* 01. The Five Unspoken Rules */}
          <section className="mt-8 sm:mt-10 pt-7 sm:pt-8 border-t border-[#E4E4E7] space-y-5">
            <div className="max-w-2xl space-y-2">
              <p className="font-mono text-[10.5px] sm:text-[11px] uppercase tracking-[0.2em] text-[#71717A] font-medium">
                01 · THE FIVE UNSPOKEN RULES
              </p>
              <h2 className="text-[22px] sm:text-[26px] font-medium tracking-tight text-[#18181B]">
                Why warmth can feel strangely uncomfortable.
              </h2>
              <p className="text-[14.5px] sm:text-[15.5px] leading-[1.7] text-[#52525B]">
                Tap any of Steiner&apos;s five rules below to see how it shows up in everyday life and the Adult permission that softens it.
              </p>
            </div>

            <div className="rounded-3xl bg-white/80 border border-stone-200/90 p-5 sm:p-7 shadow-[0_8px_30px_rgba(24,24,27,0.04)] space-y-6">
              <div className="flex flex-wrap items-center gap-2 pb-4 border-b border-stone-200/80">
                {STROKE_ECONOMY_RULES.map((rule) => {
                  const active = rule.id === activeRule.id;
                  return (
                    <button
                      key={rule.id}
                      type="button"
                      onClick={() => {
                        playSoftThump('default');
                        setSelectedRuleId(rule.id);
                      }}
                      className={`px-3.5 py-1.5 rounded-full text-xs sm:text-[13px] font-medium transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#18181B] text-[#FAF9F5]'
                          : 'bg-[#FAF9F5] text-stone-600 border border-stone-200 hover:text-[#18181B] hover:border-stone-300'
                      }`}
                    >
                      {rule.number}. {rule.rule.replace("Don't ", "Don't ").split(' ').slice(0, 3).join(' ')}
                    </button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeRule.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.24, ease: BREATH_EASE }}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
                >
                  <div className="lg:col-span-7 space-y-4">
                    <div className="space-y-1">
                      <span className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#71717A]">
                        RULE {activeRule.number}
                      </span>
                      <h3 className="text-[20px] sm:text-[23px] font-medium tracking-tight text-[#18181B]">
                        &ldquo;{activeRule.rule}&rdquo;
                      </h3>
                    </div>

                    <div className="space-y-1.5">
                      <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#71717A]">
                        How it sounds in daily life
                      </p>
                      <p className="text-[14.5px] sm:text-[15.5px] leading-[1.7] text-stone-700">
                        {activeRule.everydayExample}
                      </p>
                    </div>

                    <div className="space-y-1.5">
                      <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#71717A]">
                        What it costs
                      </p>
                      <p className="text-[14.5px] sm:text-[15.5px] leading-[1.7] text-stone-600">
                        {activeRule.whatItCosts}
                      </p>
                    </div>
                  </div>

                  <div className="lg:col-span-5 p-5 rounded-2xl bg-[#2D5A43]/[0.06] border border-[#2D5A43]/25 space-y-2">
                    <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#2D5A43] font-medium">
                      Adult permission
                    </p>
                    <p className="font-serif italic text-[18px] sm:text-[20px] leading-[1.55] text-[#18181B]">
                      &ldquo;{activeRule.adultPermission}&rdquo;
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </section>

          {/* 02. Letting a Compliment Land */}
          <section className="mt-12 sm:mt-14 pt-8 sm:pt-10 border-t border-[#E4E4E7] space-y-5">
            <div className="max-w-2xl space-y-2">
              <p className="font-mono text-[10.5px] sm:text-[11px] uppercase tracking-[0.2em] text-[#71717A] font-medium">
                02 · LETTING WARMTH LAND
              </p>
              <h2 className="text-[22px] sm:text-[26px] font-medium tracking-tight text-[#18181B]">
                From batting it away to taking it in.
              </h2>
              <p className="text-[14.5px] sm:text-[15.5px] leading-[1.7] text-[#52525B]">
                When someone offers genuine appreciation, our reflex is often to put up a quick shield (&ldquo;oh, it was nothing&rdquo;). Drag the slider to see what changes when you lower that filter.
              </p>
            </div>

            <div className="rounded-3xl bg-white/80 border border-stone-200/90 p-5 sm:p-7 shadow-[0_8px_30px_rgba(24,24,27,0.04)] grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-center">
              <div className="md:col-span-5 flex justify-center">
                <svg
                  viewBox="0 0 280 150"
                  className="w-full max-w-[280px] h-auto overflow-visible"
                  role="img"
                  aria-label="Interactive stroke filter diagram"
                >
                  {/* Sender */}
                  <circle cx="44" cy="78" r="22" fill="#FAF9F5" stroke="#18181B" strokeWidth="1.6" />
                  <text x="44" y="82" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#18181B">
                    Other
                  </text>

                  {/* Receiver */}
                  <circle
                    cx="236"
                    cy="78"
                    r="24"
                    fill={isOpen ? '#F0FDF4' : '#FAF9F5'}
                    stroke={isOpen ? '#2D5A43' : '#18181B'}
                    strokeWidth="2"
                    style={{ transition: 'all 300ms ease' }}
                  />
                  <text x="236" y="82" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#18181B">
                    You
                  </text>

                  {/* Path line */}
                  <line
                    x1="68"
                    y1="78"
                    x2="210"
                    y2="78"
                    stroke="#D6D3D1"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                  />

                  {/* Deflection Shield */}
                  <motion.line
                    x1="186"
                    y1="38"
                    x2="186"
                    y2="118"
                    stroke="#9A3412"
                    strokeWidth="3"
                    strokeLinecap="round"
                    animate={{ opacity: shieldOpacity, scaleY: 1 - ratio * 0.7 }}
                    transition={{ duration: 0.3, ease: BREATH_EASE }}
                  />

                  {/* Warm Stroke Pulse */}
                  <motion.circle
                    cy="78"
                    r="8"
                    fill={isOpen ? '#2D5A43' : '#9A3412'}
                    animate={{ cx: pulseX }}
                    transition={{ duration: 0.35, ease: BREATH_EASE }}
                  />

                  <text x="140" y="22" textAnchor="middle" fontSize="11" fontWeight="600" fill={isOpen ? '#2D5A43' : '#71717A'}>
                    {isOpen ? 'STROKE RECEIVED' : 'STROKE FILTER ACTIVE'}
                  </text>
                </svg>
              </div>

              <div className="md:col-span-7 space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs font-mono text-[#71717A]">
                    <span>Deflecting</span>
                    <span className="text-[#18181B] font-semibold">
                      {isOpen ? 'Letting it land' : `${openness}% open`}
                    </span>
                    <span>Receiving</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={openness}
                    onChange={(e) => setOpenness(Number(e.target.value))}
                    aria-label="Stroke filter openness slider"
                    className="w-full accent-[#2D5A43] cursor-pointer"
                  />
                </div>

                <div
                  className={`p-4 rounded-2xl border space-y-1.5 transition-colors duration-300 ${
                    isOpen ? 'bg-[#F0FDF4]/70 border-[#2D5A43]/30' : 'bg-[#FAF9F5] border-stone-200/90'
                  }`}
                >
                  <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#71717A]">
                    {isOpen ? 'Grounded response' : 'Usual reflex'}
                  </span>
                  <p className="font-serif italic text-[17px] sm:text-[18.5px] leading-[1.5] text-[#18181B]">
                    {isOpen
                      ? '"Thank you. That genuinely means a lot to hear."'
                      : '"Oh, don\'t be daft, anyone could have done that. I actually messed up half of it."'}
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Quiet Client Reflection Prompt */}
          <section
            aria-label="Personal reflection prompt"
            className="mt-10 sm:mt-12 p-5 sm:p-6 rounded-2xl bg-[#FAF9F5] border border-stone-200/90 max-w-3xl space-y-1.5"
          >
            <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#2D5A43] font-medium">
              SOMETHING TO BRING INTO THE ROOM
            </p>
            <p className="font-serif italic text-[18px] sm:text-[20px] leading-[1.55] text-[#18181B]">
              Which of the five rules is loudest for you: asking for warmth when you need it, or letting a genuine compliment actually land?
            </p>
          </section>

          {/* Closing CTA */}
          <section className="mt-10 sm:mt-12 pt-8 border-t border-[#E4E4E7] max-w-3xl space-y-4">
            <p className="text-[15px] sm:text-[16px] leading-[1.7] text-[#71717A]">
              If you&apos;d like space to explore how you handle warmth, boundaries and self-worth in your own life, you can arrange a{' '}
              <a
                href="/contact"
                onClick={(e) => {
                  if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                    e.preventDefault();
                    playSoftThump('bright');
                    onGoToContact();
                  }
                }}
                className="text-[#18181B] border-b border-[#18181B]/45 hover:border-[#2D5A43] transition-colors"
              >
                free initial consultation
              </a>{' '}
              in Willerby or online across the UK.
            </p>
            <div className="flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={() => {
                  playSoftThump('bright');
                  onGoToContact();
                }}
                className="inline-flex items-center gap-2 text-[14px] sm:text-[15px] font-medium text-[#18181B] hover:text-[#2D5A43] border-b border-[#18181B] hover:border-[#2D5A43] pb-0.5 transition-colors cursor-pointer group"
              >
                <span>Book a free initial consultation</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1" />
              </button>
              <button
                type="button"
                onClick={() => {
                  playSoftThump('default');
                  onGoToFees();
                }}
                className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#71717A] hover:text-[#18181B] transition-colors cursor-pointer"
              >
                <span>View fees (£30)</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
