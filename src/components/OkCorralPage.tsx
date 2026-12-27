import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { playSoftThump } from '../utils/sound.ts';
import { MobileBrandHeader } from './MobileBrandHeader.tsx';
import { OK_CORRAL_POSITIONS, OkCorralId } from '../data/okCorral.ts';

export interface OkCorralPageProps {
  onBackToLanding: () => void;
  onGoToAboutLiam: () => void;
  onGoToPractice: () => void;
  onGoToTaTheory: () => void;
  onGoToPacModel: () => void;
  onGoToDramaTriangle: () => void;
  onGoToLifeScripts: () => void;
  onGoToStrokeEconomy: () => void;
  onGoToTimeStructuring: () => void;
  onGoToFees: () => void;
  onGoToContact: () => void;
}

const BREATH_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const OkCorralPage: React.FC<OkCorralPageProps> = ({
  onBackToLanding,
  onGoToAboutLiam,
  onGoToPractice,
  onGoToTaTheory,
  onGoToPacModel,
  onGoToDramaTriangle,
  onGoToLifeScripts,
  onGoToStrokeEconomy,
  onGoToTimeStructuring,
  onGoToFees,
  onGoToContact,
}) => {
  const [selectedId, setSelectedId] = useState<OkCorralId>('not-ok-ok');
  const active = OK_CORRAL_POSITIONS.find((p) => p.id === selectedId) ?? OK_CORRAL_POSITIONS[0];
  const isHealthy = active.tone === 'healthy';

  return (
    <div
      id="ok-corral-dedicated-page"
      className="w-full flex-1 h-full min-h-0 flex flex-col relative overflow-hidden bg-transparent text-[#18181B] select-text font-sans"
    >
      <div className="flex-1 w-full min-h-0 overflow-y-auto custom-scrollbar">
        <div className="lg:hidden px-3 pt-1 pb-2 border-b border-stone-200/70 bg-transparent relative z-50">
          <MobileBrandHeader
            activeView="ok-corral"
            onBrandClick={onBackToLanding}
            onGoToAbout={onGoToAboutLiam}
            onGoToPractice={onGoToPractice}
            onGoToTaTheory={onGoToTaTheory}
            onGoToPacModel={onGoToPacModel}
            onGoToDramaTriangle={onGoToDramaTriangle}
            onGoToLifeScripts={onGoToLifeScripts}
            onGoToStrokeEconomy={onGoToStrokeEconomy}
            onGoToOkCorral={() => {}}
            onGoToTimeStructuring={onGoToTimeStructuring}
            onGoToContact={onGoToContact}
          />
        </div>

        <div className="w-full max-w-5xl mx-auto lg:mx-0 lg:max-w-none px-5 sm:px-8 lg:px-10 xl:px-12 pt-6 sm:pt-8 lg:pt-8 pb-24 sm:pb-28 lg:pb-20">
          {/* Header */}
          <header className="max-w-2xl space-y-3.5 sm:space-y-4">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[11px] uppercase tracking-[0.18em] text-[#71717A]">
              <span>FRANKLIN ERNST</span>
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
              The OK Corral.
            </h1>

            <p className="text-[15px] sm:text-[17px] leading-[1.7] text-[#52525B] font-normal max-w-[64ch]">
              In Transactional Analysis, your &ldquo;life position&rdquo; is the quiet baseline you hold about your own worth compared to everyone else&apos;s. We don&apos;t stay frozen in one box forever. Under pressure, most of us drift into a familiar defensive corner.
            </p>
          </header>

          {/* 01. Interactive 2x2 Quadrant */}
          <section className="mt-8 sm:mt-10 pt-7 sm:pt-8 border-t border-[#E4E4E7] space-y-5">
            <div className="max-w-2xl space-y-2">
              <p className="font-mono text-[10.5px] sm:text-[11px] uppercase tracking-[0.2em] text-[#71717A] font-medium">
                01 · THE FOUR LIFE POSITIONS
              </p>
              <h2 className="text-[22px] sm:text-[26px] font-medium tracking-tight text-[#18181B]">
                Where do you drift when tension rises?
              </h2>
              <p className="text-[14.5px] sm:text-[15.5px] leading-[1.7] text-[#52525B]">
                Tap any of the four corners below to see how that stance sounds in your head, feels in your body and how to come back to level ground.
              </p>
            </div>

            <div className="rounded-3xl bg-white/80 border border-stone-200/90 p-5 sm:p-7 shadow-[0_8px_30px_rgba(24,24,27,0.04)] grid grid-cols-1 xl:grid-cols-12 gap-6 xl:gap-8 items-stretch">
              {/* 2x2 Quadrant Grid */}
              <div className="xl:col-span-6 flex flex-col justify-center">
                <div className="grid grid-cols-2 gap-3">
                  {/* Top-Left: I'm Not OK, You're OK */}
                  {[
                    OK_CORRAL_POSITIONS[1],
                    OK_CORRAL_POSITIONS[0],
                    OK_CORRAL_POSITIONS[3],
                    OK_CORRAL_POSITIONS[2],
                  ].map((pos) => {
                    const isSelected = pos.id === selectedId;
                    const isOkOk = pos.id === 'ok-ok';
                    return (
                      <motion.button
                        key={pos.id}
                        type="button"
                        whileTap={{ scale: 0.98 }}
                        onClick={() => {
                          playSoftThump(isOkOk ? 'bright' : 'default');
                          setSelectedId(pos.id);
                        }}
                        aria-pressed={isSelected}
                        className={`p-4 sm:p-5 rounded-2xl border text-left transition-all cursor-pointer flex flex-col justify-between min-h-[116px] sm:min-h-[130px] ${
                          isSelected
                            ? isOkOk
                              ? 'bg-[#2D5A43] text-[#FAF9F5] border-[#2D5A43] shadow-[0_10px_24px_rgba(45,90,67,0.22)]'
                              : 'bg-[#18181B] text-[#FAF9F5] border-[#18181B] shadow-[0_10px_24px_rgba(24,24,27,0.18)]'
                            : isOkOk
                              ? 'bg-[#2D5A43]/[0.05] text-[#18181B] border-[#2D5A43]/30 hover:border-[#2D5A43]'
                              : 'bg-[#FAF9F5] text-[#18181B] border-stone-200/90 hover:border-stone-400'
                        }`}
                      >
                        <span
                          className={`font-mono text-[10px] uppercase tracking-[0.14em] ${
                            isSelected
                              ? 'text-[#FAF9F5]/80'
                              : isOkOk
                                ? 'text-[#2D5A43]'
                                : 'text-[#71717A]'
                          }`}
                        >
                          {pos.shortLabel}
                        </span>
                        <span className="text-[14.5px] sm:text-[16px] font-semibold leading-snug">
                          {pos.title}
                        </span>
                      </motion.button>
                    );
                  })}
                </div>
                <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#71717A] text-center mt-3.5">
                  Franklin Ernst&apos;s OK Corral · Tap any quadrant
                </p>
              </div>

              {/* Detail Panel */}
              <div className="xl:col-span-6 flex flex-col justify-between">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={active.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.24, ease: BREATH_EASE }}
                    className="space-y-4"
                  >
                    <div className="space-y-1 pb-3 border-b border-stone-200/80">
                      <span
                        className={`font-mono text-[10.5px] uppercase tracking-[0.16em] font-medium ${
                          isHealthy ? 'text-[#2D5A43]' : 'text-[#71717A]'
                        }`}
                      >
                        {active.ernstAction} · {active.shortLabel.toUpperCase()}
                      </span>
                      <h3 className="text-[20px] sm:text-[23px] font-semibold tracking-tight text-[#18181B]">
                        {active.title}
                      </h3>
                    </div>

                    <div
                      className={`p-4 rounded-2xl border space-y-2 ${
                        isHealthy
                          ? 'bg-[#F0FDF4]/70 border-[#2D5A43]/30'
                          : 'bg-[#FAF9F5] border-stone-200/90'
                      }`}
                    >
                      <p className="font-serif italic text-[17.5px] sm:text-[19px] leading-[1.5] text-[#18181B]">
                        {active.innerVoice}
                      </p>
                      <p className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#71717A]">
                        In the body: {active.inTheBody}
                      </p>
                    </div>

                    <p className="text-[14px] sm:text-[15px] leading-[1.7] text-stone-700">
                      {active.everydayPattern}
                    </p>

                    <div className="p-3.5 rounded-xl bg-[#2D5A43]/[0.06] border border-[#2D5A43]/25">
                      <p className="text-[13.5px] sm:text-[14px] leading-[1.65] text-[#18181B]">
                        {active.adultShift}
                      </p>
                    </div>
                  </motion.div>
                </AnimatePresence>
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
              When you walk into a tense room, do you tend to shrink one-down, armour up one-up, or shut down completely?
            </p>
          </section>

          {/* Closing CTA */}
          <section className="mt-10 sm:mt-12 pt-8 border-t border-[#E4E4E7] max-w-3xl space-y-4">
            <p className="text-[15px] sm:text-[16px] leading-[1.7] text-[#71717A]">
              Therapy works from an &ldquo;I&apos;m OK, You&apos;re OK&rdquo; baseline from day one. If you want grounded, Adult-to-Adult space to work through old relational habits, you can arrange a{' '}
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
