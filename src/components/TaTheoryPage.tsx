import React from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { playSoftThump } from '../utils/sound.ts';
import { MobileBrandHeader } from './MobileBrandHeader.tsx';
import {
  TA_THEORY_INTRO,
  TA_CORE_BELIEFS,
  TA_THEORY_GUIDES,
  TaTheoryGuideId,
  TaTheoryGlyphId,
} from '../data/taTheory.ts';

export interface TaTheoryPageProps {
  onBackToLanding: () => void;
  onGoToAboutLiam: () => void;
  onGoToPractice: () => void;
  onSelectGuide: (guideId: TaTheoryGuideId) => void;
  onGoToFees: () => void;
  onGoToContact: () => void;
}

const GuideGlyph: React.FC<{ glyph: TaTheoryGlyphId }> = ({ glyph }) => {
  if (glyph === 'pac') {
    return (
      <svg
        className="w-6 h-6 text-[#18181B]"
        viewBox="0 0 28 28"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.45"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="14" cy="6.2" r="3.4" />
        <circle cx="14" cy="14" r="3.4" fill="currentColor" fillOpacity="0.1" />
        <circle cx="14" cy="21.8" r="3.4" />
      </svg>
    );
  }

  if (glyph === 'waves') {
    return (
      <svg
        className="w-6 h-6 text-[#18181B]"
        viewBox="0 0 28 28"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.45"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="14" cy="7.2" r="2.6" fill="currentColor" fillOpacity="0.1" />
        <path d="M4.5 14.5 Q 9.25 12 14 14.5 T 23.5 14.5" />
        <line x1="14" y1="14.5" x2="14" y2="20" />
        <rect x="9.5" y="20" width="9" height="3.6" rx="1.5" fill="currentColor" fillOpacity="0.12" />
      </svg>
    );
  }

  if (glyph === 'strokes') {
    return (
      <svg
        className="w-6 h-6 text-[#18181B]"
        viewBox="0 0 28 28"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.45"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="9.5" cy="14" r="4" fill="currentColor" fillOpacity="0.08" />
        <circle cx="18.5" cy="14" r="4" fill="currentColor" fillOpacity="0.14" />
        <path d="M13.5 14 L14.5 14" />
      </svg>
    );
  }

  if (glyph === 'grid') {
    return (
      <svg
        className="w-6 h-6 text-[#18181B]"
        viewBox="0 0 28 28"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.45"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="5" y="5" width="7.5" height="7.5" rx="1.5" />
        <rect x="15.5" y="5" width="7.5" height="7.5" rx="1.5" fill="currentColor" fillOpacity="0.14" />
        <rect x="5" y="15.5" width="7.5" height="7.5" rx="1.5" />
        <rect x="15.5" y="15.5" width="7.5" height="7.5" rx="1.5" />
      </svg>
    );
  }

  if (glyph === 'clock') {
    return (
      <svg
        className="w-6 h-6 text-[#18181B]"
        viewBox="0 0 28 28"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.45"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="14" cy="14" r="8.5" fill="currentColor" fillOpacity="0.06" />
        <path d="M14 9.5 V14 L17.5 16" />
      </svg>
    );
  }

  return (
    <svg
      className="w-6 h-6 text-[#18181B]"
      viewBox="0 0 28 28"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.45"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <polygon points="14,5.5 23,21.5 5,21.5" fill="currentColor" fillOpacity="0.06" />
      <circle cx="14" cy="5.5" r="1.5" fill="currentColor" stroke="none" />
      <circle cx="23" cy="21.5" r="1.5" fill="currentColor" stroke="none" />
      <circle cx="5" cy="21.5" r="1.5" fill="currentColor" stroke="none" />
    </svg>
  );
};

export const TaTheoryPage: React.FC<TaTheoryPageProps> = ({
  onBackToLanding,
  onGoToAboutLiam,
  onGoToPractice,
  onSelectGuide,
  onGoToFees,
  onGoToContact,
}) => {
  return (
    <div
      id="ta-theory-dedicated-page"
      className="w-full flex-1 h-full min-h-0 flex flex-col relative overflow-hidden bg-transparent text-[#18181B] select-text font-sans"
    >
      {/* Scrollable Main Canvas */}
      <div className="flex-1 w-full min-h-0 overflow-y-auto custom-scrollbar">
        {/* Uniform Mobile Header (< lg): Exact same style as About, Practice, PAC & Drama Triangle */}
        <div className="lg:hidden px-3 pt-1 pb-2 border-b border-stone-200/70 bg-transparent relative z-50">
          <MobileBrandHeader
            activeView="ta-theory"
            onBrandClick={onBackToLanding}
            onGoToAbout={onGoToAboutLiam}
            onGoToPractice={onGoToPractice}
            onGoToTaTheory={() => {}}
            onGoToPacModel={() => onSelectGuide('pac-model')}
            onGoToDramaTriangle={() => onSelectGuide('drama-triangle')}
            onGoToLifeScripts={() => onSelectGuide('life-scripts')}
            onGoToContact={onGoToContact}
          />
        </div>

        <div className="w-full max-w-5xl mx-auto lg:mx-0 lg:max-w-none px-5 sm:px-8 lg:px-10 xl:px-12 pt-6 sm:pt-8 lg:pt-8 pb-24 sm:pb-28 lg:pb-20">
          {/* 1. Plain-English Overview Header */}
          <header className="max-w-3xl space-y-3.5 sm:space-y-4">
            <p className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.22em] text-[#71717A] font-medium">
              {TA_THEORY_INTRO.kicker}
            </p>
            <h1 className="text-[30px] sm:text-[42px] lg:text-[48px] font-medium tracking-tight leading-[1.1] text-[#18181B] text-balance">
              {TA_THEORY_INTRO.headline}
            </h1>
            <p className="text-[15.5px] sm:text-[17.5px] leading-[1.7] text-[#71717A] font-normal max-w-[64ch]">
              {TA_THEORY_INTRO.lede}
            </p>
            <div className="pt-1.5 space-y-3 text-[14.5px] sm:text-[15.5px] leading-[1.72] text-[#18181B]/80 max-w-[64ch]">
              {TA_THEORY_INTRO.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </header>

          {/* 1b. Plain-English "Where do you recognise yourself?" Chooser */}
          <section
            aria-labelledby="ta-chooser-heading"
            className="mt-8 sm:mt-10 pt-7 sm:pt-8 border-t border-stone-900/10 space-y-4"
          >
            <div className="space-y-1.5">
              <p
                id="ta-chooser-heading"
                className="font-mono text-[10.5px] sm:text-[11px] uppercase tracking-[0.2em] text-[#2D5A43] font-medium"
              >
                NOT SURE WHERE TO START?
              </p>
              <h2 className="text-[19px] sm:text-[22px] font-medium tracking-tight text-[#18181B]">
                Where do you recognise yourself?
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {TA_THEORY_GUIDES.map((guide) => (
                <button
                  key={`chooser-${guide.id}`}
                  type="button"
                  onClick={() => {
                    playSoftThump('default');
                    onSelectGuide(guide.id);
                  }}
                  className="group text-left p-4 rounded-2xl bg-white/80 hover:bg-white border border-stone-200/90 hover:border-[#18181B]/40 shadow-2xs transition-all flex items-center justify-between gap-3 cursor-pointer"
                >
                  <div className="space-y-1">
                    <p className="text-[14px] sm:text-[15px] font-medium text-[#18181B] leading-snug">
                      {guide.chooserPrompt}
                    </p>
                    <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#71717A]">
                      Go to {guide.title}
                    </p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-stone-400 group-hover:text-[#18181B] group-hover:translate-x-0.5 transition-all shrink-0" />
                </button>
              ))}
            </div>
          </section>

          {/* 2. Core TA Beliefs Strip (3 Editorial Pillars) */}
          <section
            aria-labelledby="ta-core-beliefs-heading"
            className="mt-8 sm:mt-10 pt-7 sm:pt-8 border-t border-stone-900/10"
          >
            <div className="space-y-1.5 mb-5 sm:mb-6">
              <p
                id="ta-core-beliefs-heading"
                className="font-mono text-[10.5px] sm:text-[11px] uppercase tracking-[0.2em] text-[#71717A] font-medium"
              >
                CORE BELIEFS IN TA
              </p>
              <h2 className="text-[19px] sm:text-[22px] font-medium tracking-tight text-[#18181B] leading-[1.3]">
                Three ideas that sit underneath the work
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
              {TA_CORE_BELIEFS.map((belief) => (
                <div
                  key={belief.index}
                  className="pt-4 border-t border-stone-900/10 space-y-2"
                >
                  <span className="block font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#71717A]">
                    {belief.index}
                  </span>
                  <h3 className="text-[16.5px] sm:text-[17.5px] font-medium tracking-tight text-[#18181B]">
                    {belief.title}
                  </h3>
                  <p className="text-[14px] sm:text-[14.5px] leading-[1.68] text-[#71717A]">
                    {belief.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* 3. Interactive Guides Grid (Extensible Data-Driven Registry) */}
          <section
            aria-labelledby="ta-guides-heading"
            className="mt-9 sm:mt-11 pt-7 sm:pt-8 border-t border-stone-900/10"
          >
            <div className="space-y-1.5 mb-5 sm:mb-6">
              <p className="font-mono text-[10.5px] sm:text-[11px] uppercase tracking-[0.2em] text-[#71717A] font-medium">
                INTERACTIVE GUIDES
              </p>
              <h2
                id="ta-guides-heading"
                className="text-[20px] sm:text-[24px] font-medium tracking-tight text-[#18181B] leading-[1.25]"
              >
                Choose a model to explore
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-5">
              {TA_THEORY_GUIDES.map((guide) => (
                <a
                  key={guide.id}
                  href={guide.href}
                  onClick={(e) => {
                    if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                      e.preventDefault();
                      playSoftThump('bright');
                      onSelectGuide(guide.id);
                    }
                  }}
                  className="group flex flex-col justify-between rounded-2xl p-5 sm:p-6 bg-white/50 hover:bg-white/80 border border-white/85 ring-1 ring-[#18181B]/[0.07] hover:ring-[#18181B]/[0.18] shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_4px_16px_-6px_rgba(24,24,27,0.05)] hover:shadow-[0_12px_28px_-10px_rgba(24,24,27,0.12)] transition-all duration-200 hover:-translate-y-0.5 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#18181B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF9F5]"
                >
                  <div className="space-y-3.5">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#71717A]">
                        <span className="text-[#18181B] font-medium">{guide.indexLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span>{guide.kicker}</span>
                      </div>

                      <div className="w-10 h-10 rounded-xl border border-stone-900/10 bg-[#FAF9F5]/85 flex items-center justify-center shrink-0 transition-colors duration-200 group-hover:border-stone-900/25 group-hover:bg-white">
                        <GuideGlyph glyph={guide.glyph} />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <h3 className="text-[20px] sm:text-[22px] font-medium tracking-tight text-[#18181B] group-hover:text-[#2D5A43] transition-colors">
                        {guide.title}
                      </h3>
                      <p className="font-serif italic text-[14.5px] sm:text-[15.5px] text-[#71717A] leading-snug">
                        {guide.subtitle}
                      </p>
                    </div>

                    <p className="text-[14.5px] sm:text-[15px] leading-[1.68] text-[#18181B]/80">
                      {guide.description}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-stone-900/10 flex items-center justify-between gap-3">
                    <span className="text-[13.5px] sm:text-[14px] font-medium text-[#18181B] group-hover:text-[#2D5A43] transition-colors">
                      {guide.ctaLabel}
                    </span>
                    <ArrowRight
                      className="w-4 h-4 text-[#71717A] group-hover:text-[#2D5A43] transition-transform duration-150 group-hover:translate-x-1 shrink-0"
                      aria-hidden="true"
                    />
                  </div>
                </a>
              ))}
            </div>
          </section>

          {/* 4. Low-Pressure Closing Note (Matching PacModelPage & DramaTrianglePage) */}
          <section
            aria-label="Closing note and initial chat"
            className="mt-10 sm:mt-12 pt-8 border-t border-stone-900/10 max-w-3xl space-y-4"
          >
            <p className="text-[15px] sm:text-[16px] leading-[1.7] text-[#71717A]">
              Theory is only ever useful if it helps real life feel a little clearer. If you would like space to explore how these patterns show up for you, you can look through{' '}
              <a
                href="/fees/"
                onClick={(e) => {
                  if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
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
                  if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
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
            </div>

            <p className="pt-2 font-mono text-[10.5px] leading-[1.6] text-[#71717A]/90">
              Psychoeducation resources by Liam Doran (UKCP Trainee Psychotherapeutic Counsellor) for personal reflection, not a replacement for individual clinical assessment or urgent crisis care.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default TaTheoryPage;
