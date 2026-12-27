import React from 'react';
import { MapPin } from 'lucide-react';

interface FooterProps {
  onOpenPrivacy: () => void;
  onOpenHelpline: () => void;
  onOpenLocation?: () => void;
  onOpenOverview?: () => void;
  onOpenTrialLab?: () => void;
  onGoToWillerbyHull?: () => void;
  onGoToOnlineUk?: () => void;
  layout?: 'row' | 'sidebar';
  isDark?: boolean;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenPrivacy,
  onOpenHelpline,
  onOpenLocation,
  onOpenTrialLab,
  onGoToWillerbyHull,
  onGoToOnlineUk,
  layout = 'row',
  isDark = false,
}) => {
  const isSidebar = layout === 'sidebar';

  return (
    <footer
      id="app-main-footer"
      className={`w-full flex flex-col ${
        isSidebar
          ? 'items-start text-left gap-y-2 py-2 px-1'
          : 'sm:flex-row items-center justify-center sm:justify-between text-center sm:text-left gap-x-4 gap-y-2 py-2 md:py-2.5 px-2 md:px-3'
      } z-30 select-none text-[10.5px] md:text-[11px] transition-colors duration-700 ${
        isDark ? 'text-stone-300' : 'text-[#18181B]'
      }`}
    >
      {/* Left (or Top row in sidebar): Location links & Find Me Parking Guide Trigger */}
      <div
        className={`flex flex-wrap items-center ${
          isSidebar ? 'justify-start' : 'justify-center sm:justify-start'
        } gap-x-2 gap-y-1 font-normal transition-colors duration-700 ${
          isDark ? 'text-stone-400' : 'text-stone-600'
        }`}
      >
        <a
          id="footer-willerby-hull-link"
          href="/counselling-willerby-hull/"
          onClick={(e) => {
            if (onGoToWillerbyHull) {
              e.preventDefault();
              onGoToWillerbyHull();
            }
          }}
          className={`whitespace-nowrap opacity-85 hover:opacity-100 transition-all hover:underline ${
            isDark ? 'hover:text-white' : 'hover:text-[#18181B]'
          }`}
        >
          Willerby &amp; Hull
        </a>
        <span className={isDark ? 'text-stone-700' : 'text-stone-300'}>•</span>
        <a
          id="footer-online-uk-link"
          href="/online-counselling-uk/"
          onClick={(e) => {
            if (onGoToOnlineUk) {
              e.preventDefault();
              onGoToOnlineUk();
            }
          }}
          className={`whitespace-nowrap opacity-85 hover:opacity-100 transition-all hover:underline ${
            isDark ? 'hover:text-white' : 'hover:text-[#18181B]'
          }`}
        >
          Online UK (£30)
        </a>
        <span className={isDark ? 'text-stone-700' : 'text-stone-300'}>•</span>
        {onOpenLocation ? (
          <button
            id="footer-find-me-parking-btn"
            onClick={onOpenLocation}
            className={`whitespace-nowrap inline-flex items-center gap-1 opacity-80 hover:opacity-100 transition-all cursor-pointer hover:underline ${
              isDark ? 'hover:text-white' : 'hover:text-[#18181B]'
            }`}
            aria-label="Open Location, Parking and Commute Guide"
          >
            <MapPin className="w-3 h-3 text-stone-500 shrink-0" />
            <span>Find Me &amp; Parking</span>
          </button>
        ) : (
          <a
            id="footer-find-me-maps-link"
            href="https://www.google.com/maps/place/Talk+With+Liam/@53.7570981,-0.451291,17z/data=!3m1!4b1!4m6!3m5!1s0x4878c1bd4df063e7:0x6dd2a9885229174d!8m2!3d53.7570982!4d-0.4464255!16s%2Fg%2F11z1zsmj7z?entry=ttu&g_ep=EgoyMDI2MDgxOS4wIKXMDSoASAFQAw%3D%3D"
            target="_blank"
            rel="noopener noreferrer"
            className={`whitespace-nowrap inline-flex items-center gap-1 opacity-80 hover:opacity-100 transition-all cursor-pointer hover:underline ${
              isDark ? 'hover:text-white' : 'hover:text-[#18181B]'
            }`}
            aria-label="Open Talk With Liam on Google Maps"
          >
            <MapPin className="w-3 h-3 text-stone-500 shrink-0" />
            <span>Find Me &amp; Parking</span>
          </a>
        )}
      </div>

      {/* Right (or Bottom row in sidebar): Privacy Policy & Crisis Support */}
      <div
        className={`flex flex-wrap items-center ${
          isSidebar ? 'justify-start' : 'justify-center sm:justify-end'
        } gap-x-2.5 gap-y-1 transition-colors duration-700 ${
          isDark ? 'text-stone-400' : 'text-[#71717A]'
        }`}
      >
        <button
          id="footer-privacy-policy-btn"
          onClick={onOpenPrivacy}
          className={`whitespace-nowrap uppercase tracking-[0.08em] opacity-80 hover:opacity-100 transition-all cursor-pointer ${
            isDark ? 'hover:text-white' : 'hover:text-[#18181B]'
          }`}
          aria-label="View Privacy & Data Protection Policy"
        >
          Privacy Policy
        </button>

        <span className={isDark ? 'text-stone-700' : 'text-stone-300'}>•</span>

        <button
          id="footer-crisis-helpline-btn"
          onClick={onOpenHelpline}
          className={`whitespace-nowrap uppercase tracking-[0.08em] opacity-80 hover:opacity-100 transition-all cursor-pointer ${
            isDark ? 'hover:text-white' : 'hover:text-[#18181B]'
          }`}
          aria-label="Confidential 24/7 Crisis Resources"
        >
          Confidential Support
        </button>

        {onOpenTrialLab && (
          <button
            id="footer-trial-dot-btn"
            type="button"
            onClick={onOpenTrialLab}
            className={`px-1.5 py-1 -mx-1 font-semibold text-[13px] leading-none transition-colors cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-[#18181B] rounded-xs ${
              isDark
                ? 'text-stone-300 hover:text-white'
                : 'text-[#3F3F46] hover:text-[#18181B]'
            }`}
            aria-label="Open private trial page"
          >
            .
          </button>
        )}
      </div>
    </footer>
  );
};


