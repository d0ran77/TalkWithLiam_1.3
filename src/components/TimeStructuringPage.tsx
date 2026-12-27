import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { playSoftThump } from '../utils/sound.ts';
import { MobileBrandHeader } from './MobileBrandHeader.tsx';
import { TIME_STRUCTURING_MODES } from '../data/timeStructuring.ts';

export interface TimeStructuringPageProps {
  onBackToLanding: () => void;
  onGoToAboutLiam: () => void;
  onGoToPractice: () => void;
  onGoToTaTheory: () => void;
  onGoToPacModel: () => void;
  onGoToDramaTriangle: () => void;
  onGoToLifeScripts: () => void;
  onGoToStrokeEconomy: () => void;
  onGoToOkCorral: () => void;
  onGoToFees: () => void;
  onGoToContact: () => void;
}

const BREATH_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const TimeStructuringPage: React.FC<TimeStructuringPageProps> = ({
  onBackToLanding,
  onGoToAboutLiam,
  onGoToPractice,
  onGoToTaTheory,
  onGoToPacModel,
  onGoToDramaTriangle,
  onGoToLifeScripts,
  onGoToStrokeEconomy,
  onGoToOkCorral,
  onGoToFees,
  onGoToContact,
}) => {
  const [activeIndex, setActiveIndex] = useState<number>(3); // Start on Activities ("busy yet lonely")
  const active = TIME_STRUCTURING_MODES[activeIndex];
  const isIntimacy = active.id === 'intimacy';
  const isGames = active.id === 'games';

  return (
    <div
      id="time-structuring-dedicated-page"
      className="w-full flex-1 h-full min-h-0 flex flex-col relative overflow-hidden bg-transparent text-[#18181B] select-text font-sans"
    >
      <div className="flex-1 w-full min-h-0 overflow-y-auto custom-scrollbar">
        <div className="lg:hidden px-3 pt-1 pb-2 border-b border-stone-200/70 bg-transparent relative z-50">
          <MobileBrandHeader
            activeView="time-structuring"
            onBrandClick={onBackToLanding}
            onGoToAbout={onGoToAboutLiam}
            onGoToPractice={onGoToPractice}
            onGoToTaTheory={onGoToTaTheory}
            onGoToPacModel={onGoToPacModel}
            onGoToDramaTriangle={onGoToDramaTriangle}
            onGoToLifeScripts={onGoToLifeScripts}
            onGoToStrokeEconomy={onGoToStrokeEconomy}
            onGoToOkCorral={onGoToOkCorral}
            onGoToTimeStructuring={() => {}}
            onGoToContact={onGoToContact}
          />
        </div>

        <div className="w-full max-w-5xl mx-auto lg:mx-0 lg:max-w-none px-5 sm:px-8 lg:px-10 xl:px-12 pt-6 sm:pt-8 lg:pt-8 pb-24 sm:pb-28 lg:pb-20">
          {/* Header */}
          <header className="max-w-2xl space-y-3.5 sm:space-y-4">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[11px] uppercase tracking-[0.18em] text-[#71717A]">
              <span>ERIC BERNE</span>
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
              Time Structuring.
            </h1>

            <p className="text-[15px] sm:text-[17px] leading-[1.7] text-[#52525B] font-normal max-w-[64ch]">
              Ever wondered how you can be flat-out busy all week, surrounded by people, and still go to bed feeling strangely lonely? Eric Berne mapped six ways humans fill time, moving from the safest distance all the way to real intimacy.
            </p>
          </header>

          {/* 01. Interactive 6-Step Spectrum */}
          <section className="mt-8 sm:mt-10 pt-7 sm:pt-8 border-t border-[#E4E4E7] space-y-5">
            <div className="max-w-2xl space-y-2">
              <p className="font-mono text-[10.5px] sm:text-[11px] uppercase tracking-[0.2em] text-[#71717A] font-medium">
                01 · THE SIX WAYS WE FILL TIME
              </p>
              <h2 className="text-[22px] sm:text-[26px] font-medium tracking-tight text-[#18181B]">
                From safe distance to honest closeness.
              </h2>
              <p className="text-[14.5px] sm:text-[15.5px] leading-[1.7] text-[#52525B]">
                Each step along the scale brings more emotional risk and deeper human contact. Tap any step or move the slider to see where most of your week goes.
              </p>
            </div>

            <div className="rounded-3xl bg-white/80 border border-stone-200/90 p-5 sm:p-7 shadow-[0_8px_30px_rgba(24,24,27,0.04)] space-y-6">
              {/* 6-step bar */}
              <div className="space-y-4 pb-5 border-b border-stone-200/80">
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
                  {TIME_STRUCTURING_MODES.map((m, idx) => {
                    const isSelected = idx === activeIndex;
                    return (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => {
                          playSoftThump(m.id === 'intimacy' ? 'bright' : 'default');
                          setActiveIndex(idx);
                        }}
                        className={`p-3 rounded-2xl border text-left transition-all cursor-pointer ${
                          isSelected
                            ? m.id === 'intimacy'
                              ? 'bg-[#2D5A43] text-[#FAF9F5] border-[#2D5A43]'
                              : m.id === 'games'
                                ? 'bg-[#9A3412] text-[#FAF9F5] border-[#9A3412]'
                                : 'bg-[#18181B] text-[#FAF9F5] border-[#18181B]'
                            : 'bg-[#FAF9F5] text-stone-700 border-stone-200/90 hover:border-stone-400'
                        }`}
                      >
                        <span
                          className={`block font-mono text-[10px] ${
                            isSelected ? 'text-[#FAF9F5]/80' : 'text-[#71717A]'
                          }`}
                        >
                          {m.step}
                        </span>
                        <span className="block text-[13px] font-medium mt-0.5">{m.title}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Spectrum Visual Meter */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#71717A]">
                    <span>Safer · Lower vulnerability</span>
                    <span>Deeper · Higher vulnerability</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-stone-200/80 overflow-hidden">
                    <motion.div
                      animate={{ width: `${((activeIndex + 1) / 6) * 100}%` }}
                      transition={{ duration: 0.4, ease: BREATH_EASE }}
                      className={`h-full rounded-full ${
                        isIntimacy ? 'bg-[#2D5A43]' : isGames ? 'bg-[#9A3412]' : 'bg-[#18181B]'
                      }`}
                    />
                  </div>
                </div>
              </div>

              {/* Active Mode Detail */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.24, ease: BREATH_EASE }}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
                >
                  <div className="lg:col-span-7 space-y-4">
                    <div className="space-y-1">
                      <span
                        className={`font-mono text-[10.5px] uppercase tracking-[0.16em] font-medium ${
                          isIntimacy ? 'text-[#2D5A43]' : isGames ? 'text-[#9A3412]' : 'text-[#71717A]'
                        }`}
                      >
                        {active.step} · {active.strokeIntensity}
                      </span>
                      <h3 className="text-[22px] sm:text-[25px] font-semibold tracking-tight text-[#18181B]">
                        {active.title}
                      </h3>
                    </div>

                    <div className="p-4 rounded-2xl bg-[#FAF9F5] border border-stone-200/90 space-y-1">
                      <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#71717A]">
                        In everyday life
                      </span>
                      <p className="text-[14.5px] sm:text-[15.5px] leading-[1.65] text-[#18181B]">
                        {active.everydayExample}
                      </p>
                    </div>
                  </div>

                  <div className="lg:col-span-5 space-y-3">
                    <div className="p-4 rounded-2xl bg-[#2D5A43]/[0.06] border border-[#2D5A43]/25 space-y-1">
                      <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#2D5A43] font-medium">
                        What it gives you
                      </p>
                      <p className="text-[13.5px] sm:text-[14px] leading-[1.65] text-[#18181B]">
                        {active.whatItGives}
                      </p>
                    </div>

                    <div className="p-4 rounded-2xl bg-[#FAF9F5] border border-stone-200/90 space-y-1">
                      <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#71717A] font-medium">
                        The catch
                      </p>
                      <p className="text-[13.5px] sm:text-[14px] leading-[1.65] text-stone-700">
                        {active.theCatch}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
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
              Looking back at your last week, where did most of your hours go, and where did you feel most genuinely met?
            </p>
          </section>

          {/* Closing CTA */}
          <section className="mt-10 sm:mt-12 pt-8 border-t border-[#E4E4E7] max-w-3xl space-y-4">
            <p className="text-[15px] sm:text-[16px] leading-[1.7] text-[#71717A]">
              If you&apos;re tired of staying busy while feeling disconnected, you&apos;re welcome to arrange a{' '}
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
