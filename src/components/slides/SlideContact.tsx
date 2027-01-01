import React, { useRef, useState } from 'react';
import {
  Send,
  CheckCircle2,
  ShieldCheck,
  MapPin,
  Mail,
  Copy,
  Check,
  MessageCircle,
  MessageSquare,
  Car,
  Bus,
  Navigation,
  Loader2,
  RotateCcw,
  ArrowUpRight,
} from 'lucide-react';
import { PRACTICAL_DETAILS } from '../../data/content.ts';
import { ConsultationFormData } from '../../types.ts';
import { BreathReveal } from '../BreathReveal.tsx';
import { useWillerbyRouteGuide } from '../../hooks/useWillerbyRouteGuide.tsx';
import { GroundedMarkdownView, GroundedSourcesList } from '../GroundedMarkdownView.tsx';
import { trackEvent } from '../../utils/analytics.ts';

interface SlideContactProps {
  onCopyEmail: () => void;
  copied: boolean;
  onNavigate: (index: number) => void;
  onOpenPrivacy?: () => void;
  onOpenLocation?: () => void;
  flowMode?: boolean;
  animateFlow?: boolean;
}

export const SlideContact: React.FC<SlideContactProps> = ({
  onCopyEmail,
  copied,
  onOpenPrivacy,
  onOpenLocation,
  flowMode = false,
  animateFlow = false,
}) => {
  const animate = flowMode && animateFlow;
  const hasTrackedFormStart = useRef(false);

  const [formData, setFormData] = useState<ConsultationFormData>({
    name: '',
    email: '',
    phone: '',
    format: 'in-person',
    nextStep: 'free-consultation',
    message: '',
    mathAnswer: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const {
    originInput,
    setOriginInput,
    mode,
    activeResult,
    isLoading: isRouteLoading,
    error: routeError,
    lookupRoute,
    switchMode,
    clearError: clearRouteError,
  } = useWillerbyRouteGuide();

  const formatOptions: Array<{
    value: ConsultationFormData['format'];
    label: string;
    payloadLabel: string;
  }> = [
    { value: 'in-person', label: 'Willerby (in person)', payloadLabel: 'Face to Face (Willerby / Hull)' },
    { value: 'online', label: 'Online', payloadLabel: 'Online Video (UK-Wide)' },
    { value: 'undecided', label: 'Not sure yet', payloadLabel: 'Undecided / Flexible' },
  ];

  const handleEnquiryFormStart = () => {
    if (!hasTrackedFormStart.current) {
      hasTrackedFormStart.current = true;
      trackEvent('enquiry_form_start', { location: 'contact_page' });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!formData.name.trim() || !formData.email.trim()) {
      setErrorMessage('Please enter your name and email address so I can get back to you.');
      return;
    }

    if (!formData.email.includes('@') || !formData.email.includes('.')) {
      setErrorMessage('Please enter a valid email address.');
      return;
    }

    // Silent honeypot check: automated bots fill hidden _gotcha fields, real visitors never see it
    if ((formData.mathAnswer || '').trim().length > 0) {
      setIsSubmitted(true);
      return;
    }

    setIsSubmitting(true);

    try {
      const selectedFormatLabel =
        formatOptions.find((f) => f.value === formData.format)?.payloadLabel || formData.format;
      const trimmedMessage = formData.message.trim();

      const payload = {
        name: formData.name.trim(),
        email: formData.email.trim(),
        _replyto: formData.email.trim(),
        phone: formData.phone?.trim() || 'Not provided',
        formatPreference: selectedFormatLabel,
        inquiryPathway: 'Free Consultation',
        situationOutline:
          trimmedMessage || 'No note added (requesting a free introductory chat).',
        _gotcha: formData.mathAnswer || '',
        _subject: `New Therapy Enquiry: ${formData.name.trim()} (Free Consultation)`,
      };

      const response = await fetch('https://formspree.io/f/xzdnrbbb', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        setIsSubmitted(true);
        trackEvent('generate_lead', {
          channel: 'contact_form',
          session_format: formData.format,
          enquiry_pathway: 'free-consultation',
          has_message: trimmedMessage.length > 0,
        });
      } else {
        const data = await response.json().catch(() => ({}));
        const serverError =
          data?.errors?.map((err: { message: string }) => err.message).join(', ') ||
          'Unable to send your message right now. You can reach me directly on WhatsApp, text or email above.';
        setErrorMessage(serverError);
      }
    } catch {
      setErrorMessage(
        'A connection error occurred. Please try again or reach me directly on WhatsApp, text or email above.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setIsSubmitted(false);
    hasTrackedFormStart.current = false;
    setFormData({
      name: '',
      email: '',
      phone: '',
      format: 'in-person',
      nextStep: 'free-consultation',
      message: '',
      mathAnswer: '',
    });
  };

  const smsHref = `sms:${PRACTICAL_DETAILS.phoneRaw}?body=${encodeURIComponent(
    "Hi Liam, I'd like to arrange a free introductory chat about counselling."
  )}`;

  return (
    <div
      id={flowMode ? undefined : 'slide-contact-content'}
      className={
        flowMode
          ? 'w-full flex flex-col select-text space-y-6'
          : 'h-full flex flex-col justify-between select-text overflow-y-auto custom-scrollbar pr-0.5 sm:pr-2 pb-2 sm:pb-4 space-y-5 sm:space-y-6'
      }
    >
      {!flowMode && (
        <div className="hidden lg:block pt-0.5 border-b border-stone-200/80 pb-3 sm:pb-5 shrink-0">
          <div className="flex items-center space-x-2 mb-1.5 sm:mb-2">
            <span className="font-mono text-[9.5px] sm:text-[10px] md:text-[11px] tracking-widest text-[#71717A] font-semibold">
              [05 / 06]
            </span>
            <span className="w-1 h-1 rounded-full bg-stone-300"></span>
            <span className="text-[9.5px] sm:text-[10px] md:text-[11px] uppercase tracking-[0.16em] font-semibold text-[#71717A]">
              GET IN TOUCH
            </span>
          </div>

          <h1 className="text-[20px] sm:text-[26px] md:text-[32px] lg:text-[36px] leading-[1.1] font-medium tracking-[0.03em] sm:tracking-[0.04em] text-[#18181B] uppercase">
            GET IN TOUCH
          </h1>
        </div>
      )}

      {/* Main Narrative */}
      <div className="flex-1 flex flex-col justify-between space-y-4 sm:space-y-5 text-left">
        {/* Lede Title & Quick Direct Contact Bar (skip duplicate heading/buttons in flowMode) */}
        <BreathReveal enabled={animate} delay={0} yOffset={12}>
          {flowMode ? (
            <p className="text-xs sm:text-[13.5px] text-stone-600 leading-relaxed">
              I reply personally within 24 to 48 hours, with no obligation to book.
            </p>
          ) : (
            <div className="space-y-3">
              <div className="space-y-1.5">
                <h2 className="text-[14.5px] sm:text-[18px] md:text-[20px] leading-[1.35] font-normal tracking-tight text-[#18181B] uppercase">
                  START WITH A{' '}
                  <span className="editorial-mark text-[13.5px] sm:text-[17px] md:text-[19px] normal-case">
                    free introductory chat
                  </span>.
                </h2>
                <p className="text-xs sm:text-[13.5px] text-stone-600 leading-relaxed">
                  I reply personally within 24 to 48 hours, with no obligation to book. Message me directly or use the short form below.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-0.5">
                <a
                  href={
                    PRACTICAL_DETAILS.social.whatsapp ||
                    'https://wa.me/447344145282?text=Hello%20Liam,%20I%27d%20like%20to%20enquire%20about%20counselling.'
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent('contact_click', { channel: 'whatsapp', location: 'contact_page' })
                  }
                  title="Message Liam directly on WhatsApp"
                  className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-2 rounded-xl bg-[#FAF9F5] hover:bg-[#F2EFE9] border border-stone-200/90 text-stone-800 hover:text-[#18181B] transition-colors cursor-pointer text-xs sm:text-[12.5px] font-medium"
                  aria-label="Direct message Liam on WhatsApp"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-[#2D5A43] shrink-0" />
                  <span>WhatsApp</span>
                </a>

                <a
                  href={smsHref}
                  onClick={() =>
                    trackEvent('contact_click', { channel: 'sms', location: 'contact_page' })
                  }
                  title={`Text Liam on ${PRACTICAL_DETAILS.phoneDisplay}`}
                  className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-2 rounded-xl bg-[#FAF9F5] hover:bg-[#F2EFE9] border border-stone-200/90 text-stone-800 hover:text-[#18181B] transition-colors cursor-pointer text-xs sm:text-[12.5px] font-medium"
                  aria-label={`Send a text message to ${PRACTICAL_DETAILS.phoneDisplay}`}
                >
                  <MessageSquare className="w-3.5 h-3.5 text-stone-700 shrink-0" />
                  <span>Text / SMS</span>
                </a>

                <a
                  href={`mailto:${PRACTICAL_DETAILS.email}?subject=${encodeURIComponent('Therapy Enquiry - Talk with Liam')}`}
                  onClick={() =>
                    trackEvent('contact_click', { channel: 'email', location: 'contact_page' })
                  }
                  title={`Email Liam directly at ${PRACTICAL_DETAILS.email}`}
                  className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-2 rounded-xl bg-[#FAF9F5] hover:bg-[#F2EFE9] border border-stone-200/90 text-stone-800 hover:text-[#18181B] transition-colors cursor-pointer text-xs sm:text-[12.5px] font-medium"
                  aria-label={`Send direct email to ${PRACTICAL_DETAILS.email}`}
                >
                  <Mail className="w-3.5 h-3.5 text-stone-700 shrink-0" />
                  <span>Direct Email</span>
                </a>

                <button
                  type="button"
                  onClick={() => {
                    trackEvent('contact_click', { channel: 'email_copy', location: 'contact_page' });
                    onCopyEmail();
                  }}
                  title={`Copy ${PRACTICAL_DETAILS.email} to clipboard`}
                  className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-2 rounded-xl bg-[#FAF9F5] hover:bg-[#F2EFE9] border border-stone-200/90 text-stone-600 hover:text-[#18181B] transition-colors cursor-pointer text-xs sm:text-[12.5px]"
                  aria-label={`Copy email address ${PRACTICAL_DETAILS.email}`}
                >
                  {copied ? (
                    <Check className="w-3.5 h-3.5 text-emerald-700" />
                  ) : (
                    <Copy className="w-3.5 h-3.5 text-stone-500" />
                  )}
                  <span className="text-[11px] sm:text-xs">{copied ? 'Copied' : 'Copy Email'}</span>
                </button>
              </div>
            </div>
          )}
        </BreathReveal>

        {/* Form Container */}
        <BreathReveal enabled={animate} delay={0.08} yOffset={14} className="flex-1 flex flex-col">
          {isSubmitted ? (
            <div className="p-6 sm:p-10 rounded-2xl sm:rounded-3xl bg-[#FAF9F5] border border-stone-200 text-center space-y-4 shadow-xs flex-1 flex flex-col justify-center items-center">
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center mx-auto shadow-xs">
                <CheckCircle2 className="w-6 h-6 sm:w-7 sm:h-7" />
              </div>
              <div className="space-y-2 max-w-md">
                <h3 className="text-lg sm:text-2xl font-semibold text-[#18181B] tracking-tight">
                  Enquiry Safely Received
                </h3>
                <p className="text-xs sm:text-[14px] text-stone-600 leading-relaxed">
                  Thank you, <strong className="text-[#18181B]">{formData.name}</strong>. Your message has been sent. I will read it personally and reply to{' '}
                  <span className="font-mono text-[#18181B] font-medium">{formData.email}</span> within 24 to 48 hours.
                </p>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={handleReset}
                  className="text-xs sm:text-sm text-stone-600 hover:text-[#18181B] underline underline-offset-4 transition-colors cursor-pointer"
                >
                  Send another enquiry
                </button>
              </div>
            </div>
          ) : (
            <form
              id="therapy-enquiry-form"
              name="therapy-enquiry-form"
              onSubmit={handleSubmit}
              className="flex-1 flex flex-col justify-between space-y-3.5 sm:space-y-4 pt-0.5"
            >
              {errorMessage && (
                <div className="p-3 rounded-xl bg-red-50/90 text-red-800 text-xs border border-red-200 leading-relaxed">
                  {errorMessage}
                </div>
              )}

              {/* Row 1: Name and Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <div className="space-y-1">
                  <label
                    htmlFor="enquiry-name"
                    className="block text-[11.5px] sm:text-xs font-semibold text-stone-800"
                  >
                    Your Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="enquiry-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="First name is fine"
                    value={formData.name}
                    onFocus={handleEnquiryFormStart}
                    onChange={(e) => {
                      handleEnquiryFormStart();
                      setFormData({ ...formData, name: e.target.value });
                    }}
                    className="w-full px-3.5 sm:px-4 py-2.5 rounded-xl border border-stone-200/90 bg-white text-base sm:text-[13.5px] text-[#18181B] placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-stone-400 transition-all shadow-2xs"
                  />
                </div>

                <div className="space-y-1">
                  <label
                    htmlFor="enquiry-email"
                    className="block text-[11.5px] sm:text-xs font-semibold text-stone-800"
                  >
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="enquiry-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="name@example.com"
                    value={formData.email}
                    onFocus={handleEnquiryFormStart}
                    onChange={(e) => {
                      handleEnquiryFormStart();
                      setFormData({ ...formData, email: e.target.value });
                    }}
                    className="w-full px-3.5 sm:px-4 py-2.5 rounded-xl border border-stone-200/90 bg-white text-base sm:text-[13.5px] text-[#18181B] placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-stone-400 transition-all shadow-2xs"
                  />
                </div>
              </div>

              {/* Row 2: Session Format Pills */}
              <div className="space-y-1.5">
                <span
                  id="enquiry-format-label"
                  className="block text-[11.5px] sm:text-xs font-semibold text-stone-800"
                >
                  How would you prefer to meet?
                </span>
                <div
                  role="radiogroup"
                  aria-labelledby="enquiry-format-label"
                  className="grid grid-cols-1 sm:grid-cols-3 gap-2"
                >
                  {formatOptions.map((opt) => {
                    const isSelected = formData.format === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        role="radio"
                        aria-checked={isSelected}
                        onClick={() => {
                          handleEnquiryFormStart();
                          setFormData({ ...formData, format: opt.value });
                        }}
                        className={`min-h-[40px] px-3.5 py-2 rounded-xl border text-xs sm:text-[13px] font-medium transition-all cursor-pointer text-center ${
                          isSelected
                            ? 'bg-[#18181B] border-[#18181B] text-white shadow-2xs'
                            : 'bg-white border-stone-200/90 text-stone-700 hover:border-stone-400 hover:text-[#18181B]'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Row 3: Optional Phone Number */}
              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="enquiry-phone"
                    className="block text-[11.5px] sm:text-xs font-semibold text-stone-800"
                  >
                    Phone Number
                  </label>
                  <span className="text-[10.5px] sm:text-[11px] text-stone-500 font-normal">
                    Optional (if you prefer a text or call)
                  </span>
                </div>
                <input
                  id="enquiry-phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  placeholder="e.g. 07700 900077"
                  value={formData.phone || ''}
                  onFocus={handleEnquiryFormStart}
                  onChange={(e) => {
                    handleEnquiryFormStart();
                    setFormData({ ...formData, phone: e.target.value });
                  }}
                  className="w-full px-3.5 sm:px-4 py-2.5 rounded-xl border border-stone-200/90 bg-white text-base sm:text-[13.5px] text-[#18181B] placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-stone-400 transition-all shadow-2xs"
                />
              </div>

              {/* Row 4: Optional Note */}
              <div className="space-y-1 flex-1 flex flex-col">
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="enquiry-message"
                    className="block text-[11.5px] sm:text-xs font-semibold text-stone-800"
                  >
                    Anything you&apos;d like to share
                  </label>
                  <span className="text-[10.5px] sm:text-[11px] text-stone-500 font-normal">
                    Optional
                  </span>
                </div>
                <textarea
                  id="enquiry-message"
                  name="message"
                  rows={3}
                  placeholder='Even just "hi, can we arrange a quick chat?" is fine.'
                  value={formData.message}
                  onFocus={handleEnquiryFormStart}
                  onChange={(e) => {
                    handleEnquiryFormStart();
                    setFormData({ ...formData, message: e.target.value });
                  }}
                  className="w-full px-3.5 sm:px-4 py-2.5 sm:py-3 rounded-xl border border-stone-200/90 bg-white text-base sm:text-[13.5px] text-[#18181B] placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-stone-400 transition-all shadow-2xs resize-none leading-relaxed flex-1 min-h-[82px] sm:min-h-[92px]"
                />
              </div>

              {/* Invisible Formspree Honeypot (blocks bots silently without adding friction for visitors) */}
              <input
                type="text"
                name="_gotcha"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                value={formData.mathAnswer || ''}
                onChange={(e) => setFormData({ ...formData, mathAnswer: e.target.value })}
                className="hidden"
              />

              {/* Submit Bar & Confidentiality Reassurance */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1.5 sm:pt-2">
                <span className="text-[11px] sm:text-[11.5px] text-[#71717A] flex items-center gap-1.5 flex-wrap">
                  <ShieldCheck className="w-3.5 h-3.5 text-stone-500 shrink-0" />
                  <span>Strictly confidential under the UKCP Ethical Framework.</span>
                  {onOpenPrivacy && (
                    <button
                      type="button"
                      onClick={onOpenPrivacy}
                      className="underline text-stone-700 hover:text-stone-950 transition-colors cursor-pointer"
                    >
                      Privacy Notice
                    </button>
                  )}
                </span>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#18181B] hover:bg-stone-800 active:scale-[0.98] text-white text-xs sm:text-[13px] font-medium inline-flex items-center justify-center gap-2 transition-colors shadow-xs disabled:opacity-50 cursor-pointer whitespace-nowrap shrink-0"
                >
                  {isSubmitting ? (
                    <span>Sending Enquiry...</span>
                  ) : (
                    <>
                      <Send className="w-3.5 h-3.5 shrink-0" />
                      <span>Request a Free Chat</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </BreathReveal>

        {/* Inline Live Google Maps Route & Parking Checker for Willerby (HU10 7UA) */}
        <BreathReveal enabled={animate} delay={0.12} yOffset={10}>
          <div className="p-4 sm:p-5 rounded-2xl bg-white/60 border border-stone-200/85 space-y-3.5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="space-y-0.5">
                <h3 className="text-xs sm:text-[13px] font-semibold uppercase tracking-[0.12em] text-[#18181B] flex items-center gap-1.5">
                  <Navigation className="w-3.5 h-3.5 text-[#2D5A43]" />
                  <span>Getting to the Willerby Room</span>
                </h3>
                <p className="text-[11.5px] sm:text-xs text-stone-500">
                  Check live car routes, verified free parking and East Yorkshire bus stops to{' '}
                  <span className="font-mono tabular-nums text-stone-700">1b The Square (HU10 7UA)</span>.
                </p>
              </div>

              {onOpenLocation ? (
                <button
                  type="button"
                  onClick={onOpenLocation}
                  className="self-start sm:self-auto inline-flex items-center gap-1 text-[11.5px] font-medium text-[#2D5A43] hover:text-[#18181B] underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer transition-colors"
                >
                  <MapPin className="w-3.5 h-3.5" />
                  <span>Full Parking &amp; Access Guide</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              ) : (
                <a
                  href="https://www.google.com/maps/place/Talk+With+Liam/@53.7570981,-0.451291,17z/data=!3m1!4b1!4m6!3m5!1s0x4878c1bd4df063e7:0x6dd2a9885229174d!8m2!3d53.7570982!4d-0.4464255!16s%2Fg%2F11z1zsmj7z?entry=ttu&g_ep=EgoyMDI2MDgxOS4wIKXMDSoASAFQAw%3D%3D"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="self-start sm:self-auto inline-flex items-center gap-1 text-[11.5px] font-medium text-[#2D5A43] hover:text-[#18181B] underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer transition-colors"
                >
                  <MapPin className="w-3.5 h-3.5" />
                  <span>Willerby &amp; Online UK-Wide</span>
                </a>
              )}
            </div>

            <form
              id="willerby-route-checker-form"
              name="willerby-route-checker-form"
              onSubmit={(e) => {
                e.preventDefault();
                lookupRoute(originInput, mode);
              }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2"
            >
              <input
                type="text"
                value={originInput}
                onChange={(e) => {
                  setOriginInput(e.target.value);
                  if (routeError) clearRouteError();
                }}
                placeholder="Postcode or town (e.g. HU5 2AA)"
                aria-label="Starting postcode or town for Willerby directions"
                className="flex-1 min-h-[38px] px-3.5 py-2 rounded-xl border border-stone-200/90 bg-white text-base sm:text-xs text-[#18181B] placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-[#2D5A43]/35 focus:border-[#2D5A43] transition-all"
              />

              <div
                className="inline-flex items-center p-0.5 rounded-xl bg-stone-100 border border-stone-200/70 shrink-0"
                role="group"
                aria-label="Travel method"
              >
                <button
                  type="button"
                  onClick={() => switchMode('driving')}
                  disabled={isRouteLoading}
                  className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11.5px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    mode === 'driving'
                      ? 'bg-white text-[#18181B] shadow-2xs'
                      : 'text-stone-600 hover:text-[#18181B]'
                  }`}
                >
                  <Car className="w-3 h-3" />
                  <span>Car</span>
                </button>
                <button
                  type="button"
                  onClick={() => switchMode('bus')}
                  disabled={isRouteLoading}
                  className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11.5px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    mode === 'bus'
                      ? 'bg-white text-[#18181B] shadow-2xs'
                      : 'text-stone-600 hover:text-[#18181B]'
                  }`}
                >
                  <Bus className="w-3 h-3" />
                  <span>Bus</span>
                </button>
              </div>

              <button
                type="submit"
                disabled={isRouteLoading}
                className="min-h-[38px] px-4 py-2 rounded-xl bg-[#18181B] hover:bg-stone-800 disabled:opacity-60 text-white text-xs font-medium whitespace-nowrap shrink-0 inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                {isRouteLoading ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    <span>Checking...</span>
                  </>
                ) : (
                  <span>Check Route</span>
                )}
              </button>
            </form>

            {isRouteLoading && (
              <div className="p-3 rounded-xl bg-[#FAF9F5] border border-stone-200/80 flex items-center gap-2.5 text-xs text-stone-600">
                <Loader2 className="w-3.5 h-3.5 text-[#2D5A43] animate-spin shrink-0" />
                <span>Looking up live Google Maps route, free parking &amp; bus stops...</span>
              </div>
            )}

            {routeError && !isRouteLoading && (
              <div className="p-3 rounded-xl bg-stone-50 border border-red-200/80 flex items-start justify-between gap-2 text-xs text-red-900">
                <p className="leading-relaxed">{routeError}</p>
                <button
                  type="button"
                  onClick={() => lookupRoute(originInput, mode)}
                  className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-white border border-red-200 text-red-900 hover:bg-red-50 text-[11px] font-medium whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Retry</span>
                </button>
              </div>
            )}

            {activeResult && !isRouteLoading && (
              <div className="p-3.5 rounded-xl bg-[#FAF9F5] border border-stone-200/80 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-1.5 border-b border-stone-200/70">
                  <span className="text-xs font-semibold text-[#18181B] flex items-center gap-1.5">
                    {activeResult.mode === 'driving' ? (
                      <Car className="w-3.5 h-3.5 text-[#2D5A43]" />
                    ) : (
                      <Bus className="w-3.5 h-3.5 text-[#2D5A43]" />
                    )}
                    <span>
                      {activeResult.mode === 'driving' ? 'Driving & Parking' : 'Bus & Walking'} from{' '}
                      {activeResult.origin}
                    </span>
                  </span>
                  {onOpenLocation && (
                    <button
                      type="button"
                      onClick={onOpenLocation}
                      className="text-[11px] text-[#2D5A43] hover:underline font-medium cursor-pointer whitespace-nowrap"
                    >
                      Open in full guide
                    </button>
                  )}
                </div>

                <GroundedMarkdownView markdown={activeResult.summaryMarkdown} compact />

                <GroundedSourcesList sources={activeResult.sources} compact />
              </div>
            )}
          </div>
        </BreathReveal>
      </div>

      {!flowMode && (
        <div className="flex items-center justify-between pt-4 sm:pt-5 border-t border-stone-200/80 mt-auto text-xs shrink-0">
          <span className="text-[10px] sm:text-[11px] text-stone-500">
            Confidential &amp; Boundaried Psychotherapy
          </span>
          <span className="text-[10px] sm:text-[11px] text-[#71717A] font-mono">
            Talk With Liam • Willerby 2027
          </span>
        </div>
      )}
    </div>
  );
};
