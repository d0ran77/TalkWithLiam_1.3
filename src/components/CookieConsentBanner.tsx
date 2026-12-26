import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldCheck } from 'lucide-react';

interface CookieConsentBannerProps {
  visible: boolean;
  onAccept: () => void;
  onDecline: () => void;
  onOpenPrivacy: () => void;
}

export const CookieConsentBanner: React.FC<CookieConsentBannerProps> = ({
  visible,
  onAccept,
  onDecline,
  onOpenPrivacy,
}) => {
  return (
    <AnimatePresence>
      {visible && (
        <motion.aside
          id="cookie-consent-banner"
          role="dialog"
          aria-live="polite"
          aria-label="Analytics cookie preferences"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-4 left-4 right-4 sm:right-auto sm:bottom-6 sm:left-6 z-40 sm:max-w-[360px] rounded-2xl bg-[#FAF9F5]/95 backdrop-blur-md border border-stone-200/95 p-4 shadow-[0_14px_34px_-10px_rgba(24,24,27,0.18),0_4px_12px_-4px_rgba(24,24,27,0.08)]"
        >
          <div className="flex items-start gap-2.5">
            <div className="mt-0.5 p-1.5 rounded-full bg-stone-100 border border-stone-200/70 text-stone-700 shrink-0">
              <ShieldCheck className="w-3.5 h-3.5" />
            </div>
            <div className="space-y-2.5 flex-1">
              <p className="text-[12px] sm:text-[12.5px] leading-relaxed text-stone-700">
                Optional Google Analytics cookies help me see which pages visitors find useful. No
                advertising trackers, and you can change this anytime in the{' '}
                <button
                  type="button"
                  onClick={onOpenPrivacy}
                  className="underline underline-offset-2 text-[#18181B] hover:text-stone-600 transition-colors cursor-pointer"
                >
                  Privacy Policy
                </button>
                .
              </p>

              <div className="flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={onDecline}
                  className="px-3 py-1.5 rounded-full border border-stone-300/90 bg-white hover:bg-stone-100 text-[11.5px] font-medium text-stone-700 transition-colors cursor-pointer"
                >
                  Decline
                </button>
                <button
                  type="button"
                  onClick={onAccept}
                  className="px-3.5 py-1.5 rounded-full bg-[#18181B] hover:bg-stone-800 text-[11.5px] font-medium text-[#FAF9F5] transition-colors cursor-pointer"
                >
                  Accept
                </button>
              </div>
            </div>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
};
