/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence, MotionConfig } from 'motion/react';
import {
  User,
  MessageCircle,
  X,
  Mail,
  Youtube,
  BookOpen,
  MapPin,
  CreditCard,
  Compass,
  Layers,
  HelpCircle,
  Triangle,
  BookText,
  Waves,
  Heart,
  LayoutGrid,
  Clock,
  FileText,
  MessageSquare,
} from 'lucide-react';
import { SLIDES, PRACTICAL_DETAILS } from './data/content.ts';
import { getSeoMetaForRoute, SITE_BASE_URL, SLIDE_INDEX_TO_ROUTE } from './data/seoRoutes.ts';
import { PHOTOS } from './data/photos.ts';
import { ToastMessage } from './types.ts';
import { playSoftThump } from './utils/sound.ts';
import { Footer } from './components/Footer.tsx';
import { Toast } from './components/Toast.tsx';
import { OverviewModal } from './components/OverviewModal.tsx';
import { HelplineModal } from './components/HelplineModal.tsx';
import { PrivacyPolicyModal } from './components/PrivacyPolicyModal.tsx';
import { CookieConsentBanner } from './components/CookieConsentBanner.tsx';
import {
  AnalyticsConsentChoice,
  getStoredConsent,
  setAnalyticsConsent,
} from './utils/analytics.ts';
import { KeyboardGuide } from './components/KeyboardGuide.tsx';
import { PhilosophyEssay } from './components/PhilosophyEssay.tsx';
import { PortraitCard } from './components/PortraitCard.tsx';
import { AmbientNegativeSpaceWords } from './components/AmbientNegativeSpaceWords.tsx';
import { LocationParkingModal } from './components/LocationParkingModal.tsx';
import { FreeChildPage } from './components/FreeChildPage.tsx';
import { TaTheoryPage } from './components/TaTheoryPage.tsx';
import { StrokeEconomyPage } from './components/StrokeEconomyPage.tsx';
import { OkCorralPage } from './components/OkCorralPage.tsx';
import { TimeStructuringPage } from './components/TimeStructuringPage.tsx';
import { LocalLandingPage } from './components/LocalLandingPage.tsx';
import { WILLERBY_HULL_CONTENT, ONLINE_UK_CONTENT } from './data/landingPages.ts';
import { PacModelPage } from './components/PacModelPage.tsx';
import { DramaTrianglePage } from './components/DramaTrianglePage.tsx';
import { LifeScriptsPage } from './components/LifeScriptsPage.tsx';
import { TrialPacDialoguePage } from './components/TrialPacDialoguePage.tsx';
import { PacModel3DPreviewPage } from './components/PacModel3DPreviewPage.tsx';
import { DramaTriangle3DPreviewPage } from './components/DramaTriangle3DPreviewPage.tsx';
import { FloatingConnectSpeedDial } from './components/FloatingConnectSpeedDial.tsx';
import { PracticeGuideView, PracticeGuideSectionJump } from './components/PracticeGuideView.tsx';
import { PracticeStoryView } from './components/PracticeStoryView.tsx';
import { MobileBrandHeader } from './components/MobileBrandHeader.tsx';
import { WillerbyRouteGuideProvider } from './hooks/useWillerbyRouteGuide.tsx';
import {
  BREATH_EASE,
  PAGE_BREATH_INITIAL,
  PAGE_BREATH_ANIMATE,
  PAGE_BREATH_EXIT,
} from './components/BreathReveal.tsx';

const WhatsAppIcon = ({ className = 'w-4 h-4' }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.885-9.885 9.885m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.743.95 3.708 1.451 5.71 1.452h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
  </svg>
);

const PsychologyTodayIcon = ({ className = 'w-4 h-4' }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" fillRule="evenodd" aria-hidden="true">
    <path d="M2.5 4h6.2c2.4 0 4.1 1.6 4.1 3.9 0 2.3-1.7 3.9-4.1 3.9H5.3V20H2.5V4zm2.8 5.3h3.3c.9 0 1.5-.6 1.5-1.4 0-.8-.6-1.4-1.5-1.4H5.3v2.8z M13.5 4h8v2.6h-2.6V20H16V6.6h-2.5V4z" />
  </svg>
);

const PacStackIcon = ({ className = 'w-5 h-5' }: { className?: string }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.7"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <circle cx="12" cy="5.5" r="2.6" />
    <circle cx="12" cy="12" r="2.6" fill="currentColor" fillOpacity="0.16" />
    <circle cx="12" cy="18.5" r="2.6" />
  </svg>
);

const SLIDE_ROUTE_PATHS = [
  '/how-we-work/',
  '/approach/',
  '/areas-of-work/',
  '/fees/',
  '/contact/',
  '/faq/',
] as const;

function getSlideIndexFromLocation(path: string, hash: string): number | null {
  if (path === '/how-we-work' || hash === '#how-we-work' || hash === '#about-work') return 0;
  if (path === '/approach' || path === '/connection' || hash === '#approach' || hash === '#connection' || hash === '#how-we-work-together') return 1;
  if (path === '/areas-of-work' || path === '/specialisms' || path === '/themes' || hash === '#specialisms' || hash === '#areas-of-work' || hash === '#themes') return 2;
  if (path === '/fees' || path === '/rates' || path === '/practicalities' || hash === '#fees' || hash === '#rates' || hash === '#practicalities') return 3;
  if (
    path === '/contact' ||
    path === '/consultation' ||
    path === '/diary' ||
    path.startsWith('/diary') ||
    path === '/booking' ||
    path.startsWith('/booking') ||
    hash === '#contact' ||
    hash === '#consultation' ||
    hash === '#get-in-touch' ||
    hash === '#booking' ||
    hash === '#diary'
  ) {
    return 4;
  }
  if (path === '/faq' || path === '/faqs' || path === '/guide' || hash === '#faq' || hash === '#faqs' || hash === '#guide') return 5;
  return null;
}

export default function App() {
  const [currentSlideIndex, setCurrentSlideIndex] = useState<number>(() => {
    try {
      if (typeof window !== 'undefined') {
        const path = window.location.pathname.replace(/\/+$/, '').toLowerCase() || '/';
        const hash = window.location.hash.toLowerCase();
        const matchedIndex = getSlideIndexFromLocation(path, hash);
        if (matchedIndex !== null) return matchedIndex;
      }
    } catch {
      // ignore
    }
    return 0;
  });
  const [copiedEmail, setCopiedEmail] = useState<boolean>(false);
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const [sectionJumpRequest, setSectionJumpRequest] = useState<PracticeGuideSectionJump | null>(null);
  const sectionChangeSourceRef = useRef<'scroll' | 'nav'>('nav');

  // View Mode: 'minimal', 'practice', 'portrait', 'free-child', 'ta-theory', 'pac-model', 'drama-triangle', 'life-scripts', 'stroke-economy', 'ok-corral', 'time-structuring', 'willerby-hull', 'online-uk', 'trial-pac', or staged 3D previews
  const [viewMode, setViewMode] = useState<'minimal' | 'practice' | 'portrait' | 'free-child' | 'ta-theory' | 'pac-model' | 'drama-triangle' | 'life-scripts' | 'stroke-economy' | 'ok-corral' | 'time-structuring' | 'willerby-hull' | 'online-uk' | 'trial-pac' | 'pac-model-3d' | 'drama-triangle-3d'>(() => {
    try {
      if (typeof window !== 'undefined') {
        const path = window.location.pathname.replace(/\/+$/, '').toLowerCase() || '/';
        const hash = window.location.hash.toLowerCase();
        if (
          path === '/slides' ||
          path === '/carousel' ||
          path === '/guide-preview' ||
          path === '/monograph-preview' ||
          hash === '#slides' ||
          hash === '#carousel' ||
          hash === '#guide-preview' ||
          getSlideIndexFromLocation(path, hash) !== null
        ) {
          return 'practice';
        }
        if (path === '/about' || path === '/portrait' || hash === '#about' || hash === '#portrait') {
          return 'portrait';
        }
        if (path === '/free-child' || hash === '#free-child' || hash === '#freechild' || hash === '#camera' || hash === '#instagram') {
          return 'free-child';
        }
        if (
          path === '/ta-theory' ||
          path === '/transactional-analysis' ||
          hash === '#ta-theory' ||
          hash === '#theory'
        ) {
          return 'ta-theory';
        }
        if (path === '/pac-model-3d' || hash === '#pac-model-3d') {
          return 'pac-model-3d';
        }
        if (path === '/drama-triangle-3d' || hash === '#drama-triangle-3d') {
          return 'drama-triangle-3d';
        }
        if (path === '/pac-model' || path === '/pac' || hash === '#pac-model' || hash === '#pac') {
          return 'pac-model';
        }
        if (path === '/drama-triangle' || path === '/winners-triangle' || hash === '#drama-triangle' || hash === '#winners-triangle') {
          return 'drama-triangle';
        }
        if (
          path === '/life-scripts' ||
          path === '/drivers' ||
          path === '/injunctions' ||
          hash === '#life-scripts' ||
          hash === '#drivers'
        ) {
          return 'life-scripts';
        }
        if (path === '/stroke-economy' || hash === '#stroke-economy') {
          return 'stroke-economy';
        }
        if (path === '/ok-corral' || hash === '#ok-corral') {
          return 'ok-corral';
        }
        if (path === '/time-structuring' || hash === '#time-structuring') {
          return 'time-structuring';
        }
        if (path === '/counselling-willerby-hull' || hash === '#counselling-willerby-hull') {
          return 'willerby-hull';
        }
        if (path === '/online-counselling-uk' || hash === '#online-counselling-uk') {
          return 'online-uk';
        }
        if (path === '/trial-pac' || hash === '#trial-pac') {
          return 'trial-pac';
        }
      }
      const saved = sessionStorage.getItem('talk_with_liam_session_view');
      if (saved === 'practice' || saved === 'carousel' || saved === 'guide-preview') {
        return 'practice';
      }
      if (
        saved === 'portrait' ||
        saved === 'free-child' ||
        saved === 'ta-theory' ||
        saved === 'pac-model' ||
        saved === 'drama-triangle' ||
        saved === 'life-scripts' ||
        saved === 'stroke-economy' ||
        saved === 'ok-corral' ||
        saved === 'time-structuring' ||
        saved === 'willerby-hull' ||
        saved === 'online-uk' ||
        saved === 'trial-pac' ||
        saved === 'pac-model-3d' ||
        saved === 'drama-triangle-3d'
      ) {
        return saved;
      }
    } catch {
      // fallback to minimal on error
    }
    return 'minimal';
  });
  // Speech bubble social & channels drawer state
  const [isSocialOpen, setIsSocialOpen] = useState<boolean>(false);
  // How We Work chapters drawer state on minimal landing
  const [isChaptersOpen, setIsChaptersOpen] = useState<boolean>(false);
  // TA Theory submenu drawer state across toolbars
  const [isTheoryOpen, setIsTheoryOpen] = useState<boolean>(false);

  // Modals state
  const [isOverviewOpen, setIsOverviewOpen] = useState<boolean>(false);
  const [isHelplineOpen, setIsHelplineOpen] = useState<boolean>(false);
  const [isPrivacyOpen, setIsPrivacyOpen] = useState<boolean>(false);
  const [analyticsConsent, setAnalyticsConsentState] = useState<AnalyticsConsentChoice>(() =>
    getStoredConsent()
  );

  const handleUpdateAnalyticsConsent = useCallback((choice: 'accepted' | 'declined') => {
    setAnalyticsConsent(choice);
    setAnalyticsConsentState(choice);
  }, []);
  const [isKeyboardGuideOpen, setIsKeyboardGuideOpen] = useState<boolean>(false);
  const [isLocationOpen, setIsLocationOpen] = useState<boolean>(false);

  // Remove pre-hydration fallback hiding class only after React has committed to the DOM
  useEffect(() => {
    document.documentElement.classList.remove('js-hydrating');
  }, []);

  // Listen for pathname, hash and query parameter changes in URL (e.g. /about, /areas-of-work, /fees, #faq)
  useEffect(() => {
    const handleUrlCheck = () => {
      const path = window.location.pathname.replace(/\/+$/, '').toLowerCase() || '/';
      const hash = window.location.hash.toLowerCase();
      const matchedSlide = getSlideIndexFromLocation(path, hash);

      if (matchedSlide !== null) {
        sectionChangeSourceRef.current = 'nav';
        setCurrentSlideIndex(matchedSlide);
        setSectionJumpRequest((prev) => ({ index: matchedSlide, token: (prev?.token ?? 0) + 1 }));
        setViewMode('practice');
      } else if (
        path === '/slides' ||
        path === '/carousel' ||
        path === '/guide-preview' ||
        path === '/monograph-preview' ||
        hash === '#slides' ||
        hash === '#carousel' ||
        hash === '#guide-preview'
      ) {
        sectionChangeSourceRef.current = 'nav';
        setCurrentSlideIndex(0);
        setSectionJumpRequest((prev) => ({ index: 0, token: (prev?.token ?? 0) + 1 }));
        setViewMode('practice');
      } else if (path === '/about' || path === '/portrait' || hash === '#about' || hash === '#portrait') {
        setViewMode('portrait');
      } else if (path === '/free-child' || hash === '#free-child' || hash === '#camera') {
        setViewMode('free-child');
      } else if (
        path === '/ta-theory' ||
        path === '/transactional-analysis' ||
        hash === '#ta-theory' ||
        hash === '#theory'
      ) {
        setViewMode('ta-theory');
      } else if (path === '/pac-model-3d' || hash === '#pac-model-3d') {
        setViewMode('pac-model-3d');
      } else if (path === '/drama-triangle-3d' || hash === '#drama-triangle-3d') {
        setViewMode('drama-triangle-3d');
      } else if (path === '/pac-model' || path === '/pac' || hash === '#pac-model' || hash === '#pac') {
        setViewMode('pac-model');
      } else if (path === '/drama-triangle' || path === '/winners-triangle' || hash === '#drama-triangle' || hash === '#winners-triangle') {
        setViewMode('drama-triangle');
      } else if (
        path === '/life-scripts' ||
        path === '/drivers' ||
        path === '/injunctions' ||
        hash === '#life-scripts' ||
        hash === '#drivers'
      ) {
        setViewMode('life-scripts');
      } else if (path === '/stroke-economy' || hash === '#stroke-economy') {
        setViewMode('stroke-economy');
      } else if (path === '/ok-corral' || hash === '#ok-corral') {
        setViewMode('ok-corral');
      } else if (path === '/time-structuring' || hash === '#time-structuring') {
        setViewMode('time-structuring');
      } else if (path === '/counselling-willerby-hull' || hash === '#counselling-willerby-hull') {
        setViewMode('willerby-hull');
      } else if (path === '/online-counselling-uk' || hash === '#online-counselling-uk') {
        setViewMode('online-uk');
      } else if (path === '/trial-pac' || hash === '#trial-pac') {
        setViewMode('trial-pac');
      } else if (path === '/' && !hash) {
        setViewMode('minimal');
      }
    };
    window.addEventListener('hashchange', handleUrlCheck);
    window.addEventListener('popstate', handleUrlCheck);
    return () => {
      window.removeEventListener('hashchange', handleUrlCheck);
      window.removeEventListener('popstate', handleUrlCheck);
    };
  }, []);

  // Synchronize browser address bar with active viewMode and chapter route (trailing-slash canonicals)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const rawPathname = window.location.pathname;
    const normalizedPath = rawPathname.replace(/\/+$/, '').toLowerCase() || '/';
    const currentHash = window.location.hash.toLowerCase();

    const syncCanonicalPath = (targetPath: string, stateObj: Record<string, unknown>, hashFallback: string, replace = false) => {
      if (rawPathname === targetPath && !window.location.hash) return;
      try {
        if (replace || normalizedPath === targetPath.replace(/\/+$/, '')) {
          window.history.replaceState(stateObj, '', `${targetPath}${window.location.search}`);
        } else {
          window.history.pushState(stateObj, '', targetPath);
        }
      } catch {
        window.location.hash = hashFallback;
      }
    };

    if (viewMode === 'portrait') {
      syncCanonicalPath('/about/', { view: 'portrait' }, 'about');
    } else if (viewMode === 'ta-theory') {
      syncCanonicalPath('/ta-theory/', { view: 'ta-theory' }, 'ta-theory');
    } else if (viewMode === 'pac-model-3d') {
      syncCanonicalPath('/pac-model-3d', { view: 'pac-model-3d' }, 'pac-model-3d');
    } else if (viewMode === 'drama-triangle-3d') {
      syncCanonicalPath('/drama-triangle-3d', { view: 'drama-triangle-3d' }, 'drama-triangle-3d');
    } else if (viewMode === 'pac-model') {
      syncCanonicalPath('/pac-model/', { view: 'pac-model' }, 'pac-model');
    } else if (viewMode === 'drama-triangle') {
      syncCanonicalPath('/drama-triangle/', { view: 'drama-triangle' }, 'drama-triangle');
    } else if (viewMode === 'life-scripts') {
      syncCanonicalPath('/life-scripts/', { view: 'life-scripts' }, 'life-scripts');
    } else if (viewMode === 'stroke-economy') {
      syncCanonicalPath('/stroke-economy/', { view: 'stroke-economy' }, 'stroke-economy');
    } else if (viewMode === 'ok-corral') {
      syncCanonicalPath('/ok-corral/', { view: 'ok-corral' }, 'ok-corral');
    } else if (viewMode === 'time-structuring') {
      syncCanonicalPath('/time-structuring/', { view: 'time-structuring' }, 'time-structuring');
    } else if (viewMode === 'willerby-hull') {
      syncCanonicalPath('/counselling-willerby-hull/', { view: 'willerby-hull' }, 'counselling-willerby-hull');
    } else if (viewMode === 'online-uk') {
      syncCanonicalPath('/online-counselling-uk/', { view: 'online-uk' }, 'online-counselling-uk');
    } else if (viewMode === 'trial-pac') {
      syncCanonicalPath('/trial-pac', { view: 'trial-pac' }, 'trial-pac');
    } else if (viewMode === 'free-child') {
      syncCanonicalPath('/free-child/', { view: 'free-child' }, 'free-child');
    } else if (viewMode === 'practice') {
      const targetSlidePath = SLIDE_ROUTE_PATHS[currentSlideIndex] || '/how-we-work/';
      const shouldReplace = sectionChangeSourceRef.current === 'scroll' || normalizedPath === '/slides';
      sectionChangeSourceRef.current = 'nav';
      syncCanonicalPath(
        targetSlidePath,
        { view: 'practice', slide: currentSlideIndex },
        targetSlidePath.replace(/^\/|\/$/g, ''),
        shouldReplace
      );
    } else if (viewMode === 'minimal') {
      const isNonRootRoute =
        normalizedPath !== '/' ||
        currentHash === '#about' ||
        currentHash === '#slides' ||
        currentHash === '#ta-theory' ||
        currentHash === '#theory' ||
        currentHash === '#pac-model' ||
        currentHash === '#pac' ||
        currentHash === '#pac-model-3d' ||
        currentHash === '#drama-triangle' ||
        currentHash === '#drama-triangle-3d' ||
        currentHash === '#winners-triangle' ||
        currentHash === '#life-scripts' ||
        currentHash === '#drivers' ||
        currentHash === '#stroke-economy' ||
        currentHash === '#ok-corral' ||
        currentHash === '#time-structuring' ||
        currentHash === '#counselling-willerby-hull' ||
        currentHash === '#online-counselling-uk' ||
        currentHash === '#trial-pac' ||
        currentHash === '#guide-preview';
      if (isNonRootRoute) {
        try {
          window.history.replaceState(null, '', '/');
        } catch {
          window.location.hash = '';
        }
      }
    }
  }, [viewMode, currentSlideIndex]);

  // Synchronize document <title>, meta description, social tags, and canonical URL with active route
  useEffect(() => {
    if (typeof document === 'undefined') return;
    let routeKey = '';
    if (viewMode === 'portrait') routeKey = 'about';
    else if (viewMode === 'ta-theory') routeKey = 'ta-theory';
    else if (viewMode === 'pac-model' || viewMode === 'pac-model-3d') routeKey = 'pac-model';
    else if (viewMode === 'drama-triangle' || viewMode === 'drama-triangle-3d') routeKey = 'drama-triangle';
    else if (viewMode === 'life-scripts') routeKey = 'life-scripts';
    else if (viewMode === 'stroke-economy') routeKey = 'stroke-economy';
    else if (viewMode === 'ok-corral') routeKey = 'ok-corral';
    else if (viewMode === 'time-structuring') routeKey = 'time-structuring';
    else if (viewMode === 'willerby-hull') routeKey = 'counselling-willerby-hull';
    else if (viewMode === 'online-uk') routeKey = 'online-counselling-uk';
    else if (viewMode === 'free-child') routeKey = 'free-child';
    else if (viewMode === 'practice') {
      routeKey = SLIDE_INDEX_TO_ROUTE[currentSlideIndex] || 'how-we-work';
    }

    const meta = getSeoMetaForRoute(routeKey);

    const isPrivateTrial = viewMode === 'trial-pac';
    const canonicalUrl = meta.route ? `${SITE_BASE_URL}/${meta.route}/` : `${SITE_BASE_URL}/`;
    document.title = isPrivateTrial ? 'Private Trial · PAC Dialogue Lab | Talk with Liam' : meta.title;

    const setMetaAttr = (selector: string, attr: 'content' | 'href', value: string) => {
      const el = document.querySelector(selector);
      if (el) el.setAttribute(attr, value);
    };

    const robotsDirective = isPrivateTrial
      ? 'noindex, nofollow'
      : 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1';

    setMetaAttr('meta[name="robots"]', 'content', robotsDirective);
    setMetaAttr('meta[name="googlebot"]', 'content', robotsDirective);
    setMetaAttr('meta[name="bingbot"]', 'content', robotsDirective);
    setMetaAttr('meta[name="title"]', 'content', meta.title);
    setMetaAttr('meta[name="description"]', 'content', meta.description);
    setMetaAttr('link[rel="canonical"]', 'href', canonicalUrl);
    setMetaAttr('meta[property="og:url"]', 'content', canonicalUrl);
    setMetaAttr('meta[property="og:title"]', 'content', meta.title);
    setMetaAttr('meta[property="og:description"]', 'content', meta.description);
    setMetaAttr('meta[name="twitter:url"]', 'content', canonicalUrl);
    setMetaAttr('meta[name="twitter:title"]', 'content', meta.title);
    setMetaAttr('meta[name="twitter:description"]', 'content', meta.description);
  }, [viewMode, currentSlideIndex]);

  // Close Connect, How We Work, and TA Theory drawers on outside click or touch tap
  useEffect(() => {
    if (!isSocialOpen && !isChaptersOpen && !isTheoryOpen) return;
    const handleClickOutside = (e: MouseEvent | TouchEvent) => {
      const target = e.target as HTMLElement;
      if (
        isSocialOpen &&
        !target.closest('[id*="social-channels-drawer"]') &&
        !target.closest('[id*="speech-bubble"]')
      ) {
        setIsSocialOpen(false);
      }
      if (
        isChaptersOpen &&
        !target.closest('[id*="chapters-drawer"]') &&
        !target.closest('[id*="carousel-toggle-btn"]')
      ) {
        setIsChaptersOpen(false);
      }
      if (
        isTheoryOpen &&
        !target.closest('[id*="theory-drawer"]') &&
        !target.closest('[id*="theory-toggle-btn"]')
      ) {
        setIsTheoryOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('touchstart', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
    };
  }, [isSocialOpen, isChaptersOpen, isTheoryOpen]);

  // Scroll-to-top helper that resets window and any scrollable containers
  const scrollToTop = useCallback(() => {
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
      document.documentElement?.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
      document.body?.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
      const scrollables = document.querySelectorAll(
        '.custom-scrollbar, #app-root-viewport, #mobile-essay-full-view, #portrait-desktop-split-container, #portrait-content-column > div, #philosophy-essay-stream'
      );
      scrollables.forEach((el) => {
        try {
          el.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
        } catch {
          el.scrollTop = 0;
        }
      });
    }
  }, []);

  const handleSelectViewMode = useCallback((mode: 'minimal' | 'practice' | 'portrait' | 'free-child' | 'ta-theory' | 'pac-model' | 'drama-triangle' | 'life-scripts' | 'stroke-economy' | 'ok-corral' | 'time-structuring' | 'willerby-hull' | 'online-uk' | 'trial-pac' | 'pac-model-3d' | 'drama-triangle-3d') => {
    playSoftThump(
      mode === 'ta-theory' ||
      mode === 'drama-triangle' ||
      mode === 'pac-model' ||
      mode === 'life-scripts' ||
      mode === 'trial-pac' ||
      mode === 'pac-model-3d' ||
      mode === 'drama-triangle-3d'
        ? 'bright'
        : 'default'
    );
    setViewMode(mode);
    setIsSocialOpen(false);
    setIsChaptersOpen(false);
    setIsTheoryOpen(false);
    try {
      sessionStorage.setItem('talk_with_liam_session_view', mode);
    } catch {
      // ignore
    }
    scrollToTop();
  }, [scrollToTop]);

  const handleToggleFreeChild = useCallback(() => {
    setIsSocialOpen(false);
    setIsChaptersOpen(false);
    setIsTheoryOpen(false);
    setViewMode((prev) => {
      const next = prev === 'free-child' ? 'minimal' : 'free-child';
      try {
        sessionStorage.setItem('talk_with_liam_session_view', next);
      } catch {
        // ignore
      }
      return next;
    });
    scrollToTop();
  }, [scrollToTop]);

  const handleTogglePractice = useCallback(() => {
    setIsSocialOpen(false);
    setIsChaptersOpen(false);
    setIsTheoryOpen(false);
    setViewMode((prev) => {
      const next = prev === 'practice' ? 'minimal' : 'practice';
      try {
        sessionStorage.setItem('talk_with_liam_session_view', next);
      } catch {
        // ignore
      }
      return next;
    });
  }, []);

  const handleTogglePortrait = useCallback(() => {
    setIsSocialOpen(false);
    setIsChaptersOpen(false);
    setIsTheoryOpen(false);
    setViewMode((prev) => {
      const next = prev === 'portrait' ? 'minimal' : 'portrait';
      try {
        sessionStorage.setItem('talk_with_liam_session_view', next);
      } catch {
        // ignore
      }
      return next;
    });
    scrollToTop();
  }, [scrollToTop]);

  const handleTogglePacModel = useCallback(() => {
    setIsSocialOpen(false);
    setIsChaptersOpen(false);
    setIsTheoryOpen(false);
    setViewMode((prev) => {
      const next = prev === 'pac-model' ? 'minimal' : 'pac-model';
      try {
        sessionStorage.setItem('talk_with_liam_session_view', next);
      } catch {
        // ignore
      }
      return next;
    });
    scrollToTop();
  }, [scrollToTop]);

  // Preload all gallery and portrait image assets to eliminate first-load lag
  useEffect(() => {
    PHOTOS.forEach((photo) => {
      const img = new Image();
      img.src = photo.src;
      if (photo.fallbackSrcs) {
        photo.fallbackSrcs.forEach((fSrc) => {
          const fImg = new Image();
          fImg.src = fSrc;
        });
      }
    });
    const portraitImg = new Image();
    portraitImg.src = '/assets/aistudio/1798022227771__2__845c5aee.jpeg';
  }, []);

  const showToast = useCallback((text: string, type: 'success' | 'info' = 'success') => {
    setToast({ id: Date.now().toString(), text, type });
    setTimeout(() => {
      setToast((prev) => (prev?.text === text ? null : prev));
    }, 3200);
  }, []);

  const handleCopyEmail = useCallback(() => {
    navigator.clipboard.writeText(PRACTICAL_DETAILS.email).then(
      () => {
        setCopiedEmail(true);
        showToast(`Liam's email (${PRACTICAL_DETAILS.email}) copied to clipboard`);
        setTimeout(() => setCopiedEmail(false), 3000);
      },
      () => {
        showToast(`Email: ${PRACTICAL_DETAILS.email}`, 'info');
      }
    );
  }, [showToast]);

  const handlePracticeSectionChange = useCallback((index: number, source: 'scroll' | 'nav') => {
    sectionChangeSourceRef.current = source;
    setCurrentSlideIndex(index);
  }, []);

  const goToSlide = useCallback((index: number) => {
    if (index >= 0 && index < SLIDES.length) {
      sectionChangeSourceRef.current = 'nav';
      setCurrentSlideIndex(index);
      setSectionJumpRequest((prev) => ({ index, token: (prev?.token ?? 0) + 1 }));
      setIsSocialOpen(false);
      setIsChaptersOpen(false);
      setIsTheoryOpen(false);
      setViewMode('practice');
      try {
        sessionStorage.setItem('talk_with_liam_session_view', 'practice');
      } catch {
        // ignore
      }
    }
  }, []);

  const contactSlideIndex =
    SLIDES.findIndex((s) => s.id === 'contact') !== -1
      ? SLIDES.findIndex((s) => s.id === 'contact')
      : 4;

  const handleMailClick = useCallback(() => {
    setIsSocialOpen(false);
    goToSlide(contactSlideIndex);
  }, [goToSlide, contactSlideIndex]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // If typing in an input or textarea, avoid overriding arrow navigation
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes((e.target as HTMLElement)?.tagName)) {
        return;
      }

      if (e.key === 'Home') {
        e.preventDefault();
        goToSlide(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        goToSlide(SLIDES.length - 1);
      } else if (e.key >= '1' && e.key <= String(SLIDES.length)) {
        const idx = parseInt(e.key, 10) - 1;
        e.preventDefault();
        goToSlide(idx);
      } else if (e.key === 'i' || e.key === 'I') {
        e.preventDefault();
        setIsOverviewOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        if (isSocialOpen) {
          setIsSocialOpen(false);
        } else if (isChaptersOpen) {
          setIsChaptersOpen(false);
        } else if (isTheoryOpen) {
          setIsTheoryOpen(false);
        } else if (viewMode === 'portrait') {
          setViewMode('practice');
        } else if (
          viewMode === 'free-child' ||
          viewMode === 'ta-theory' ||
          viewMode === 'pac-model' ||
          viewMode === 'drama-triangle' ||
          viewMode === 'life-scripts' ||
          viewMode === 'stroke-economy' ||
          viewMode === 'ok-corral' ||
          viewMode === 'time-structuring' ||
          viewMode === 'pac-model-3d' ||
          viewMode === 'drama-triangle-3d'
        ) {
          setViewMode('minimal');
        }
        setIsOverviewOpen(false);
        setIsHelplineOpen(false);
        setIsKeyboardGuideOpen(false);
        setIsLocationOpen(false);
      } else if (e.key === '?') {
        e.preventDefault();
        setIsKeyboardGuideOpen((prev) => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [goToSlide, viewMode, isSocialOpen, isChaptersOpen, isTheoryOpen]);

  const renderTheoryDrawer = (idSuffix: string, positionClassName: string) => {
    const isMinimal = idSuffix === 'minimal';
    const itemSizeClass = isMinimal
      ? 'w-full lg:w-8 lg:h-8 2xl:w-12 2xl:h-12'
      : 'w-full lg:w-8 lg:h-8 2xl:w-10 2xl:h-10 3xl:w-12 3xl:h-12';
    const iconSizeClass = isMinimal
      ? 'w-3.5 h-3.5 lg:w-4.5 lg:h-4.5 2xl:w-5.5 2xl:h-5.5 shrink-0'
      : 'w-3.5 h-3.5 lg:w-4 lg:h-4 2xl:w-5 2xl:h-5 3xl:w-6 3xl:h-6 shrink-0';

    const theoryItems: Array<{
      label: string;
      mobileLabel: string;
      path: string;
      mode: 'ta-theory' | 'pac-model' | 'drama-triangle' | 'life-scripts' | 'stroke-economy' | 'ok-corral' | 'time-structuring';
      Icon: React.ComponentType<{ className?: string }>;
    }> = [
      { label: 'What is TA?', mobileLabel: 'What is TA?', path: '/ta-theory/', mode: 'ta-theory', Icon: BookText },
      { label: 'The PAC Model', mobileLabel: 'The PAC Model', path: '/pac-model/', mode: 'pac-model', Icon: PacStackIcon },
      { label: 'The Drama Triangle', mobileLabel: 'Drama Triangle', path: '/drama-triangle/', mode: 'drama-triangle', Icon: Triangle },
      { label: 'Life Scripts & Drivers', mobileLabel: 'Life Scripts', path: '/life-scripts/', mode: 'life-scripts', Icon: Waves },
      { label: 'The Stroke Economy', mobileLabel: 'Stroke Economy', path: '/stroke-economy/', mode: 'stroke-economy', Icon: Heart },
      { label: 'The OK Corral', mobileLabel: 'The OK Corral', path: '/ok-corral/', mode: 'ok-corral', Icon: LayoutGrid },
      { label: 'Time Structuring', mobileLabel: 'Time Structuring', path: '/time-structuring/', mode: 'time-structuring', Icon: Clock },
    ];

    return (
      <AnimatePresence>
        {isTheoryOpen && (
          <motion.nav
            id={`theory-drawer-${idSuffix}`}
            aria-label="Transactional Analysis theory guides"
            initial={{ opacity: 0, y: -8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.95 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className={`${positionClassName} grid grid-cols-2 lg:flex lg:flex-row items-center gap-1 sm:gap-1.5 2xl:gap-2 p-2 lg:p-1.5 2xl:p-2 w-[280px] sm:w-[310px] lg:w-auto max-w-[calc(100vw-2rem)] bg-[#FAF9F5] border border-stone-300/90 shadow-[0_14px_32px_-6px_rgba(24,24,27,0.22),0_4px_12px_-2px_rgba(24,24,27,0.10)] lg:bg-[#FAF9F5]/60 lg:bg-gradient-to-b lg:from-white/75 lg:via-white/55 lg:to-[#FAF9F5]/45 lg:backdrop-blur-2xl lg:backdrop-saturate-150 lg:border-white/80 ring-1 ring-[#18181B]/[0.08] rounded-2xl lg:rounded-full lg:shadow-[0_10px_28px_-4px_rgba(24,24,27,0.12),0_4px_10px_-2px_rgba(24,24,27,0.06),inset_0_1px_1px_rgba(255,255,255,0.9)] z-50 lg:z-40`}
          >
            {theoryItems.map(({ label, mobileLabel, path, mode, Icon }) => {
              const isActive = viewMode === mode;
              return (
                <div key={path} className="relative group/tooltip flex flex-col lg:items-center w-full lg:w-auto">
                  <motion.a
                    href={path}
                    whileHover={{ scale: 1.06, y: -1 }}
                    whileTap={{ scale: 0.96 }}
                    onClick={(e) => {
                      if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                        e.preventDefault();
                        handleSelectViewMode(mode);
                      }
                    }}
                    aria-label={label}
                    className={`${itemSizeClass} px-2.5 py-2 lg:p-0 rounded-xl lg:rounded-full flex items-center justify-start lg:justify-center gap-2 transition-colors focus:outline-none cursor-pointer ${
                      isActive
                        ? 'bg-[#18181B] text-[#FAF9F5]'
                        : 'text-stone-700 hover:text-stone-950 hover:bg-stone-100/90'
                    }`}
                  >
                    <Icon className={iconSizeClass} />
                    <span
                      className={`lg:hidden text-[11.5px] font-medium whitespace-nowrap truncate ${
                        isActive ? 'text-[#FAF9F5]' : 'text-stone-800'
                      }`}
                    >
                      {mobileLabel}
                    </span>
                  </motion.a>
                  <span className="hidden lg:block pointer-events-none absolute -bottom-7 2xl:-bottom-8 opacity-0 group-hover/tooltip:opacity-100 transition-opacity duration-200 whitespace-nowrap text-[10px] 2xl:text-[11.5px] font-mono tracking-wider uppercase text-stone-600 bg-white/95 backdrop-blur-xs px-2 py-0.5 rounded border border-stone-200/90 shadow-2xs z-50">
                    {label}
                  </span>
                </div>
              );
            })}
          </motion.nav>
        )}
      </AnimatePresence>
    );
  };

  return (
    <WillerbyRouteGuideProvider>
    <MotionConfig reducedMotion="user">
    <div
      id="app-root-viewport"
      className="h-[100dvh] w-full overflow-hidden flex flex-col justify-between px-2.5 sm:px-6 md:px-8 lg:px-12 2xl:px-16 3xl:px-24 py-1.5 sm:py-3.5 md:py-4 select-none relative isolate transition-colors duration-700 ease-in-out bg-[#FAF9F5] text-[#18181B]"
    >
      {/* Main Content Stage */}
      <main
        id="main-stage-container"
        className="w-full max-w-[2400px] mx-auto flex-1 flex flex-col lg:flex-row items-stretch justify-between relative z-10 isolate overflow-visible my-auto py-0.5 sm:py-1 gap-4 lg:gap-8 xl:gap-12 2xl:gap-16 3xl:gap-20 min-h-0"
      >
        <AnimatePresence mode="wait" initial={false}>
          {viewMode === 'minimal' ? (
            /* Minimal Landing View (Centered on Mobile, Left-aligned on Desktop, with exquisite tactile buttons) */
            <motion.div
              key="minimal-landing-layout-wrapper"
              initial={PAGE_BREATH_INITIAL}
              animate={PAGE_BREATH_ANIMATE}
              exit={PAGE_BREATH_EXIT}
              className="w-full max-w-[2200px] mx-auto flex-1 h-full flex flex-col justify-between relative overflow-y-auto min-h-0 px-4 sm:px-6 py-2 sm:py-3 custom-scrollbar"
            >
              {/* Floating ambient highlighted words in negative space */}
              <AmbientNegativeSpaceWords />

              {/* Main Content Area (Brand Block on left, negative space on right) */}
              <div className="w-full flex-1 flex flex-col items-center justify-start sm:justify-center text-center lg:flex-row lg:items-center lg:justify-between lg:text-left relative min-h-0 py-1 sm:py-3 lg:pb-8 xl:pb-12 z-30">
                {/* Brand & Hero Toolbar Block */}
                <div
                  id="minimal-hero-brand-block"
                  className="w-full my-auto flex flex-col items-center justify-center text-center lg:w-auto lg:max-w-2xl 2xl:max-w-3xl 3xl:max-w-4xl lg:items-start lg:text-left shrink-0 select-none z-20 px-2 py-1 sm:p-2 2xl:pl-8 3xl:pl-12 overflow-visible"
                >
                <button
                  id="minimal-brand-home-trigger"
                  onClick={handleTogglePractice}
                  className="flex flex-col items-center text-center lg:items-start lg:text-left group focus:outline-none focus-visible:ring-2 focus-visible:ring-stone-400 rounded-2xl transition-all cursor-pointer p-0.5 sm:p-1"
                  aria-label="Open practice guide"
                >
                  <h1 className="text-[32px] sm:text-[42px] md:text-[50px] lg:text-[56px] xl:text-[62px] 2xl:text-[76px] 3xl:text-[90px] 4xl:text-[104px] font-medium tracking-[0.09em] sm:tracking-[0.12em] lg:tracking-[0.14em] 2xl:tracking-[0.15em] uppercase leading-[1.08] text-[#18181B] group-hover:text-stone-700 transition-colors lg:whitespace-nowrap">
                    TALK WITH LIAM
                  </h1>
                  <p className="text-[16px] sm:text-lg md:text-xl lg:text-[21px] xl:text-[25px] 2xl:text-[32px] 3xl:text-[38px] 4xl:text-[42px] tracking-wider mt-2 sm:mt-3 md:mt-3.5 2xl:mt-5 3xl:mt-6 font-normal text-[#71717A] lg:whitespace-nowrap">
                    Psychotherapeutic Counselling
                  </p>
                </button>

                {/* Plain-English Practice Anchor (above Windy Dryden quote, no em-dashes) */}
                <p className="mt-6 sm:mt-7 lg:mt-5 2xl:mt-6 max-w-md sm:max-w-lg lg:max-w-xl 2xl:max-w-2xl 3xl:max-w-3xl text-[14.5px] sm:text-[15.5px] md:text-[16px] lg:text-[16px] 2xl:text-[20px] 3xl:text-[23px] text-stone-500 leading-relaxed font-light text-center lg:text-left select-text text-balance">
                  Grounded, direct, and relational counselling for individuals in Willerby, Hull, and online.
                </p>

                {/* Core Philosophy Epigraph */}
                <div className="mt-6 sm:mt-7 lg:mt-5 2xl:mt-7 3xl:mt-9 max-w-[330px] sm:max-w-md lg:max-w-2xl 2xl:max-w-3xl 3xl:max-w-4xl 4xl:max-w-5xl mx-auto lg:mx-0 text-center lg:text-left border-l-2 2xl:border-l-3 border-[#18181B] pl-3.5 sm:pl-4 lg:pl-5 2xl:pl-7 3xl:pl-8 py-1.5 2xl:py-2.5 select-text">
                  <p className="font-serif italic text-[15px] sm:text-[17px] md:text-[18.5px] lg:text-[22px] 2xl:text-[28px] 3xl:text-[34px] 4xl:text-[38px] text-[#18181B] font-medium leading-relaxed text-center lg:text-left text-balance">
                    &ldquo;How can I best help you today? Is it by helping you solve a problem, by just listening, or by encouraging you to get things off your chest without interruption?&rdquo;
                  </p>
                  <cite className="block text-[11px] sm:text-xs lg:text-sm 2xl:text-base 3xl:text-lg font-mono tracking-widest text-stone-600 uppercase not-italic mt-2.5 lg:mt-2 2xl:mt-3 3xl:mt-3.5 text-center lg:text-left">
                    — Prof. Windy Dryden
                  </cite>
                </div>

                {/* Refined Tactile Toolbar Buttons (Ultra-quiet micro-labels on mobile < lg; hover tooltips on desktop lg+) */}
                <div
                  className="mt-8 sm:mt-8 lg:mt-7 2xl:mt-9 3xl:mt-11 mb-1 lg:mb-3 flex items-start justify-center lg:justify-start gap-4 sm:gap-6 lg:gap-4 2xl:gap-6 3xl:gap-8 relative p-1 overflow-visible"
                >
                  {/* 1. Person Icon: Direct to About Liam */}
                  <div className="relative group/tooltip flex flex-col items-center">
                    <motion.a
                      href="/about/"
                      whileHover={{ scale: 1.08, y: -2 }}
                      whileTap={{ scale: 0.94 }}
                      id="minimal-portrait-toggle-btn"
                      onClick={(e) => {
                        if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                          e.preventDefault();
                          handleSelectViewMode('portrait');
                        }
                      }}
                      className="group/icon relative w-13 h-13 sm:w-15 sm:h-15 lg:w-14 lg:h-14 xl:w-15 xl:h-15 2xl:w-20 2xl:h-20 3xl:w-24 3xl:h-24 rounded-full border border-stone-200/90 ring-1 ring-stone-900/[0.04] bg-gradient-to-b from-white via-[#FCFBF8] to-[#F5F2EB] text-stone-700 hover:text-stone-950 hover:border-stone-400/90 shadow-[0_3px_12px_rgba(0,0,0,0.06),0_1px_2px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_24px_rgba(24,24,27,0.12),0_2px_4px_rgba(24,24,27,0.06)] flex items-center justify-center transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-stone-400 cursor-pointer overflow-hidden"
                      aria-label="About Liam"
                    >
                      <div className="absolute inset-0 rounded-full bg-gradient-to-b from-white/80 via-transparent to-black/[0.02] pointer-events-none" />
                      <User className="w-5.5 h-5.5 sm:w-6.5 sm:h-6.5 lg:w-6 lg:h-6 xl:w-6.5 xl:h-6.5 2xl:w-9 2xl:h-9 3xl:w-11 3xl:h-11 transition-transform duration-200 group-hover/icon:scale-110 relative z-10 shrink-0" />
                    </motion.a>
                    <span className="lg:hidden mt-1.5 text-[9.5px] sm:text-[10px] font-mono uppercase tracking-[0.12em] text-stone-500 leading-none">
                      About
                    </span>
                    <span className="hidden lg:block pointer-events-none absolute -bottom-8 2xl:-bottom-10 opacity-0 group-hover/tooltip:opacity-100 transition-opacity duration-200 whitespace-nowrap text-[10px] 2xl:text-[12px] font-mono tracking-wider uppercase text-stone-500 bg-white/95 backdrop-blur-xs px-2.5 py-0.5 rounded-md border border-stone-200/80 shadow-2xs z-30">
                      About Liam
                    </span>
                  </div>

                  {/* 2. How We Work Book Icon: Opens 6-Chapter Drawer */}
                  <div className="relative group/tooltip flex flex-col items-center">
                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.08, y: -2 }}
                      whileTap={{ scale: 0.94 }}
                      id="minimal-carousel-toggle-btn"
                      onClick={() => {
                        playSoftThump('default');
                        setIsSocialOpen(false);
                        setIsTheoryOpen(false);
                        setIsChaptersOpen((prev) => !prev);
                      }}
                      className={`group/icon relative w-13 h-13 sm:w-15 sm:h-15 lg:w-14 lg:h-14 xl:w-15 xl:h-15 2xl:w-20 2xl:h-20 3xl:w-24 3xl:h-24 rounded-full border flex items-center justify-center transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-stone-400 cursor-pointer overflow-hidden ${
                        isChaptersOpen
                          ? 'bg-[#18181B] text-[#FAF9F5] border-[#18181B] shadow-[0_6px_20px_rgba(24,24,27,0.22)]'
                          : 'border-stone-200/90 ring-1 ring-stone-900/[0.04] bg-gradient-to-b from-white via-[#FCFBF8] to-[#F5F2EB] text-stone-700 hover:text-stone-950 hover:border-stone-400/90 shadow-[0_3px_12px_rgba(0,0,0,0.06),0_1px_2px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_24px_rgba(24,24,27,0.12),0_2px_4px_rgba(24,24,27,0.06)]'
                      }`}
                      aria-label={isChaptersOpen ? 'Close practice sections' : 'Open practice sections'}
                      aria-expanded={isChaptersOpen}
                    >
                      {!isChaptersOpen && (
                        <div className="absolute inset-0 rounded-full bg-gradient-to-b from-white/80 via-transparent to-black/[0.02] pointer-events-none" />
                      )}
                      <AnimatePresence mode="wait" initial={false}>
                        {isChaptersOpen ? (
                          <motion.div
                            key="chapters-close"
                            initial={{ rotate: -90, opacity: 0 }}
                            animate={{ rotate: 0, opacity: 1 }}
                            exit={{ rotate: 90, opacity: 0 }}
                            transition={{ duration: 0.15 }}
                            className="relative z-10"
                          >
                            <X className="w-5.5 h-5.5 sm:w-6.5 sm:h-6.5 lg:w-6 lg:h-6 xl:w-6.5 xl:h-6.5 2xl:w-9 2xl:h-9 3xl:w-11 3xl:h-11" />
                          </motion.div>
                        ) : (
                          <motion.div
                            key="chapters-book"
                            initial={{ rotate: 90, opacity: 0 }}
                            animate={{ rotate: 0, opacity: 1 }}
                            exit={{ rotate: -90, opacity: 0 }}
                            transition={{ duration: 0.15 }}
                            className="relative z-10"
                          >
                            <BookOpen className="w-5.5 h-5.5 sm:w-6.5 sm:h-6.5 lg:w-6 lg:h-6 xl:w-6.5 xl:h-6.5 2xl:w-9 2xl:h-9 3xl:w-11 3xl:h-11 transition-transform duration-200 group-hover/icon:scale-110 group-hover/icon:-rotate-3 shrink-0" />
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.button>
                    <span
                      className={`lg:hidden mt-1.5 text-[9.5px] sm:text-[10px] font-mono uppercase tracking-[0.12em] leading-none transition-colors ${
                        isChaptersOpen ? 'text-[#18181B] font-medium' : 'text-stone-500'
                      }`}
                    >
                      Practice
                    </span>
                    {!isChaptersOpen && (
                      <span className="hidden lg:block pointer-events-none absolute -bottom-8 2xl:-bottom-10 opacity-0 group-hover/tooltip:opacity-100 transition-opacity duration-200 whitespace-nowrap text-[10px] 2xl:text-[12px] font-mono tracking-wider uppercase text-stone-500 bg-white/95 backdrop-blur-xs px-2.5 py-0.5 rounded-md border border-stone-200/80 shadow-2xs z-30">
                        How We Work
                      </span>
                    )}
                  </div>

                  {/* How We Work 6-Chapter Drawer (Labelled compact grid on mobile < lg; pure icon pill on desktop lg+) */}
                  <AnimatePresence>
                    {isChaptersOpen && (
                      <motion.nav
                        id="minimal-chapters-drawer"
                        aria-label="How We Work sections"
                        initial={{ opacity: 0, y: -8, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -8, scale: 0.95 }}
                        transition={{ duration: 0.18, ease: 'easeOut' }}
                        className="absolute top-full mt-2.5 left-1/2 -translate-x-1/2 lg:left-0 lg:translate-x-0 grid grid-cols-2 lg:flex lg:flex-row items-center gap-1 sm:gap-1.5 2xl:gap-2 p-2 lg:p-1.5 2xl:p-2 w-[280px] sm:w-[310px] lg:w-auto max-w-[calc(100vw-2rem)] bg-[#FAF9F5] border border-stone-300/90 shadow-[0_14px_32px_-6px_rgba(24,24,27,0.22),0_4px_12px_-2px_rgba(24,24,27,0.10)] lg:bg-[#FAF9F5]/60 lg:bg-gradient-to-b lg:from-white/75 lg:via-white/55 lg:to-[#FAF9F5]/45 lg:backdrop-blur-2xl lg:backdrop-saturate-150 lg:border-white/80 ring-1 ring-[#18181B]/[0.08] rounded-2xl lg:rounded-full lg:shadow-[0_10px_28px_-4px_rgba(24,24,27,0.12),0_4px_10px_-2px_rgba(24,24,27,0.06),inset_0_1px_1px_rgba(255,255,255,0.9)] z-50 lg:z-40"
                      >
                        {[
                          { label: 'How We Work', mobileLabel: 'How We Work', path: '/how-we-work', slideIdx: 0, Icon: BookOpen },
                          { label: 'Approach', mobileLabel: 'Approach', path: '/approach', slideIdx: 1, Icon: Compass },
                          { label: 'Areas of Work', mobileLabel: 'Areas', path: '/areas-of-work', slideIdx: 2, Icon: Layers },
                          { label: 'Fees (£30)', mobileLabel: 'Fees (£30)', path: '/fees', slideIdx: 3, Icon: CreditCard },
                          { label: 'Contact', mobileLabel: 'Contact', path: '/contact', slideIdx: 4, Icon: Mail },
                          { label: 'FAQs', mobileLabel: 'FAQs', path: '/faq', slideIdx: 5, Icon: HelpCircle },
                        ].map(({ label, mobileLabel, path, slideIdx, Icon }) => (
                          <div key={path} className="relative group/tooltip flex flex-col lg:items-center w-full lg:w-auto">
                            <motion.a
                              href={path}
                              whileHover={{ scale: 1.06, y: -1 }}
                              whileTap={{ scale: 0.96 }}
                              onClick={(e) => {
                                if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                                  e.preventDefault();
                                  setIsChaptersOpen(false);
                                  goToSlide(slideIdx);
                                }
                              }}
                              className="w-full lg:w-8 lg:h-8 2xl:w-12 2xl:h-12 px-2.5 py-2 lg:p-0 rounded-xl lg:rounded-full flex items-center justify-start lg:justify-center gap-2 text-stone-700 hover:text-stone-950 hover:bg-stone-100/90 transition-colors focus:outline-none cursor-pointer"
                              aria-label={label}
                            >
                              <Icon className="w-3.5 h-3.5 lg:w-4.5 lg:h-4.5 2xl:w-5.5 2xl:h-5.5 shrink-0" />
                              <span className="lg:hidden text-[11.5px] font-medium text-stone-800 whitespace-nowrap truncate">
                                {mobileLabel}
                              </span>
                            </motion.a>
                            <span className="hidden lg:block pointer-events-none absolute -bottom-7 2xl:-bottom-8 opacity-0 group-hover/tooltip:opacity-100 transition-opacity duration-200 whitespace-nowrap text-[10px] 2xl:text-[11.5px] font-mono tracking-wider uppercase text-stone-600 bg-white/95 backdrop-blur-xs px-2 py-0.5 rounded border border-stone-200/90 shadow-2xs z-50">
                              {label}
                            </span>
                          </div>
                        ))}
                      </motion.nav>
                    )}
                  </AnimatePresence>

                  {/* 3. TA Theory Hub Icon: Opens What is TA?, PAC Model & Drama Triangle Drawer */}
                  <div className="relative group/tooltip flex flex-col items-center">
                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.08, y: -2 }}
                      whileTap={{ scale: 0.94 }}
                      id="minimal-theory-toggle-btn"
                      onClick={() => {
                        playSoftThump('default');
                        setIsChaptersOpen(false);
                        setIsSocialOpen(false);
                        setIsTheoryOpen((prev) => !prev);
                      }}
                      className={`group/icon relative w-13 h-13 sm:w-15 sm:h-15 lg:w-14 lg:h-14 xl:w-15 xl:h-15 2xl:w-20 2xl:h-20 3xl:w-24 3xl:h-24 rounded-full border flex items-center justify-center transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-stone-400 cursor-pointer overflow-hidden ${
                        isTheoryOpen
                          ? 'bg-[#18181B] text-[#FAF9F5] border-[#18181B] shadow-[0_6px_20px_rgba(24,24,27,0.22)]'
                          : 'border-stone-200/90 ring-1 ring-stone-900/[0.04] bg-gradient-to-b from-white via-[#FCFBF8] to-[#F5F2EB] text-stone-700 hover:text-stone-950 hover:border-stone-400/90 shadow-[0_3px_12px_rgba(0,0,0,0.06),0_1px_2px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_24px_rgba(24,24,27,0.12),0_2px_4px_rgba(24,24,27,0.06)]'
                      }`}
                      aria-label={isTheoryOpen ? 'Close TA Theory menu' : 'Open TA Theory guides'}
                      aria-expanded={isTheoryOpen}
                    >
                      {!isTheoryOpen && (
                        <div className="absolute inset-0 rounded-full bg-gradient-to-b from-white/80 via-transparent to-black/[0.02] pointer-events-none" />
                      )}
                      <AnimatePresence mode="wait" initial={false}>
                        {isTheoryOpen ? (
                          <motion.div
                            key="theory-close"
                            initial={{ rotate: -90, opacity: 0 }}
                            animate={{ rotate: 0, opacity: 1 }}
                            exit={{ rotate: 90, opacity: 0 }}
                            transition={{ duration: 0.15 }}
                            className="relative z-10"
                          >
                            <X className="w-5.5 h-5.5 sm:w-6.5 sm:h-6.5 lg:w-6 lg:h-6 xl:w-6.5 xl:h-6.5 2xl:w-9 2xl:h-9 3xl:w-11 3xl:h-11" />
                          </motion.div>
                        ) : (
                          <motion.div
                            key="theory-stack"
                            initial={{ rotate: 90, opacity: 0 }}
                            animate={{ rotate: 0, opacity: 1 }}
                            exit={{ rotate: -90, opacity: 0 }}
                            transition={{ duration: 0.15 }}
                            className="relative z-10"
                          >
                            <PacStackIcon className="w-5.5 h-5.5 sm:w-6.5 sm:h-6.5 lg:w-6 lg:h-6 xl:w-6.5 xl:h-6.5 2xl:w-9 2xl:h-9 3xl:w-11 3xl:h-11 transition-transform duration-200 group-hover/icon:scale-110 shrink-0" />
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.button>
                    <span
                      className={`lg:hidden mt-1.5 text-[9.5px] sm:text-[10px] font-mono uppercase tracking-[0.12em] leading-none transition-colors ${
                        isTheoryOpen ? 'text-[#18181B] font-medium' : 'text-stone-500'
                      }`}
                    >
                      Theory
                    </span>
                    {!isTheoryOpen && (
                      <span className="hidden lg:block pointer-events-none absolute -bottom-8 2xl:-bottom-10 opacity-0 group-hover/tooltip:opacity-100 transition-opacity duration-200 whitespace-nowrap text-[10px] 2xl:text-[12px] font-mono tracking-wider uppercase text-stone-500 bg-white/95 backdrop-blur-xs px-2.5 py-0.5 rounded-md border border-stone-200/80 shadow-2xs z-30">
                        TA Theory
                      </span>
                    )}
                  </div>

                  {renderTheoryDrawer(
                    'minimal',
                    'absolute top-full mt-2.5 left-1/2 -translate-x-1/2 lg:left-0 lg:translate-x-0'
                  )}

                  {/* 4. Speech Bubble Icon */}
                  <div className="relative group/tooltip flex flex-col items-center">
                    <motion.button
                      whileHover={{ scale: 1.08, y: -2 }}
                      whileTap={{ scale: 0.94 }}
                      id="minimal-speech-bubble-btn"
                      onClick={() => {
                        playSoftThump('default');
                        setIsChaptersOpen(false);
                        setIsTheoryOpen(false);
                        setIsSocialOpen((prev) => !prev);
                      }}
                      className={`group/icon relative w-13 h-13 sm:w-15 sm:h-15 lg:w-14 lg:h-14 xl:w-15 xl:h-15 2xl:w-20 2xl:h-20 3xl:w-24 3xl:h-24 rounded-full border flex items-center justify-center transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-stone-400 cursor-pointer overflow-hidden ${
                        isSocialOpen
                          ? 'bg-[#18181B] text-[#FAF9F5] border-[#18181B] shadow-[0_6px_20px_rgba(24,24,27,0.22)]'
                          : 'border-stone-200/90 ring-1 ring-stone-900/[0.04] bg-gradient-to-b from-white via-[#FCFBF8] to-[#F5F2EB] text-stone-700 hover:text-stone-950 hover:border-stone-400/90 shadow-[0_3px_12px_rgba(0,0,0,0.06),0_1px_2px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_24px_rgba(24,24,27,0.12),0_2px_4px_rgba(24,24,27,0.06)]'
                      }`}
                      aria-label={isSocialOpen ? 'Close channels' : 'Open social & mail channels'}
                      aria-expanded={isSocialOpen}
                    >
                      {!isSocialOpen && (
                        <div className="absolute inset-0 rounded-full bg-gradient-to-b from-white/80 via-transparent to-black/[0.02] pointer-events-none" />
                      )}
                      <AnimatePresence mode="wait" initial={false}>
                        {isSocialOpen ? (
                          <motion.div
                            key="icon-close"
                            initial={{ rotate: -90, opacity: 0 }}
                            animate={{ rotate: 0, opacity: 1 }}
                            exit={{ rotate: 90, opacity: 0 }}
                            transition={{ duration: 0.15 }}
                            className="relative z-10"
                          >
                            <X className="w-5.5 h-5.5 sm:w-6.5 sm:h-6.5 lg:w-6 lg:h-6 xl:w-6.5 xl:h-6.5 2xl:w-9 2xl:h-9 3xl:w-11 3xl:h-11" />
                          </motion.div>
                        ) : (
                          <motion.div
                            key="icon-chat"
                            initial={{ rotate: 90, opacity: 0 }}
                            animate={{ rotate: 0, opacity: 1 }}
                            exit={{ rotate: 90, opacity: 0 }}
                            transition={{ duration: 0.15 }}
                            className="relative z-10"
                          >
                            <MessageCircle className="w-5.5 h-5.5 sm:w-6.5 sm:h-6.5 lg:w-6 lg:h-6 xl:w-6.5 xl:h-6.5 2xl:w-9 2xl:h-9 3xl:w-11 3xl:h-11 transition-transform duration-200 group-hover/icon:scale-110" />
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.button>
                    <span
                      className={`lg:hidden mt-1.5 text-[9.5px] sm:text-[10px] font-mono uppercase tracking-[0.12em] leading-none transition-colors ${
                        isSocialOpen ? 'text-[#18181B] font-medium' : 'text-stone-500'
                      }`}
                    >
                      Connect
                    </span>
                    {!isSocialOpen && (
                      <span className="hidden lg:block pointer-events-none absolute -bottom-8 2xl:-bottom-10 opacity-0 group-hover/tooltip:opacity-100 transition-opacity duration-200 whitespace-nowrap text-[10px] 2xl:text-[12px] font-mono tracking-wider uppercase text-stone-500 bg-white/95 backdrop-blur-xs px-2.5 py-0.5 rounded-md border border-stone-200/80 shadow-2xs z-30">
                        Connect
                      </span>
                    )}
                  </div>

                  {/* Social Channels Drawer (Labelled 2x2 grid on mobile < lg; pure icon pill on desktop lg+) */}
                  <AnimatePresence>
                    {isSocialOpen && (
                      <motion.div
                        id="minimal-social-channels-drawer"
                        initial={{ opacity: 0, y: -8, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -8, scale: 0.95 }}
                        transition={{ duration: 0.18, ease: 'easeOut' }}
                        className="absolute top-full mt-2.5 left-1/2 -translate-x-1/2 lg:left-0 lg:translate-x-0 grid grid-cols-2 lg:flex lg:flex-row items-center gap-1 sm:gap-1.5 2xl:gap-2 p-2 lg:p-1.5 2xl:p-2 w-[264px] sm:w-[290px] lg:w-auto max-w-[calc(100vw-2rem)] bg-[#FAF9F5] border border-stone-300/90 shadow-[0_14px_32px_-6px_rgba(24,24,27,0.22),0_4px_12px_-2px_rgba(24,24,27,0.10)] lg:bg-[#FAF9F5]/60 lg:bg-gradient-to-b lg:from-white/75 lg:via-white/55 lg:to-[#FAF9F5]/45 lg:backdrop-blur-2xl lg:backdrop-saturate-150 lg:border-white/80 ring-1 ring-[#18181B]/[0.08] rounded-2xl lg:rounded-full lg:shadow-[0_10px_28px_-4px_rgba(24,24,27,0.12),0_4px_10px_-2px_rgba(24,24,27,0.06),inset_0_1px_1px_rgba(255,255,255,0.9)] z-50 lg:z-40"
                      >
                        {/* Contact Form trigger */}
                        <div className="relative group/tooltip flex flex-col lg:items-center w-full lg:w-auto">
                          <motion.button
                            whileHover={{ scale: 1.06, y: -1 }}
                            whileTap={{ scale: 0.96 }}
                            id="minimal-channel-form-btn"
                            onClick={() => {
                              handleMailClick();
                              setIsSocialOpen(false);
                            }}
                            className="w-full lg:w-8 lg:h-8 2xl:w-12 2xl:h-12 px-2.5 py-2 lg:p-0 rounded-xl lg:rounded-full flex items-center justify-start lg:justify-center gap-2 text-stone-700 hover:text-stone-950 hover:bg-stone-100/90 transition-colors focus:outline-none cursor-pointer"
                            aria-label="Go to contact form"
                          >
                            <FileText className="w-3.5 h-3.5 lg:w-4.5 lg:h-4.5 2xl:w-5.5 2xl:h-5.5 shrink-0" />
                            <span className="lg:hidden text-[11.5px] font-medium text-stone-800 whitespace-nowrap">
                              Form
                            </span>
                          </motion.button>
                          <span className="hidden lg:block pointer-events-none absolute -bottom-7 2xl:-bottom-8 opacity-0 group-hover/tooltip:opacity-100 transition-opacity duration-200 whitespace-nowrap text-[10px] 2xl:text-[11.5px] font-mono tracking-wider uppercase text-stone-600 bg-white/95 backdrop-blur-xs px-2 py-0.5 rounded border border-stone-200/90 shadow-2xs z-50">
                            Form
                          </span>
                        </div>

                        {/* Direct Email link */}
                        <div className="relative group/tooltip flex flex-col lg:items-center w-full lg:w-auto">
                          <motion.a
                            whileHover={{ scale: 1.06, y: -1 }}
                            whileTap={{ scale: 0.96 }}
                            id="minimal-channel-mail-btn"
                            href={`mailto:${PRACTICAL_DETAILS.email}?subject=${encodeURIComponent('Therapy Enquiry - Talk With Liam')}`}
                            onClick={() => setIsSocialOpen(false)}
                            className="w-full lg:w-8 lg:h-8 2xl:w-12 2xl:h-12 px-2.5 py-2 lg:p-0 rounded-xl lg:rounded-full flex items-center justify-start lg:justify-center gap-2 text-stone-700 hover:text-stone-950 hover:bg-stone-100/90 transition-colors focus:outline-none cursor-pointer"
                            aria-label="Email Liam directly"
                          >
                            <Mail className="w-3.5 h-3.5 lg:w-4.5 lg:h-4.5 2xl:w-5.5 2xl:h-5.5 shrink-0" />
                            <span className="lg:hidden text-[11.5px] font-medium text-stone-800 whitespace-nowrap">
                              Email
                            </span>
                          </motion.a>
                          <span className="hidden lg:block pointer-events-none absolute -bottom-7 2xl:-bottom-8 opacity-0 group-hover/tooltip:opacity-100 transition-opacity duration-200 whitespace-nowrap text-[10px] 2xl:text-[11.5px] font-mono tracking-wider uppercase text-stone-600 bg-white/95 backdrop-blur-xs px-2 py-0.5 rounded border border-stone-200/90 shadow-2xs z-50">
                            Email
                          </span>
                        </div>

                        {/* Text / SMS link */}
                        <div className="relative group/tooltip flex flex-col lg:items-center w-full lg:w-auto">
                          <motion.a
                            whileHover={{ scale: 1.06, y: -1 }}
                            whileTap={{ scale: 0.96 }}
                            id="minimal-channel-sms-link"
                            href={`sms:${PRACTICAL_DETAILS.phoneRaw}?body=Hi%20Liam%2C%20I%27d%20like%20to%20enquire%20about%20a%20free%20initial%20chat.`}
                            onClick={() => setIsSocialOpen(false)}
                            className="w-full lg:w-8 lg:h-8 2xl:w-12 2xl:h-12 px-2.5 py-2 lg:p-0 rounded-xl lg:rounded-full flex items-center justify-start lg:justify-center gap-2 text-stone-700 hover:text-stone-950 hover:bg-stone-100/90 transition-colors focus:outline-none cursor-pointer"
                            aria-label="Send Liam a text message"
                          >
                            <MessageSquare className="w-3.5 h-3.5 lg:w-4.5 lg:h-4.5 2xl:w-5.5 2xl:h-5.5 shrink-0" />
                            <span className="lg:hidden text-[11.5px] font-medium text-stone-800 whitespace-nowrap">
                              Text / SMS
                            </span>
                          </motion.a>
                          <span className="hidden lg:block pointer-events-none absolute -bottom-7 2xl:-bottom-8 opacity-0 group-hover/tooltip:opacity-100 transition-opacity duration-200 whitespace-nowrap text-[10px] 2xl:text-[11.5px] font-mono tracking-wider uppercase text-stone-600 bg-white/95 backdrop-blur-xs px-2 py-0.5 rounded border border-stone-200/90 shadow-2xs z-50">
                            Text / SMS
                          </span>
                        </div>

                        {/* Psychology Today Profile */}
                        <div className="relative group/tooltip flex flex-col lg:items-center w-full lg:w-auto">
                          <motion.a
                            whileHover={{ scale: 1.06, y: -1 }}
                            whileTap={{ scale: 0.96 }}
                            id="minimal-channel-psychology-today-link"
                            href={PRACTICAL_DETAILS.social.psychologyToday || 'https://www.psychologytoday.com/profile/1850757'}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => setIsSocialOpen(false)}
                            className="w-full lg:w-8 lg:h-8 2xl:w-12 2xl:h-12 px-2.5 py-2 lg:p-0 rounded-xl lg:rounded-full flex items-center justify-start lg:justify-center gap-2 text-stone-700 hover:text-stone-950 hover:bg-stone-100/90 transition-colors focus:outline-none cursor-pointer"
                            aria-label="Visit Liam on Psychology Today"
                          >
                            <PsychologyTodayIcon className="w-3.5 h-3.5 lg:w-4.5 lg:h-4.5 2xl:w-5.5 2xl:h-5.5 shrink-0" />
                            <span className="lg:hidden text-[11.5px] font-medium text-stone-800 whitespace-nowrap">
                              Psych Today
                            </span>
                          </motion.a>
                          <span className="hidden lg:block pointer-events-none absolute -bottom-7 2xl:-bottom-8 opacity-0 group-hover/tooltip:opacity-100 transition-opacity duration-200 whitespace-nowrap text-[10px] 2xl:text-[11.5px] font-mono tracking-wider uppercase text-stone-600 bg-white/95 backdrop-blur-xs px-2 py-0.5 rounded border border-stone-200/90 shadow-2xs z-50">
                            Psychology Today
                          </span>
                        </div>

                        {/* WhatsApp link */}
                        <div className="relative group/tooltip flex flex-col lg:items-center w-full lg:w-auto">
                          <motion.a
                            whileHover={{ scale: 1.06, y: -1 }}
                            whileTap={{ scale: 0.96 }}
                            id="minimal-channel-whatsapp-link"
                            href={PRACTICAL_DETAILS.social.whatsapp || 'https://wa.me/447344145282?text=Hello%20Liam,%20I%27d%20like%20to%20enquire%20about%20counselling.'}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => setIsSocialOpen(false)}
                            className="w-full lg:w-8 lg:h-8 2xl:w-12 2xl:h-12 px-2.5 py-2 lg:p-0 rounded-xl lg:rounded-full flex items-center justify-start lg:justify-center gap-2 text-stone-700 hover:text-stone-950 hover:bg-stone-100/90 transition-colors focus:outline-none cursor-pointer"
                            aria-label="Message Liam on WhatsApp"
                          >
                            <WhatsAppIcon className="w-3.5 h-3.5 lg:w-4.5 lg:h-4.5 2xl:w-5.5 2xl:h-5.5 shrink-0" />
                            <span className="lg:hidden text-[11.5px] font-medium text-stone-800 whitespace-nowrap">
                              WhatsApp
                            </span>
                          </motion.a>
                          <span className="hidden lg:block pointer-events-none absolute -bottom-7 2xl:-bottom-8 opacity-0 group-hover/tooltip:opacity-100 transition-opacity duration-200 whitespace-nowrap text-[10px] 2xl:text-[11.5px] font-mono tracking-wider uppercase text-stone-600 bg-white/95 backdrop-blur-xs px-2 py-0.5 rounded border border-stone-200/90 shadow-2xs z-50">
                            WhatsApp
                          </span>
                        </div>

                        {/* YouTube Channel link */}
                        <div className="relative group/tooltip flex flex-col lg:items-center w-full lg:w-auto">
                          <motion.a
                            whileHover={{ scale: 1.06, y: -1 }}
                            whileTap={{ scale: 0.96 }}
                            id="minimal-channel-youtube-account-link"
                            href={PRACTICAL_DETAILS.social.youtube}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => setIsSocialOpen(false)}
                            className="w-full lg:w-8 lg:h-8 2xl:w-12 2xl:h-12 px-2.5 py-2 lg:p-0 rounded-xl lg:rounded-full flex items-center justify-start lg:justify-center gap-2 text-stone-700 hover:text-stone-950 hover:bg-stone-100/90 transition-colors focus:outline-none cursor-pointer"
                            aria-label="Visit Liam on YouTube"
                          >
                            <Youtube className="w-3.5 h-3.5 lg:w-4.5 lg:h-4.5 2xl:w-5.5 2xl:h-5.5 shrink-0" />
                            <span className="lg:hidden text-[11.5px] font-medium text-stone-800 whitespace-nowrap">
                              YouTube
                            </span>
                          </motion.a>
                          <span className="hidden lg:block pointer-events-none absolute -bottom-7 2xl:-bottom-8 opacity-0 group-hover/tooltip:opacity-100 transition-opacity duration-200 whitespace-nowrap text-[10px] 2xl:text-[11.5px] font-mono tracking-wider uppercase text-stone-600 bg-white/95 backdrop-blur-xs px-2 py-0.5 rounded border border-stone-200/90 shadow-2xs z-50">
                            YouTube
                          </span>
                        </div>

                        {/* Location & Parking Guide link (Desktop toolbar) */}
                        <div className="hidden lg:flex relative group/tooltip flex-col items-center">
                          <motion.button
                            whileHover={{ scale: 1.1, y: -1 }}
                            whileTap={{ scale: 0.95 }}
                            id="minimal-channel-location-btn"
                            onClick={() => {
                              setIsLocationOpen(true);
                              setIsSocialOpen(false);
                            }}
                            className="w-8 h-8 sm:w-9 sm:h-9 2xl:w-12 2xl:h-12 rounded-full flex items-center justify-center text-stone-700 hover:text-stone-950 hover:bg-stone-100/80 transition-colors focus:outline-none cursor-pointer"
                            aria-label="Location & Parking Guide"
                          >
                            <MapPin className="w-4 h-4 sm:w-4.5 sm:h-4.5 2xl:w-5.5 2xl:h-5.5 shrink-0" />
                          </motion.button>
                          <span className="hidden lg:block pointer-events-none absolute -bottom-7 2xl:-bottom-8 opacity-0 group-hover/tooltip:opacity-100 transition-opacity duration-200 whitespace-nowrap text-[10px] 2xl:text-[11.5px] font-mono tracking-wider uppercase text-stone-600 bg-white/95 backdrop-blur-xs px-2 py-0.5 rounded border border-stone-200/90 shadow-2xs z-50">
                            Parking
                          </span>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Accessible & Crawlable Chapter Index (zero visual footprint on homepage) */}
                <nav aria-label="Practice sections" className="sr-only">
                  <a href="/ta-theory/" onClick={(e) => { e.preventDefault(); handleSelectViewMode('ta-theory'); }}>Transactional Analysis (TA) Theory</a>
                  <a href="/pac-model/" onClick={(e) => { e.preventDefault(); handleSelectViewMode('pac-model'); }}>How We Work: The PAC Model</a>
                  <a href="/drama-triangle/" onClick={(e) => { e.preventDefault(); handleSelectViewMode('drama-triangle'); }}>The Drama Triangle</a>
                  <a href="/life-scripts/" onClick={(e) => { e.preventDefault(); handleSelectViewMode('life-scripts'); }}>Life Scripts, Drivers &amp; Injunctions</a>
                  <a href="/how-we-work/" onClick={(e) => { e.preventDefault(); goToSlide(0); }}>How We Work</a>
                  <a href="/approach/" onClick={(e) => { e.preventDefault(); goToSlide(1); }}>Approach</a>
                  <a href="/areas-of-work/" onClick={(e) => { e.preventDefault(); goToSlide(2); }}>Areas of Work</a>
                  <a href="/fees/" onClick={(e) => { e.preventDefault(); goToSlide(3); }}>Fees (£30)</a>
                  <a href="/contact/" onClick={(e) => { e.preventDefault(); goToSlide(4); }}>Contact</a>
                  <a href="/faq/" onClick={(e) => { e.preventDefault(); goToSlide(5); }}>FAQs</a>
                  <a href="/stroke-economy/" onClick={(e) => { e.preventDefault(); handleSelectViewMode('stroke-economy'); }}>The Stroke Economy</a>
                  <a href="/ok-corral/" onClick={(e) => { e.preventDefault(); handleSelectViewMode('ok-corral'); }}>The OK Corral</a>
                  <a href="/time-structuring/" onClick={(e) => { e.preventDefault(); handleSelectViewMode('time-structuring'); }}>Time Structuring</a>
                  <a href="/counselling-willerby-hull/" onClick={(e) => { e.preventDefault(); handleSelectViewMode('willerby-hull'); }}>Counselling in Willerby &amp; Hull</a>
                  <a href="/online-counselling-uk/" onClick={(e) => { e.preventDefault(); handleSelectViewMode('online-uk'); }}>Online Counselling UK</a>
                </nav>
              </div>

              {/* Right side empty placeholder in minimal mode */}
              <div className="hidden lg:block flex-1 h-full pointer-events-none" />
            </div>

            {/* In-flow non-sticky footer for minimal view - normal flex flow, never absolute */}
            <div className="w-full shrink-0 mt-auto pt-3 lg:pt-4 pb-1 sm:pb-2 flex justify-center z-10">
              <Footer
                onOpenPrivacy={() => setIsPrivacyOpen(true)}
                onOpenHelpline={() => setIsHelplineOpen(true)}
                onOpenLocation={() => setIsLocationOpen(true)}
                onOpenOverview={() => setIsOverviewOpen(true)}
                onOpenTrialLab={() => handleSelectViewMode('trial-pac')}
                onGoToWillerbyHull={() => handleSelectViewMode('willerby-hull')}
                onGoToOnlineUk={() => handleSelectViewMode('online-uk')}
              />
            </div>
            </motion.div>
          ) : viewMode === 'portrait' ? (
            /* Portrait & Full Essay Mode */
            <motion.div
              key="portrait-essay-layout-wrapper"
              initial={PAGE_BREATH_INITIAL}
              animate={PAGE_BREATH_ANIMATE}
              exit={PAGE_BREATH_EXIT}
              className="w-full flex-1 h-full min-h-0 relative overflow-visible"
            >
              {/* Mobile View: Single scrollable vertical stream (< lg) */}
              <div
                id="portrait-mobile-scroll-container"
                className="lg:hidden w-full h-full flex flex-col min-h-0 overflow-y-auto custom-scrollbar px-1.5 sm:px-4 py-1 select-text"
              >
                {/* 1. Uniform Mobile Header (< lg): Shared with Practice & TA Theory */}
                <MobileBrandHeader
                  activeView="about"
                  headingAs="h1"
                  onBrandClick={() => handleSelectViewMode('minimal')}
                  onGoToAbout={handleTogglePortrait}
                  onGoToPractice={() => goToSlide(0)}
                  onGoToTaTheory={() => handleSelectViewMode('ta-theory')}
                  onGoToPacModel={() => handleSelectViewMode('pac-model')}
                  onGoToDramaTriangle={() => handleSelectViewMode('drama-triangle')}
                  onGoToLifeScripts={() => handleSelectViewMode('life-scripts')}
                  onGoToContact={handleMailClick}
                />

                {/* 2. Portrait: Central, a bit smaller, with decent padding left and right */}
                <div className="w-full my-4 px-4 sm:px-8 flex justify-center shrink-0">
                  <PortraitCard
                    compact
                    onGoToContact={() => {
                      goToSlide(contactSlideIndex);
                    }}
                  />
                </div>

                {/* 3. Full Essay Content Flowing Underneath */}
                <div className="w-full pt-2 pb-12 px-1 sm:px-3">
                  <PhilosophyEssay
                    onGoToContact={() => {
                      goToSlide(contactSlideIndex);
                    }}
                  />

                  {/* Non-sticky Footer at the end of mobile essay with clearance above floating CONNECT */}
                  <div className="w-full pt-6 pb-16 flex justify-center shrink-0">
                    <Footer
                      onOpenPrivacy={() => setIsPrivacyOpen(true)}
                      onOpenHelpline={() => setIsHelplineOpen(true)}
                      onOpenLocation={() => setIsLocationOpen(true)}
                      onOpenOverview={() => setIsOverviewOpen(true)}
                      onOpenTrialLab={() => handleSelectViewMode('trial-pac')}
                      onGoToWillerbyHull={() => handleSelectViewMode('willerby-hull')}
                      onGoToOnlineUk={() => handleSelectViewMode('online-uk')}
                    />
                  </div>
                </div>
              </div>

              {/* Desktop View: Side-by-side (hidden on mobile, flex on lg:) */}
              <div
                id="portrait-desktop-split-container"
                className="hidden lg:flex w-full max-w-[2200px] mx-auto h-full flex-row items-stretch justify-between relative overflow-visible min-h-0 gap-6 lg:gap-10 xl:gap-14 2xl:gap-18 3xl:gap-24"
              >
                {/* Left Side: Brand, Heroicons & Complete Essay Scrolling Underneath */}
                <div
                  id="portrait-content-column"
                  className="w-[56%] xl:w-[58%] 2xl:w-[60%] h-full flex flex-col min-w-0 min-h-0 overflow-visible text-left z-20"
                >
                  {/* Header (H1, H2, Heroicons) */}
                  <div className="shrink-0 pt-1 relative z-30">
                    <button
                      id="brand-home-trigger-essay"
                      onClick={() => {
                        handleSelectViewMode('minimal');
                      }}
                      className="text-left group focus:outline-none focus-visible:ring-2 focus-visible:ring-stone-400 rounded-xl transition-all cursor-pointer"
                      aria-label="Return to homepage"
                    >
                      <h1 className="text-[20px] sm:text-[24px] md:text-[28px] lg:text-[32px] xl:text-[36px] 2xl:text-[46px] 3xl:text-[54px] font-medium tracking-[0.14em] 2xl:tracking-[0.15em] uppercase text-[#18181B] leading-[1.08] whitespace-nowrap group-hover:text-stone-700 transition-colors">
                        TALK WITH LIAM
                      </h1>
                      <p className="text-xs sm:text-sm md:text-[14px] 2xl:text-[18px] 3xl:text-[22px] text-[#71717A] tracking-wider mt-1.5 md:mt-2 2xl:mt-3.5 3xl:mt-4 font-normal whitespace-nowrap">
                        Psychotherapeutic Counselling
                      </p>
                    </button>

                    {/* Heroicons Toolbar under Psychotherapeutic Counselling */}
                    <div className="mt-4 sm:mt-5 2xl:mt-7 flex items-center gap-2.5 2xl:gap-3.5 relative">
                      {/* 1. Person Heroicon (Active: toggles portrait view) */}
                      <div className="relative group/tooltip flex flex-col items-center">
                        <motion.button
                          whileHover={{ scale: 1.08, y: -2 }}
                          whileTap={{ scale: 0.94 }}
                          id="practitioner-portrait-toggle-btn-active"
                          onClick={handleTogglePortrait}
                          className="group/icon w-10 h-10 2xl:w-13 2xl:h-13 3xl:w-15 3xl:h-15 rounded-full border bg-[#18181B] text-[#FAF9F5] border-[#18181B] shadow-[0_2px_10px_rgba(0,0,0,0.15)] flex items-center justify-center transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-stone-400 cursor-pointer shrink-0"
                          aria-label="Close portrait view"
                          aria-pressed={true}
                        >
                          <User className="w-4 h-4 2xl:w-5.5 2xl:h-5.5 3xl:w-6.5 3xl:h-6.5 transition-transform duration-200 group-hover/icon:scale-110 group-hover/icon:rotate-3 shrink-0" />
                        </motion.button>
                        <span className="pointer-events-none absolute -bottom-6 2xl:-bottom-8 3xl:-bottom-10 opacity-0 group-hover/tooltip:opacity-100 transition-opacity duration-200 whitespace-nowrap text-[9.5px] 2xl:text-[11.5px] 3xl:text-[13px] font-mono tracking-wider uppercase text-stone-500 bg-white/90 backdrop-blur-xs px-2 py-0.5 rounded-md border border-stone-200/80 shadow-2xs z-30">
                          About Liam
                        </span>
                      </div>

                      {/* 2. Practice Guide Book Icon */}
                      <div className="relative group/tooltip flex flex-col items-center">
                        <motion.button
                          whileHover={{ scale: 1.08, y: -2 }}
                          whileTap={{ scale: 0.94 }}
                          id="practitioner-carousel-toggle-btn-desktop"
                          onClick={handleTogglePractice}
                          className="group/icon w-10 h-10 2xl:w-13 2xl:h-13 3xl:w-15 3xl:h-15 rounded-full border bg-gradient-to-b from-white via-[#FCFBF8] to-[#F5F2EB] text-stone-700 hover:text-stone-950 border-stone-200/90 ring-1 ring-stone-900/[0.04] hover:border-stone-400/90 shadow-[0_2px_8px_rgba(0,0,0,0.05)] hover:shadow-[0_4px_16px_rgba(24,24,27,0.1)] flex items-center justify-center transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-stone-400 cursor-pointer shrink-0"
                          aria-label="Open practice guide"
                        >
                          <BookOpen className="w-4 h-4 2xl:w-5.5 2xl:h-5.5 3xl:w-6.5 3xl:h-6.5 transition-transform duration-200 group-hover/icon:scale-110 group-hover/icon:-rotate-3 shrink-0" />
                        </motion.button>
                        <span className="pointer-events-none absolute -bottom-6 2xl:-bottom-8 3xl:-bottom-10 opacity-0 group-hover/tooltip:opacity-100 transition-opacity duration-200 whitespace-nowrap text-[9.5px] 2xl:text-[11.5px] 3xl:text-[13px] font-mono tracking-wider uppercase text-stone-500 bg-white/90 backdrop-blur-xs px-2 py-0.5 rounded-md border border-stone-200/80 shadow-2xs z-30">
                          Practice
                        </span>
                      </div>

                      {/* 3. TA Theory Icon */}
                      <div className="relative group/tooltip flex flex-col items-center">
                        <motion.button
                          whileHover={{ scale: 1.08, y: -2 }}
                          whileTap={{ scale: 0.94 }}
                          id="practitioner-theory-toggle-btn-portrait-desktop"
                          onClick={() => {
                            playSoftThump('default');
                            setIsSocialOpen(false);
                            setIsTheoryOpen((prev) => !prev);
                          }}
                          className={`group/icon w-10 h-10 2xl:w-13 2xl:h-13 3xl:w-15 3xl:h-15 rounded-full border flex items-center justify-center transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-stone-400 cursor-pointer shrink-0 ${
                            isTheoryOpen
                              ? 'bg-[#18181B] text-[#FAF9F5] border-[#18181B] shadow-[0_2px_10px_rgba(0,0,0,0.15)]'
                              : 'bg-gradient-to-b from-white via-[#FCFBF8] to-[#F5F2EB] text-stone-700 hover:text-stone-950 border-stone-200/90 ring-1 ring-stone-900/[0.04] hover:border-stone-400/90 shadow-[0_2px_8px_rgba(0,0,0,0.05)] hover:shadow-[0_4px_16px_rgba(24,24,27,0.1)]'
                          }`}
                          aria-label="Transactional Analysis theory guides"
                          aria-expanded={isTheoryOpen}
                        >
                          <PacStackIcon className="w-4 h-4 2xl:w-5.5 2xl:h-5.5 3xl:w-6.5 3xl:h-6.5 transition-transform duration-200 group-hover/icon:scale-110 shrink-0" />
                        </motion.button>
                        {!isTheoryOpen && (
                          <span className="pointer-events-none absolute -bottom-6 2xl:-bottom-8 3xl:-bottom-10 opacity-0 group-hover/tooltip:opacity-100 transition-opacity duration-200 whitespace-nowrap text-[9.5px] 2xl:text-[11.5px] 3xl:text-[13px] font-mono tracking-wider uppercase text-stone-500 bg-white/90 backdrop-blur-xs px-2 py-0.5 rounded-md border border-stone-200/80 shadow-2xs z-30">
                            TA Theory
                          </span>
                        )}
                      </div>

                      {renderTheoryDrawer(
                        'portrait-desktop',
                        'absolute top-full mt-2 left-0'
                      )}

                      {/* 4. Speech Bubble Heroicon */}
                      <div className="relative group/tooltip flex flex-col items-center">
                        <motion.button
                          whileHover={{ scale: 1.08, y: -2 }}
                          whileTap={{ scale: 0.94 }}
                          id="speech-bubble-toggle-btn-essay"
                          onClick={() => {
                            playSoftThump('default');
                            setIsTheoryOpen(false);
                            setIsSocialOpen((prev) => !prev);
                          }}
                          className={`group/icon w-10 h-10 2xl:w-13 2xl:h-13 3xl:w-15 3xl:h-15 rounded-full border flex items-center justify-center transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-stone-400 cursor-pointer shrink-0 ${
                            isSocialOpen
                              ? 'bg-[#18181B] text-[#FAF9F5] border-[#18181B] shadow-[0_2px_10px_rgba(0,0,0,0.15)]'
                              : 'bg-gradient-to-b from-white via-[#FCFBF8] to-[#F5F2EB] text-stone-700 hover:text-stone-950 border-stone-200/90 ring-1 ring-stone-900/[0.04] hover:border-stone-400/90 shadow-[0_2px_8px_rgba(0,0,0,0.05)] hover:shadow-[0_4px_16px_rgba(24,24,27,0.1)]'
                          }`}
                          aria-label={isSocialOpen ? 'Close channels' : 'Open social & mail channels'}
                          aria-expanded={isSocialOpen}
                        >
                          <AnimatePresence mode="wait" initial={false}>
                            {isSocialOpen ? (
                              <motion.div
                                key="icon-close"
                                initial={{ rotate: -90, opacity: 0 }}
                                animate={{ rotate: 0, opacity: 1 }}
                                exit={{ rotate: 90, opacity: 0 }}
                                transition={{ duration: 0.2 }}
                              >
                                <X className="w-4 h-4 2xl:w-5.5 2xl:h-5.5 3xl:w-6.5 3xl:h-6.5" />
                              </motion.div>
                            ) : (
                              <motion.div
                                key="icon-chat"
                                initial={{ rotate: 90, opacity: 0 }}
                                animate={{ rotate: 0, opacity: 1 }}
                                exit={{ rotate: -90, opacity: 0 }}
                                transition={{ duration: 0.2 }}
                              >
                                <MessageCircle className="w-4 h-4 2xl:w-5.5 2xl:h-5.5 3xl:w-6.5 3xl:h-6.5 transition-transform duration-200 group-hover/icon:scale-110" />
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </motion.button>
                        {!isSocialOpen && (
                          <span className="pointer-events-none absolute -bottom-6 2xl:-bottom-8 3xl:-bottom-10 opacity-0 group-hover/tooltip:opacity-100 transition-opacity duration-200 whitespace-nowrap text-[9.5px] 2xl:text-[11.5px] 3xl:text-[13px] font-mono tracking-wider uppercase text-stone-500 bg-white/90 backdrop-blur-xs px-2 py-0.5 rounded-md border border-stone-200/80 shadow-2xs z-30">
                            Connect
                          </span>
                        )}
                      </div>

                      {/* Horizontal drawer underneath toolbar */}
                      <AnimatePresence>
                        {isSocialOpen && (
                          <motion.div
                            id="social-channels-drawer-essay"
                            initial={{ opacity: 0, y: -8, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: -8, scale: 0.95 }}
                            transition={{ duration: 0.18, ease: 'easeOut' }}
                            className="absolute top-full mt-2 left-0 flex flex-row items-center gap-1.5 2xl:gap-2 p-1.5 2xl:p-2 bg-[#FAF9F5]/60 bg-gradient-to-b from-white/75 via-white/55 to-[#FAF9F5]/45 backdrop-blur-2xl backdrop-saturate-150 border border-white/80 ring-1 ring-[#18181B]/[0.08] rounded-full shadow-[0_10px_28px_-4px_rgba(24,24,27,0.12),0_4px_10px_-2px_rgba(24,24,27,0.06),inset_0_1px_1px_rgba(255,255,255,0.9)] z-40"
                          >
                            <div className="relative group/tooltip flex flex-col items-center">
                              <motion.button
                                whileHover={{ scale: 1.06, y: -1 }}
                                whileTap={{ scale: 0.95 }}
                                id="channel-form-btn-essay"
                                onClick={handleMailClick}
                                className="w-8 h-8 2xl:w-10 2xl:h-10 3xl:w-12 3xl:h-12 rounded-full flex items-center justify-center text-stone-700 hover:text-stone-950 hover:bg-stone-100/90 transition-colors focus:outline-none cursor-pointer"
                                aria-label="Go to contact form"
                              >
                                <FileText className="w-4 h-4 2xl:w-5 2xl:h-5 3xl:w-6 3xl:h-6" />
                              </motion.button>
                              <span className="pointer-events-none absolute -bottom-7 2xl:-bottom-8 opacity-0 group-hover/tooltip:opacity-100 transition-opacity duration-200 whitespace-nowrap text-[10px] 2xl:text-[11.5px] font-mono tracking-wider uppercase text-stone-600 bg-white/95 backdrop-blur-xs px-2 py-0.5 rounded border border-stone-200/90 shadow-2xs z-50">
                                Form
                              </span>
                            </div>

                            <div className="relative group/tooltip flex flex-col items-center">
                              <motion.a
                                whileHover={{ scale: 1.06, y: -1 }}
                                whileTap={{ scale: 0.95 }}
                                id="channel-mail-btn-essay"
                                href={`mailto:${PRACTICAL_DETAILS.email}?subject=${encodeURIComponent('Therapy Enquiry - Talk With Liam')}`}
                                onClick={() => setIsSocialOpen(false)}
                                className="w-8 h-8 2xl:w-10 2xl:h-10 3xl:w-12 3xl:h-12 rounded-full flex items-center justify-center text-stone-700 hover:text-stone-950 hover:bg-stone-100/90 transition-colors focus:outline-none cursor-pointer"
                                aria-label="Email Liam directly"
                              >
                                <Mail className="w-4 h-4 2xl:w-5 2xl:h-5 3xl:w-6 3xl:h-6" />
                              </motion.a>
                              <span className="pointer-events-none absolute -bottom-7 2xl:-bottom-8 opacity-0 group-hover/tooltip:opacity-100 transition-opacity duration-200 whitespace-nowrap text-[10px] 2xl:text-[11.5px] font-mono tracking-wider uppercase text-stone-600 bg-white/95 backdrop-blur-xs px-2 py-0.5 rounded border border-stone-200/90 shadow-2xs z-50">
                                Email
                              </span>
                            </div>

                            <div className="relative group/tooltip flex flex-col items-center">
                              <motion.a
                                whileHover={{ scale: 1.06, y: -1 }}
                                whileTap={{ scale: 0.95 }}
                                id="channel-sms-link-essay"
                                href={`sms:${PRACTICAL_DETAILS.phoneRaw}?body=Hi%20Liam%2C%20I%27d%20like%20to%20enquire%20about%20a%20free%20initial%20chat.`}
                                onClick={() => setIsSocialOpen(false)}
                                className="w-8 h-8 2xl:w-10 2xl:h-10 3xl:w-12 3xl:h-12 rounded-full flex items-center justify-center text-stone-700 hover:text-stone-950 hover:bg-stone-100/90 transition-colors focus:outline-none cursor-pointer"
                                aria-label="Send Liam a text message"
                              >
                                <MessageSquare className="w-4 h-4 2xl:w-5 2xl:h-5 3xl:w-6 3xl:h-6" />
                              </motion.a>
                              <span className="pointer-events-none absolute -bottom-7 2xl:-bottom-8 opacity-0 group-hover/tooltip:opacity-100 transition-opacity duration-200 whitespace-nowrap text-[10px] 2xl:text-[11.5px] font-mono tracking-wider uppercase text-stone-600 bg-white/95 backdrop-blur-xs px-2 py-0.5 rounded border border-stone-200/90 shadow-2xs z-50">
                                Text / SMS
                              </span>
                            </div>

                            {/* Psychology Today Profile */}
                            <div className="relative group/tooltip flex flex-col items-center">
                              <motion.a
                                whileHover={{ scale: 1.06, y: -1 }}
                                whileTap={{ scale: 0.95 }}
                                id="channel-psychology-today-link-essay"
                                href={PRACTICAL_DETAILS.social.psychologyToday || 'https://www.psychologytoday.com/profile/1850757'}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => setIsSocialOpen(false)}
                                className="w-8 h-8 2xl:w-10 2xl:h-10 3xl:w-12 3xl:h-12 rounded-full flex items-center justify-center text-stone-700 hover:text-stone-950 hover:bg-stone-100/90 transition-colors focus:outline-none cursor-pointer"
                                aria-label="Visit Liam on Psychology Today"
                              >
                                <PsychologyTodayIcon className="w-4 h-4 2xl:w-5 2xl:h-5 3xl:w-6 3xl:h-6" />
                              </motion.a>
                              <span className="pointer-events-none absolute -bottom-7 2xl:-bottom-8 opacity-0 group-hover/tooltip:opacity-100 transition-opacity duration-200 whitespace-nowrap text-[10px] 2xl:text-[11.5px] font-mono tracking-wider uppercase text-stone-600 bg-white/95 backdrop-blur-xs px-2 py-0.5 rounded border border-stone-200/90 shadow-2xs z-50">
                                Psychology Today
                              </span>
                            </div>

                            <div className="relative group/tooltip flex flex-col items-center">
                              <motion.a
                                whileHover={{ scale: 1.06, y: -1 }}
                                whileTap={{ scale: 0.95 }}
                                id="channel-whatsapp-link-essay"
                                href={PRACTICAL_DETAILS.social.whatsapp || 'https://wa.me/447344145282?text=Hello%20Liam,%20I%27d%20like%20to%20enquire%20about%20counselling.'}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => setIsSocialOpen(false)}
                                className="w-8 h-8 2xl:w-10 2xl:h-10 3xl:w-12 3xl:h-12 rounded-full flex items-center justify-center text-stone-700 hover:text-stone-950 hover:bg-stone-100/90 transition-colors focus:outline-none cursor-pointer"
                                aria-label="Message Liam on WhatsApp"
                              >
                                <WhatsAppIcon className="w-4 h-4 2xl:w-5 2xl:h-5 3xl:w-6 3xl:h-6" />
                              </motion.a>
                              <span className="pointer-events-none absolute -bottom-7 2xl:-bottom-8 opacity-0 group-hover/tooltip:opacity-100 transition-opacity duration-200 whitespace-nowrap text-[10px] 2xl:text-[11.5px] font-mono tracking-wider uppercase text-stone-600 bg-white/95 backdrop-blur-xs px-2 py-0.5 rounded border border-stone-200/90 shadow-2xs z-50">
                                WhatsApp
                              </span>
                            </div>

                            <div className="relative group/tooltip flex flex-col items-center">
                              <motion.a
                                whileHover={{ scale: 1.06, y: -1 }}
                                whileTap={{ scale: 0.95 }}
                                id="channel-youtube-account-link-essay"
                                href={PRACTICAL_DETAILS.social.youtube}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => setIsSocialOpen(false)}
                                className="w-8 h-8 2xl:w-10 2xl:h-10 3xl:w-12 3xl:h-12 rounded-full flex items-center justify-center text-stone-700 hover:text-stone-950 hover:bg-stone-100/90 transition-colors focus:outline-none cursor-pointer"
                                aria-label="Visit Liam on YouTube"
                              >
                                <Youtube className="w-4 h-4 2xl:w-5 2xl:h-5 3xl:w-6 3xl:h-6" />
                              </motion.a>
                              <span className="pointer-events-none absolute -bottom-7 2xl:-bottom-8 opacity-0 group-hover/tooltip:opacity-100 transition-opacity duration-200 whitespace-nowrap text-[10px] 2xl:text-[11.5px] font-mono tracking-wider uppercase text-stone-600 bg-white/95 backdrop-blur-xs px-2 py-0.5 rounded border border-stone-200/90 shadow-2xs z-50">
                                YouTube
                              </span>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>

                  {/* All essay content scrolling underneath H1/H2 */}
                  <div className="flex-1 overflow-y-auto custom-scrollbar pt-5 pr-2 sm:pr-4 pb-8 min-h-0 mt-3 relative z-10">
                    <PhilosophyEssay
                      onGoToContact={() => {
                        goToSlide(contactSlideIndex);
                      }}
                    />

                    {/* Non-sticky Footer at the end of desktop essay */}
                    <div className="w-full pt-8 pb-4 border-t border-stone-200/80 mt-8 flex justify-start shrink-0">
                      <Footer
                        onOpenPrivacy={() => setIsPrivacyOpen(true)}
                        onOpenHelpline={() => setIsHelplineOpen(true)}
                        onOpenLocation={() => setIsLocationOpen(true)}
                        onOpenOverview={() => setIsOverviewOpen(true)}
                        onOpenTrialLab={() => handleSelectViewMode('trial-pac')}
                        onGoToWillerbyHull={() => handleSelectViewMode('willerby-hull')}
                        onGoToOnlineUk={() => handleSelectViewMode('online-uk')}
                      />
                    </div>
                  </div>
                </div>

                {/* Right Side: Portrait Taking Up The Right Hand Side */}
                <div
                  id="portrait-static-right-column"
                  className="w-[44%] xl:w-[42%] h-full flex items-center justify-center relative overflow-hidden min-h-0 shrink-0 p-1 lg:p-2"
                >
                  <PortraitCard
                    onGoToContact={() => {
                      goToSlide(contactSlideIndex);
                    }}
                  />
                </div>
              </div>
            </motion.div>
          ) : viewMode === 'free-child' ? (
            <motion.div
              key="free-child-page-wrapper"
              initial={PAGE_BREATH_INITIAL}
              animate={PAGE_BREATH_ANIMATE}
              exit={PAGE_BREATH_EXIT}
              className="w-full flex-1 h-full min-h-0 relative overflow-hidden flex flex-col"
            >
              <FreeChildPage
                onBackToLanding={() => handleSelectViewMode('minimal')}
                onNavigateToSlides={(slideIdx) => {
                  goToSlide(slideIdx ?? 0);
                }}
                onGoToAboutLiam={() => handleSelectViewMode('portrait')}
                onGoToTaTheory={() => handleSelectViewMode('ta-theory')}
                onGoToPacModel={() => handleSelectViewMode('pac-model')}
                onGoToDramaTriangle={() => handleSelectViewMode('drama-triangle')}
                onGoToLifeScripts={() => handleSelectViewMode('life-scripts')}
                onGoToContact={() => {
                  goToSlide(contactSlideIndex);
                }}
              />
            </motion.div>
          ) : viewMode === 'trial-pac' ? (
            <motion.div
              key="trial-pac-page-wrapper"
              initial={PAGE_BREATH_INITIAL}
              animate={PAGE_BREATH_ANIMATE}
              exit={PAGE_BREATH_EXIT}
              className="w-full flex-1 h-full min-h-0 relative overflow-hidden flex flex-col"
            >
              <TrialPacDialoguePage
                onBackToSite={() => handleSelectViewMode('minimal')}
                onGoToContact={() => {
                  goToSlide(contactSlideIndex);
                }}
              />
            </motion.div>
          ) : viewMode === 'practice' ? (
            <motion.div
              key="practice-story-fullbleed-wrapper"
              initial={PAGE_BREATH_INITIAL}
              animate={PAGE_BREATH_ANIMATE}
              exit={PAGE_BREATH_EXIT}
              className="w-full flex-1 h-full min-h-0 relative overflow-hidden flex flex-col"
            >
              <PracticeStoryView
                activeSectionIndex={currentSlideIndex}
                sectionJumpRequest={sectionJumpRequest}
                onSectionChange={handlePracticeSectionChange}
                onBackToLanding={() => handleSelectViewMode('minimal')}
                onGoToAbout={() => handleSelectViewMode('portrait')}
                onGoToTaTheory={() => handleSelectViewMode('ta-theory')}
                onCopyEmail={handleCopyEmail}
                copiedEmail={copiedEmail}
                onOpenPrivacy={() => setIsPrivacyOpen(true)}
                onOpenHelpline={() => setIsHelplineOpen(true)}
                onOpenLocation={() => setIsLocationOpen(true)}
              />
            </motion.div>
          ) : viewMode === 'ta-theory' ||
            viewMode === 'pac-model' ||
            viewMode === 'drama-triangle' ||
            viewMode === 'life-scripts' ||
            viewMode === 'stroke-economy' ||
            viewMode === 'ok-corral' ||
            viewMode === 'time-structuring' ||
            viewMode === 'willerby-hull' ||
            viewMode === 'online-uk' ||
            viewMode === 'pac-model-3d' ||
            viewMode === 'drama-triangle-3d' ? (
            <motion.div
              key="pac-model-page-wrapper"
              initial={PAGE_BREATH_INITIAL}
              animate={PAGE_BREATH_ANIMATE}
              exit={PAGE_BREATH_EXIT}
              className="w-full max-w-[2400px] mx-auto flex-1 flex flex-col lg:flex-row items-stretch justify-between relative isolate overflow-visible min-h-0 gap-3 sm:gap-4 lg:gap-8 xl:gap-12 2xl:gap-16 3xl:gap-20"
            >
              {/* Floating ambient negative-space words & soft radial light blooms mounted WITH this view and pinned strictly behind sidebar & stage (z-0) */}
              <div
                aria-hidden="true"
                className="absolute -inset-x-6 -inset-y-4 lg:-inset-x-24 lg:-inset-y-8 pointer-events-none overflow-hidden select-none z-0 isolate"
              >
                <div
                  className="absolute -top-[18%] right-[6%] w-[52vw] h-[52vw] max-w-[740px] max-h-[740px] rounded-full blur-3xl opacity-80"
                  style={{
                    background:
                      'radial-gradient(circle, rgba(45, 90, 67, 0.16) 0%, rgba(45, 90, 67, 0.05) 48%, rgba(45, 90, 67, 0) 75%)',
                  }}
                />
                <div
                  className="absolute -bottom-[20%] left-[20%] w-[56vw] h-[56vw] max-w-[780px] max-h-[780px] rounded-full blur-3xl opacity-80"
                  style={{
                    background:
                      'radial-gradient(circle, rgba(196, 186, 168, 0.44) 0%, rgba(196, 186, 168, 0.14) 50%, rgba(196, 186, 168, 0) 75%)',
                  }}
                />
                <div
                  className="absolute top-[28%] left-[44%] w-[40vw] h-[40vw] max-w-[540px] max-h-[540px] rounded-full blur-3xl opacity-70"
                  style={{
                    background:
                      'radial-gradient(circle, rgba(45, 90, 67, 0.11) 0%, rgba(24, 24, 27, 0.03) 50%, rgba(24, 24, 27, 0) 75%)',
                  }}
                />
                <AmbientNegativeSpaceWords variant="backdrop" />
              </div>

              {/* Left Side: Brand, Hero Toolbar & Footer (Desktop >= lg — Shared across Practice & TA Theory) */}
              <div
                id="hero-brand-block-pac"
                className="hidden lg:flex lg:w-[280px] xl:w-[320px] 2xl:w-[420px] 3xl:w-[480px] shrink-0 flex-col items-start justify-between h-full text-left select-none relative z-20 py-2"
              >
                <div className="w-full shrink-0 relative z-30">
                  <button
                    id="brand-home-trigger-pac"
                    onClick={() => {
                      handleSelectViewMode('minimal');
                    }}
                    className="flex flex-col items-start text-left group focus:outline-none focus-visible:ring-2 focus-visible:ring-stone-400 rounded-xl transition-all cursor-pointer"
                    aria-label="Return to homepage"
                  >
                    <h1 className="text-[30px] xl:text-[34px] 2xl:text-[44px] 3xl:text-[52px] font-medium tracking-[0.14em] 2xl:tracking-[0.15em] uppercase leading-[1.08] whitespace-nowrap transition-colors text-[#18181B] group-hover:text-stone-700">
                      TALK WITH LIAM
                    </h1>
                    <p className="text-[14px] 2xl:text-[18px] 3xl:text-[22px] tracking-wider mt-2 2xl:mt-3.5 3xl:mt-4 font-normal whitespace-nowrap text-[#71717A]">
                      Psychotherapeutic Counselling
                    </p>
                  </button>

                  {/* Heroicons Toolbar under Psychotherapeutic Counselling */}
                  <div className="mt-5 2xl:mt-7 flex items-center justify-start gap-2.5 2xl:gap-3.5 relative shrink-0 p-1 overflow-visible">
                    {/* 1. Person Heroicon: About Liam */}
                    <div className="relative group/tooltip flex flex-col items-center">
                      <motion.button
                        whileHover={{ scale: 1.08, y: -2 }}
                        whileTap={{ scale: 0.94 }}
                        id="practitioner-portrait-toggle-btn-pac"
                        onClick={() => {
                          setIsSocialOpen(false);
                          setIsTheoryOpen(false);
                          handleTogglePortrait();
                        }}
                        className="group/icon w-10 h-10 2xl:w-13 2xl:h-13 3xl:w-15 3xl:h-15 rounded-full border flex items-center justify-center transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-stone-400 cursor-pointer shrink-0 bg-gradient-to-b from-white via-[#FCFBF8] to-[#F5F2EB] text-stone-700 hover:text-stone-950 border-stone-200/90 ring-1 ring-stone-900/[0.04] hover:border-stone-400/90 shadow-[0_2px_8px_rgba(0,0,0,0.05)] hover:shadow-[0_4px_16px_rgba(24,24,27,0.1)]"
                        aria-label="About Liam"
                      >
                        <User className="w-4 h-4 2xl:w-5.5 2xl:h-5.5 3xl:w-6.5 3xl:h-6.5 transition-transform duration-200 group-hover/icon:scale-110 group-hover/icon:rotate-3 shrink-0" />
                      </motion.button>
                      <span className="pointer-events-none absolute -bottom-6 2xl:-bottom-8 3xl:-bottom-10 opacity-0 group-hover/tooltip:opacity-100 transition-opacity duration-200 whitespace-nowrap text-[9.5px] 2xl:text-[11.5px] 3xl:text-[13px] font-mono tracking-wider uppercase text-stone-500 bg-white/90 backdrop-blur-xs px-2 py-0.5 rounded-md border border-stone-200/80 shadow-2xs z-30">
                        About Liam
                      </span>
                    </div>

                    {/* 2. Practice Guide Book Icon */}
                    <div className="relative group/tooltip flex flex-col items-center">
                      <motion.button
                        whileHover={{ scale: 1.08, y: -2 }}
                        whileTap={{ scale: 0.94 }}
                        id="practitioner-carousel-toggle-btn-pac"
                        onClick={handleTogglePractice}
                        aria-pressed={viewMode === 'practice'}
                        className={`group/icon w-10 h-10 2xl:w-13 2xl:h-13 3xl:w-15 3xl:h-15 rounded-full border flex items-center justify-center transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-stone-400 cursor-pointer shrink-0 ${
                          viewMode === 'practice'
                            ? 'bg-[#18181B] text-[#FAF9F5] border-[#18181B] shadow-[0_2px_10px_rgba(0,0,0,0.15)]'
                            : 'bg-gradient-to-b from-white via-[#FCFBF8] to-[#F5F2EB] text-stone-700 hover:text-stone-950 border-stone-200/90 ring-1 ring-stone-900/[0.04] hover:border-stone-400/90 shadow-[0_2px_8px_rgba(0,0,0,0.05)] hover:shadow-[0_4px_16px_rgba(24,24,27,0.1)]'
                        }`}
                        aria-label="Open practice guide"
                      >
                        <BookOpen className="w-4 h-4 2xl:w-5.5 2xl:h-5.5 3xl:w-6.5 3xl:h-6.5 transition-transform duration-200 group-hover/icon:scale-110 group-hover/icon:-rotate-3 shrink-0" />
                      </motion.button>
                      <span className="pointer-events-none absolute -bottom-6 2xl:-bottom-8 3xl:-bottom-10 opacity-0 group-hover/tooltip:opacity-100 transition-opacity duration-200 whitespace-nowrap text-[9.5px] 2xl:text-[11.5px] 3xl:text-[13px] font-mono tracking-wider uppercase text-stone-500 bg-white/90 backdrop-blur-xs px-2 py-0.5 rounded-md border border-stone-200/80 shadow-2xs z-30">
                        Practice
                      </span>
                    </div>

                    {/* 3. TA Theory Icon (Active in TA Theory hub and model views) */}
                    <div className="relative group/tooltip flex flex-col items-center">
                      <motion.button
                        whileHover={{ scale: 1.08, y: -2 }}
                        whileTap={{ scale: 0.94 }}
                        id="practitioner-theory-toggle-btn-ta-active"
                        onClick={() => {
                          playSoftThump('default');
                          setIsSocialOpen(false);
                          setIsTheoryOpen((prev) => !prev);
                        }}
                        aria-pressed={viewMode !== 'practice'}
                        aria-expanded={isTheoryOpen}
                        className={`group/icon w-10 h-10 2xl:w-13 2xl:h-13 3xl:w-15 3xl:h-15 rounded-full border flex items-center justify-center transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-stone-400 cursor-pointer shrink-0 ${
                          viewMode !== 'practice' || isTheoryOpen
                            ? 'bg-[#18181B] text-[#FAF9F5] border-[#18181B] shadow-[0_2px_10px_rgba(0,0,0,0.15)]'
                            : 'bg-gradient-to-b from-white via-[#FCFBF8] to-[#F5F2EB] text-stone-700 hover:text-stone-950 border-stone-200/90 ring-1 ring-stone-900/[0.04] hover:border-stone-400/90 shadow-[0_2px_8px_rgba(0,0,0,0.05)] hover:shadow-[0_4px_16px_rgba(24,24,27,0.1)]'
                        }`}
                        aria-label="Open TA Theory menu"
                      >
                        <PacStackIcon className="w-4 h-4 2xl:w-5.5 2xl:h-5.5 3xl:w-6.5 3xl:h-6.5 transition-transform duration-200 group-hover/icon:scale-110 shrink-0" />
                      </motion.button>
                      {!isTheoryOpen && (
                        <span className="pointer-events-none absolute -bottom-6 2xl:-bottom-8 3xl:-bottom-10 opacity-0 group-hover/tooltip:opacity-100 transition-opacity duration-200 whitespace-nowrap text-[9.5px] 2xl:text-[11.5px] 3xl:text-[13px] font-mono tracking-wider uppercase text-stone-500 bg-white/90 backdrop-blur-xs px-2 py-0.5 rounded-md border border-stone-200/80 shadow-2xs z-30">
                          TA Theory
                        </span>
                      )}
                    </div>

                    {renderTheoryDrawer(
                      'ta-desktop',
                      'absolute top-full mt-2 left-0'
                    )}

                  {/* 4. Speech Bubble Heroicon: Opens channels drawer underneath */}
                  <div className="relative group/tooltip flex flex-col items-center">
                    <motion.button
                      whileHover={{ scale: 1.08, y: -2 }}
                      whileTap={{ scale: 0.94 }}
                      id="speech-bubble-toggle-btn-pac"
                      onClick={() => {
                        playSoftThump('default');
                        setIsTheoryOpen(false);
                        setIsSocialOpen((prev) => !prev);
                      }}
                      className={`group/icon w-10 h-10 2xl:w-13 2xl:h-13 3xl:w-15 3xl:h-15 rounded-full border flex items-center justify-center transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-stone-400 cursor-pointer shrink-0 ${
                        isSocialOpen
                          ? 'bg-[#18181B] text-[#FAF9F5] border-[#18181B] shadow-[0_2px_10px_rgba(0,0,0,0.15)]'
                          : 'bg-gradient-to-b from-white via-[#FCFBF8] to-[#F5F2EB] text-stone-700 hover:text-stone-950 border-stone-200/90 ring-1 ring-stone-900/[0.04] hover:border-stone-400/90 shadow-[0_2px_8px_rgba(0,0,0,0.05)] hover:shadow-[0_4px_16px_rgba(24,24,27,0.1)]'
                      }`}
                      aria-label={isSocialOpen ? 'Close channels' : 'Open social & mail channels'}
                      aria-expanded={isSocialOpen}
                    >
                      <AnimatePresence mode="wait" initial={false}>
                        {isSocialOpen ? (
                          <motion.div
                            key="icon-close-pac"
                            initial={{ rotate: -90, opacity: 0 }}
                            animate={{ rotate: 0, opacity: 1 }}
                            exit={{ rotate: 90, opacity: 0 }}
                            transition={{ duration: 0.15 }}
                          >
                            <X className="w-4 h-4 2xl:w-5.5 2xl:h-5.5 3xl:w-6.5 3xl:h-6.5" />
                          </motion.div>
                        ) : (
                          <motion.div
                            key="icon-chat-pac"
                            initial={{ rotate: 90, opacity: 0 }}
                            animate={{ rotate: 0, opacity: 1 }}
                            exit={{ rotate: -90, opacity: 0 }}
                            transition={{ duration: 0.15 }}
                          >
                            <MessageCircle className="w-4 h-4 2xl:w-5.5 2xl:h-5.5 3xl:w-6.5 3xl:h-6.5 transition-transform duration-200 group-hover/icon:scale-110" />
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.button>
                    {!isSocialOpen && (
                      <span className="pointer-events-none absolute -bottom-6 2xl:-bottom-8 3xl:-bottom-10 opacity-0 group-hover/tooltip:opacity-100 transition-opacity duration-200 whitespace-nowrap text-[9.5px] 2xl:text-[11.5px] 3xl:text-[13px] font-mono tracking-wider uppercase text-stone-500 bg-white/90 backdrop-blur-xs px-2 py-0.5 rounded-md border border-stone-200/80 shadow-2xs z-30">
                        Connect
                      </span>
                    )}
                  </div>

                  {/* Horizontal drawer underneath toolbar */}
                  <AnimatePresence>
                    {isSocialOpen && (
                      <motion.div
                        id="social-channels-drawer-pac"
                        initial={{ opacity: 0, y: -8, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -8, scale: 0.95 }}
                        transition={{ duration: 0.18, ease: 'easeOut' }}
                        className="absolute top-full mt-2 left-0 flex flex-row items-center gap-1.5 2xl:gap-2 p-1.5 2xl:p-2 bg-[#FAF9F5]/60 bg-gradient-to-b from-white/75 via-white/55 to-[#FAF9F5]/45 backdrop-blur-2xl backdrop-saturate-150 border border-white/80 ring-1 ring-[#18181B]/[0.08] rounded-full shadow-[0_10px_28px_-4px_rgba(24,24,27,0.12),0_4px_10px_-2px_rgba(24,24,27,0.06),inset_0_1px_1px_rgba(255,255,255,0.9)] z-40"
                      >
                        <div className="relative group/tooltip flex flex-col items-center">
                          <motion.button
                            whileHover={{ scale: 1.06, y: -1 }}
                            whileTap={{ scale: 0.95 }}
                            id="channel-form-btn-pac"
                            onClick={handleMailClick}
                            className="w-8 h-8 2xl:w-10 2xl:h-10 3xl:w-12 3xl:h-12 rounded-full flex items-center justify-center transition-colors focus:outline-none cursor-pointer text-stone-700 hover:text-stone-950 hover:bg-stone-100/90"
                            aria-label="Go to contact form"
                          >
                            <FileText className="w-4 h-4 2xl:w-5 2xl:h-5 3xl:w-6 3xl:h-6" />
                          </motion.button>
                          <span className="pointer-events-none absolute -bottom-7 2xl:-bottom-8 opacity-0 group-hover/tooltip:opacity-100 transition-opacity duration-200 whitespace-nowrap text-[10px] 2xl:text-[11.5px] font-mono tracking-wider uppercase text-stone-600 bg-white/95 backdrop-blur-xs border border-stone-200/90 px-2 py-0.5 rounded shadow-2xs z-50">
                            Form
                          </span>
                        </div>

                        <div className="relative group/tooltip flex flex-col items-center">
                          <motion.a
                            whileHover={{ scale: 1.06, y: -1 }}
                            whileTap={{ scale: 0.95 }}
                            id="channel-mail-btn-pac"
                            href={`mailto:${PRACTICAL_DETAILS.email}?subject=${encodeURIComponent('Therapy Enquiry - Talk With Liam')}`}
                            onClick={() => setIsSocialOpen(false)}
                            className="w-8 h-8 2xl:w-10 2xl:h-10 3xl:w-12 3xl:h-12 rounded-full flex items-center justify-center transition-colors focus:outline-none cursor-pointer text-stone-700 hover:text-stone-950 hover:bg-stone-100/90"
                            aria-label="Email Liam directly"
                          >
                            <Mail className="w-4 h-4 2xl:w-5 2xl:h-5 3xl:w-6 3xl:h-6" />
                          </motion.a>
                          <span className="pointer-events-none absolute -bottom-7 2xl:-bottom-8 opacity-0 group-hover/tooltip:opacity-100 transition-opacity duration-200 whitespace-nowrap text-[10px] 2xl:text-[11.5px] font-mono tracking-wider uppercase text-stone-600 bg-white/95 backdrop-blur-xs border border-stone-200/90 px-2 py-0.5 rounded shadow-2xs z-50">
                            Email
                          </span>
                        </div>

                        <div className="relative group/tooltip flex flex-col items-center">
                          <motion.a
                            whileHover={{ scale: 1.06, y: -1 }}
                            whileTap={{ scale: 0.95 }}
                            id="channel-sms-link-pac"
                            href={`sms:${PRACTICAL_DETAILS.phoneRaw}?body=Hi%20Liam%2C%20I%27d%20like%20to%20enquire%20about%20a%20free%20initial%20chat.`}
                            onClick={() => setIsSocialOpen(false)}
                            className="w-8 h-8 2xl:w-10 2xl:h-10 3xl:w-12 3xl:h-12 rounded-full flex items-center justify-center transition-colors focus:outline-none cursor-pointer text-stone-700 hover:text-stone-950 hover:bg-stone-100/90"
                            aria-label="Send Liam a text message"
                          >
                            <MessageSquare className="w-4 h-4 2xl:w-5 2xl:h-5 3xl:w-6 3xl:h-6" />
                          </motion.a>
                          <span className="pointer-events-none absolute -bottom-7 2xl:-bottom-8 opacity-0 group-hover/tooltip:opacity-100 transition-opacity duration-200 whitespace-nowrap text-[10px] 2xl:text-[11.5px] font-mono tracking-wider uppercase text-stone-600 bg-white/95 backdrop-blur-xs border border-stone-200/90 px-2 py-0.5 rounded shadow-2xs z-50">
                            Text / SMS
                          </span>
                        </div>

                        <div className="relative group/tooltip flex flex-col items-center">
                          <motion.a
                            whileHover={{ scale: 1.06, y: -1 }}
                            whileTap={{ scale: 0.95 }}
                            id="channel-psychology-today-link-pac"
                            href={PRACTICAL_DETAILS.social.psychologyToday || 'https://www.psychologytoday.com/profile/1850757'}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => setIsSocialOpen(false)}
                            className="w-8 h-8 2xl:w-10 2xl:h-10 3xl:w-12 3xl:h-12 rounded-full flex items-center justify-center transition-colors focus:outline-none cursor-pointer text-stone-700 hover:text-stone-950 hover:bg-stone-100/90"
                            aria-label="Visit Liam on Psychology Today"
                          >
                            <PsychologyTodayIcon className="w-4 h-4 2xl:w-5 2xl:h-5 3xl:w-6 3xl:h-6" />
                          </motion.a>
                          <span className="pointer-events-none absolute -bottom-7 2xl:-bottom-8 opacity-0 group-hover/tooltip:opacity-100 transition-opacity duration-200 whitespace-nowrap text-[10px] 2xl:text-[11.5px] font-mono tracking-wider uppercase text-stone-600 bg-white/95 backdrop-blur-xs border border-stone-200/90 px-2 py-0.5 rounded shadow-2xs z-50">
                            Psychology Today
                          </span>
                        </div>

                        <div className="relative group/tooltip flex flex-col items-center">
                          <motion.a
                            whileHover={{ scale: 1.06, y: -1 }}
                            whileTap={{ scale: 0.95 }}
                            id="channel-whatsapp-link-pac"
                            href={PRACTICAL_DETAILS.social.whatsapp || 'https://wa.me/447344145282?text=Hello%20Liam,%20I%27d%20like%20to%20enquire%20about%20counselling.'}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => setIsSocialOpen(false)}
                            className="w-8 h-8 2xl:w-10 2xl:h-10 3xl:w-12 3xl:h-12 rounded-full flex items-center justify-center transition-colors focus:outline-none cursor-pointer text-stone-700 hover:text-stone-950 hover:bg-stone-100/90"
                            aria-label="Message Liam on WhatsApp"
                          >
                            <WhatsAppIcon className="w-4 h-4 2xl:w-5 2xl:h-5 3xl:w-6 3xl:h-6" />
                          </motion.a>
                          <span className="pointer-events-none absolute -bottom-7 2xl:-bottom-8 opacity-0 group-hover/tooltip:opacity-100 transition-opacity duration-200 whitespace-nowrap text-[10px] 2xl:text-[11.5px] font-mono tracking-wider uppercase text-stone-600 bg-white/95 backdrop-blur-xs border border-stone-200/90 px-2 py-0.5 rounded shadow-2xs z-50">
                            WhatsApp
                          </span>
                        </div>

                        <div className="relative group/tooltip flex flex-col items-center">
                          <motion.a
                            whileHover={{ scale: 1.06, y: -1 }}
                            whileTap={{ scale: 0.95 }}
                            id="channel-youtube-account-link-pac"
                            href={PRACTICAL_DETAILS.social.youtube}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => setIsSocialOpen(false)}
                            className="w-8 h-8 2xl:w-10 2xl:h-10 3xl:w-12 3xl:h-12 rounded-full flex items-center justify-center transition-colors focus:outline-none cursor-pointer text-stone-700 hover:text-stone-950 hover:bg-stone-100/90"
                            aria-label="Visit Liam on YouTube"
                          >
                            <Youtube className="w-4 h-4 2xl:w-5 2xl:h-5 3xl:w-6 3xl:h-6" />
                          </motion.a>
                          <span className="pointer-events-none absolute -bottom-7 2xl:-bottom-8 opacity-0 group-hover/tooltip:opacity-100 transition-opacity duration-200 whitespace-nowrap text-[10px] 2xl:text-[11.5px] font-mono tracking-wider uppercase text-stone-600 bg-white/95 backdrop-blur-xs border border-stone-200/90 px-2 py-0.5 rounded shadow-2xs z-50">
                            YouTube
                          </span>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                  </div>
                </div>

                {/* Non-sticky Footer anchored at bottom of desktop left sidebar */}
                <div className="mt-auto pt-6 pb-2 w-full flex justify-start shrink-0">
                  <Footer
                    layout="sidebar"
                    onOpenPrivacy={() => setIsPrivacyOpen(true)}
                    onOpenHelpline={() => setIsHelplineOpen(true)}
                    onOpenLocation={() => setIsLocationOpen(true)}
                    onOpenOverview={() => setIsOverviewOpen(true)}
                    onOpenTrialLab={() => handleSelectViewMode('trial-pac')}
                    onGoToWillerbyHull={() => handleSelectViewMode('willerby-hull')}
                    onGoToOnlineUk={() => handleSelectViewMode('online-uk')}
                  />
                </div>
              </div>

              {/* Right Side on Desktop (Card Stage matching Slides/Diary) / Full Stage on Mobile (< lg) */}
              <div
                id="pac-stage-dynamic-area"
                className="w-full flex-1 h-full min-w-0 min-h-0 flex items-center justify-center relative overflow-visible lg:py-4 lg:px-3.5 z-20 isolate"
              >
                <div
                  id="pac-model-stage-frame"
                  className="w-full h-full lg:max-w-[1600px] lg:max-h-[1100px] rounded-2xl lg:rounded-3xl border border-stone-200/80 bg-[#FAF9F5] shadow-sm lg:border-white/90 lg:bg-white/62 lg:backdrop-blur-2xl lg:backdrop-saturate-150 ring-1 ring-[#18181B]/[0.06] lg:shadow-[0_18px_48px_-14px_rgba(24,24,27,0.10),0_6px_18px_-6px_rgba(24,24,27,0.05),inset_0_1px_0_rgba(255,255,255,0.95),inset_0_0_28px_rgba(255,255,255,0.4)] flex flex-col overflow-hidden relative select-text"
                >
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={viewMode}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{
                        opacity: 1,
                        y: 0,
                        transition: { duration: 0.34, ease: BREATH_EASE },
                      }}
                      exit={{
                        opacity: 0,
                        y: -6,
                        transition: { duration: 0.2, ease: BREATH_EASE },
                      }}
                      className="w-full h-full flex flex-col min-h-0"
                    >
                      {viewMode === 'practice' ? (
                        <PracticeStoryView
                          activeSectionIndex={currentSlideIndex}
                          sectionJumpRequest={sectionJumpRequest}
                          onSectionChange={handlePracticeSectionChange}
                          onBackToLanding={() => handleSelectViewMode('minimal')}
                          onGoToAbout={() => handleSelectViewMode('portrait')}
                          onGoToTaTheory={() => handleSelectViewMode('ta-theory')}
                          onCopyEmail={handleCopyEmail}
                          copiedEmail={copiedEmail}
                          onOpenPrivacy={() => setIsPrivacyOpen(true)}
                          onOpenHelpline={() => setIsHelplineOpen(true)}
                          onOpenLocation={() => setIsLocationOpen(true)}
                        />
                      ) : viewMode === 'ta-theory' ? (
                        <TaTheoryPage
                          onBackToLanding={() => handleSelectViewMode('minimal')}
                          onGoToAboutLiam={() => handleSelectViewMode('portrait')}
                          onGoToPractice={() => goToSlide(0)}
                          onSelectGuide={(guideId) => handleSelectViewMode(guideId)}
                          onGoToFees={() => goToSlide(3)}
                          onGoToContact={handleMailClick}
                        />
                      ) : viewMode === 'pac-model' ? (
                        <PacModelPage
                          onBackToLanding={() => handleSelectViewMode('minimal')}
                          onNavigateToSlides={(slideIdx) => {
                            goToSlide(slideIdx ?? 0);
                          }}
                          onGoToAboutLiam={() => handleSelectViewMode('portrait')}
                          onGoToTaTheory={() => handleSelectViewMode('ta-theory')}
                          onGoToDramaTriangle={() => handleSelectViewMode('drama-triangle')}
                          onGoToLifeScripts={() => handleSelectViewMode('life-scripts')}
                          onGoToFees={() => goToSlide(3)}
                          onGoToContact={handleMailClick}
                        />
                      ) : viewMode === 'drama-triangle' ? (
                        <DramaTrianglePage
                          onBackToLanding={() => handleSelectViewMode('minimal')}
                          onGoToAboutLiam={() => handleSelectViewMode('portrait')}
                          onGoToPractice={() => goToSlide(0)}
                          onGoToTaTheory={() => handleSelectViewMode('ta-theory')}
                          onGoToPacModel={() => handleSelectViewMode('pac-model')}
                          onGoToLifeScripts={() => handleSelectViewMode('life-scripts')}
                          onGoToFees={() => goToSlide(3)}
                          onGoToContact={handleMailClick}
                        />
                      ) : viewMode === 'life-scripts' ? (
                        <LifeScriptsPage
                          onBackToLanding={() => handleSelectViewMode('minimal')}
                          onGoToAboutLiam={() => handleSelectViewMode('portrait')}
                          onGoToPractice={() => goToSlide(0)}
                          onGoToTaTheory={() => handleSelectViewMode('ta-theory')}
                          onGoToPacModel={() => handleSelectViewMode('pac-model')}
                          onGoToDramaTriangle={() => handleSelectViewMode('drama-triangle')}
                          onGoToFees={() => goToSlide(3)}
                          onGoToContact={handleMailClick}
                        />
                      ) : viewMode === 'stroke-economy' ? (
                        <StrokeEconomyPage
                          onBackToLanding={() => handleSelectViewMode('minimal')}
                          onGoToAboutLiam={() => handleSelectViewMode('portrait')}
                          onGoToPractice={() => goToSlide(0)}
                          onGoToTaTheory={() => handleSelectViewMode('ta-theory')}
                          onGoToPacModel={() => handleSelectViewMode('pac-model')}
                          onGoToDramaTriangle={() => handleSelectViewMode('drama-triangle')}
                          onGoToLifeScripts={() => handleSelectViewMode('life-scripts')}
                          onGoToFees={() => goToSlide(3)}
                          onGoToContact={handleMailClick}
                        />
                      ) : viewMode === 'ok-corral' ? (
                        <OkCorralPage
                          onBackToLanding={() => handleSelectViewMode('minimal')}
                          onGoToAboutLiam={() => handleSelectViewMode('portrait')}
                          onGoToPractice={() => goToSlide(0)}
                          onGoToTaTheory={() => handleSelectViewMode('ta-theory')}
                          onGoToPacModel={() => handleSelectViewMode('pac-model')}
                          onGoToDramaTriangle={() => handleSelectViewMode('drama-triangle')}
                          onGoToLifeScripts={() => handleSelectViewMode('life-scripts')}
                          onGoToStrokeEconomy={() => handleSelectViewMode('stroke-economy')}
                          onGoToTimeStructuring={() => handleSelectViewMode('time-structuring')}
                          onGoToFees={() => goToSlide(3)}
                          onGoToContact={handleMailClick}
                        />
                      ) : viewMode === 'time-structuring' ? (
                        <TimeStructuringPage
                          onBackToLanding={() => handleSelectViewMode('minimal')}
                          onGoToAboutLiam={() => handleSelectViewMode('portrait')}
                          onGoToPractice={() => goToSlide(0)}
                          onGoToTaTheory={() => handleSelectViewMode('ta-theory')}
                          onGoToPacModel={() => handleSelectViewMode('pac-model')}
                          onGoToDramaTriangle={() => handleSelectViewMode('drama-triangle')}
                          onGoToLifeScripts={() => handleSelectViewMode('life-scripts')}
                          onGoToStrokeEconomy={() => handleSelectViewMode('stroke-economy')}
                          onGoToOkCorral={() => handleSelectViewMode('ok-corral')}
                          onGoToFees={() => goToSlide(3)}
                          onGoToContact={handleMailClick}
                        />
                      ) : viewMode === 'willerby-hull' ? (
                        <LocalLandingPage
                          content={WILLERBY_HULL_CONTENT}
                          onBackToLanding={() => handleSelectViewMode('minimal')}
                          onGoToAboutLiam={() => handleSelectViewMode('portrait')}
                          onGoToPractice={() => goToSlide(0)}
                          onGoToTaTheory={() => handleSelectViewMode('ta-theory')}
                          onGoToPacModel={() => handleSelectViewMode('pac-model')}
                          onGoToDramaTriangle={() => handleSelectViewMode('drama-triangle')}
                          onGoToLifeScripts={() => handleSelectViewMode('life-scripts')}
                          onGoToFees={() => goToSlide(3)}
                          onGoToContact={handleMailClick}
                          onOpenLocation={() => setIsLocationOpen(true)}
                          onSwitchAlternatePage={() => handleSelectViewMode('online-uk')}
                          alternatePageLabel="Looking for online therapy UK-wide?"
                        />
                      ) : viewMode === 'online-uk' ? (
                        <LocalLandingPage
                          content={ONLINE_UK_CONTENT}
                          onBackToLanding={() => handleSelectViewMode('minimal')}
                          onGoToAboutLiam={() => handleSelectViewMode('portrait')}
                          onGoToPractice={() => goToSlide(0)}
                          onGoToTaTheory={() => handleSelectViewMode('ta-theory')}
                          onGoToPacModel={() => handleSelectViewMode('pac-model')}
                          onGoToDramaTriangle={() => handleSelectViewMode('drama-triangle')}
                          onGoToLifeScripts={() => handleSelectViewMode('life-scripts')}
                          onGoToFees={() => goToSlide(3)}
                          onGoToContact={handleMailClick}
                          onSwitchAlternatePage={() => handleSelectViewMode('willerby-hull')}
                          alternatePageLabel="Looking for in-person sessions in Willerby & Hull?"
                        />
                      ) : viewMode === 'pac-model-3d' ? (
                        <PacModel3DPreviewPage
                          onBackToLanding={() => handleSelectViewMode('minimal')}
                          onGoToAboutLiam={() => handleSelectViewMode('portrait')}
                          onGoToPractice={() => goToSlide(0)}
                          onGoToTaTheory={() => handleSelectViewMode('ta-theory')}
                          onGoToLivePacModel={() => handleSelectViewMode('pac-model')}
                          onGoToLiveDramaTriangle={() => handleSelectViewMode('drama-triangle')}
                          onGoToLifeScripts={() => handleSelectViewMode('life-scripts')}
                          onSwitchToTriangle3D={() => handleSelectViewMode('drama-triangle-3d')}
                          onGoToContact={handleMailClick}
                        />
                      ) : (
                        <DramaTriangle3DPreviewPage
                          onBackToLanding={() => handleSelectViewMode('minimal')}
                          onGoToAboutLiam={() => handleSelectViewMode('portrait')}
                          onGoToPractice={() => goToSlide(0)}
                          onGoToTaTheory={() => handleSelectViewMode('ta-theory')}
                          onGoToLivePacModel={() => handleSelectViewMode('pac-model')}
                          onGoToLiveDramaTriangle={() => handleSelectViewMode('drama-triangle')}
                          onGoToLifeScripts={() => handleSelectViewMode('life-scripts')}
                          onSwitchToPac3D={() => handleSelectViewMode('pac-model-3d')}
                          onGoToContact={handleMailClick}
                        />
                      )}
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </main>

      {/* Monochrome Floating Connect Speed-Dial (Shown on all public subpages except minimal homepage and private trial) */}
      {viewMode !== 'minimal' && viewMode !== 'trial-pac' && (
        <FloatingConnectSpeedDial onOpenContactForm={handleMailClick} />
      )}

      {/* 4. Global Floating Toast */}
      <Toast toast={toast} onDismiss={() => setToast(null)} />

      {/* 5. Practice Index Grid Modal */}
      <OverviewModal
        isOpen={isOverviewOpen}
        onClose={() => setIsOverviewOpen(false)}
        currentIndex={currentSlideIndex}
        onSelectSlide={goToSlide}
      />

      {/* 6. Confidential Crisis Helpline Modal */}
      <HelplineModal
        isOpen={isHelplineOpen}
        onClose={() => setIsHelplineOpen(false)}
      />

      {/* 7. Privacy & Data Protection Policy Modal */}
      <PrivacyPolicyModal
        isOpen={isPrivacyOpen}
        onClose={() => setIsPrivacyOpen(false)}
        analyticsConsent={analyticsConsent}
        onUpdateAnalyticsConsent={handleUpdateAnalyticsConsent}
      />

      {/* Optional Analytics Cookie Consent Banner (bottom-left, away from Connect speed-dial) */}
      {viewMode !== 'trial-pac' && (
        <CookieConsentBanner
          visible={analyticsConsent === null}
          onAccept={() => handleUpdateAnalyticsConsent('accepted')}
          onDecline={() => handleUpdateAnalyticsConsent('declined')}
          onOpenPrivacy={() => setIsPrivacyOpen(true)}
        />
      )}

      {/* 8. Keyboard Navigation Shortcuts Guide */}
      <KeyboardGuide
        isOpen={isKeyboardGuideOpen}
        onClose={() => setIsKeyboardGuideOpen(false)}
      />

      {/* 9. Willerby Practice Location & Parking Guide Modal */}
      <LocationParkingModal
        isOpen={isLocationOpen}
        onClose={() => setIsLocationOpen(false)}
        onNavigateToContact={() => {
          goToSlide(contactSlideIndex);
        }}
      />
    </div>
    </MotionConfig>
    </WillerbyRouteGuideProvider>
  );
}

