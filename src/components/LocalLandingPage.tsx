import React from 'react';
import { ArrowRight, MapPin } from 'lucide-react';
import { playSoftThump } from '../utils/sound.ts';
import { MobileBrandHeader } from './MobileBrandHeader.tsx';
import { LandingPageContent } from '../data/landingPages.ts';

export interface LocalLandingPageProps {
  content: LandingPageContent;
  onBackToLanding: () => void;
  onGoToAboutLiam: () => void;
  onGoToPractice: () => void;
  onGoToTaTheory: () => void;
  onGoToPacModel: () => void;
  onGoToDramaTriangle: () => void;
  onGoToLifeScripts: () => void;
  onGoToFees: () => void;
  onGoToContact: () => void;
  onOpenLocation?: () => void;
  onSwitchAlternatePage: () => void;
  alternatePageLabel: string;
}

export const LocalLandingPage: React.FC<LocalLandingPageProps> = ({
  content,
  onBackToLanding,
  onGoToAboutLiam,
  onGoToPractice,
  onGoToTaTheory,
  onGoToPacModel,
  onGoToDramaTriangle,
  onGoToLifeScripts,
  onGoToFees,
  onGoToContact,
  onOpenLocation,
  onSwitchAlternatePage,
  alternatePageLabel,
}) => {
  return (
    <div
      id={`${content.route}-page`}
      className="w-full flex-1 h-full min-h-0 flex flex-col relative overflow-hidden bg-transparent text-[#18181B] select-text font-sans"
    >
      <div className="flex-1 w-full min-h-0 overflow-y-auto custom-scrollbar">
        <div className="lg:hidden px-3 pt-1 pb-2 border-b border-stone-200/70 bg-transparent relative z-50">
          <MobileBrandHeader
            activeView="practice"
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
          <header className="max-w-3xl space-y-3.5 sm:space-y-4">
            <p className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.22em] text-[#71717A] font-medium">
              {content.kicker}
            </p>
            <h1 className="text-[30px] sm:text-[42px] lg:text-[48px] font-medium tracking-tight leading-[1.1] text-[#18181B] text-balance">
              {content.headline}
            </h1>
            <div className="space-y-3 pt-1">
              {content.intro.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="text-[15.5px] sm:text-[17px] leading-[1.7] text-[#52525B] font-normal max-w-[64ch]"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </header>

          {/* Practical Snapshot Grid */}
          <section
            aria-label="Practical details"
            className="mt-7 sm:mt-8 max-w-3xl grid grid-cols-1 sm:grid-cols-2 gap-3"
          >
            {content.quickFacts.map((fact) => (
              <div
                key={fact.label}
                className="p-4 rounded-2xl bg-white/80 border border-stone-200/85 space-y-1 shadow-2xs"
              >
                <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#71717A]">
                  {fact.label}
                </p>
                <p className="text-[13.5px] sm:text-[14px] font-medium text-[#18181B] leading-snug">
                  {fact.value}
                </p>
              </div>
            ))}
          </section>

          {/* Main Editorial Sections */}
          <div className="mt-10 sm:mt-12 max-w-3xl space-y-9 sm:space-y-10">
            {content.sections.map((section) => (
              <section key={section.heading} className="space-y-3">
                <h2 className="text-[20px] sm:text-[24px] font-medium tracking-tight text-[#18181B]">
                  {section.heading}
                </h2>
                {section.paragraphs.map((p, idx) => (
                  <p
                    key={idx}
                    className="text-[14.5px] sm:text-[15.5px] leading-[1.75] text-stone-700"
                  >
                    {p}
                  </p>
                ))}
                {section.bullets && (
                  <ul className="pt-1 space-y-2 pl-5 list-disc text-[14.5px] sm:text-[15px] leading-[1.65] text-stone-700">
                    {section.bullets.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            {/* Optional Parking Guide Trigger on Willerby page */}
            {onOpenLocation && content.route === 'counselling-willerby-hull' && (
              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => {
                    playSoftThump();
                    onOpenLocation();
                  }}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white hover:bg-[#F2EFE9] border border-stone-300/90 text-xs sm:text-[13px] font-medium text-[#18181B] transition-colors cursor-pointer"
                >
                  <MapPin className="w-3.5 h-3.5 text-stone-600" />
                  <span>Open Willerby Parking &amp; Bus Route Guide</span>
                </button>
              </div>
            )}

            {/* Closing CTA Card */}
            <section className="p-6 sm:p-7 rounded-3xl bg-white/85 border border-stone-200/90 space-y-4 shadow-2xs">
              <div className="space-y-2">
                <h2 className="text-[20px] sm:text-[23px] font-medium tracking-tight text-[#18181B]">
                  {content.closingHeading}
                </h2>
                <p className="text-[14px] sm:text-[15px] leading-[1.7] text-stone-600 max-w-[58ch]">
                  {content.closingText}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    playSoftThump();
                    onGoToContact();
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#18181B] hover:bg-stone-800 text-[#FAF9F5] text-xs sm:text-[13.5px] font-medium transition-colors cursor-pointer"
                >
                  <span>Arrange a Free Intro Chat</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>

                <button
                  type="button"
                  onClick={() => {
                    playSoftThump();
                    onGoToFees();
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#FAF9F5] hover:bg-[#F2EFE9] border border-stone-300/80 text-xs sm:text-[13px] font-medium text-stone-800 transition-colors cursor-pointer"
                >
                  <span>Fees &amp; Practice Details</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    playSoftThump();
                    onSwitchAlternatePage();
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs sm:text-[13px] text-stone-600 hover:text-[#18181B] underline underline-offset-4 transition-colors cursor-pointer"
                >
                  <span>{alternatePageLabel}</span>
                </button>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};
