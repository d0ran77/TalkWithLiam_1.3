import React, { createContext, useContext, useState, useRef, useCallback } from 'react';

export type RouteTravelMode = 'driving' | 'bus';

export interface GroundedPlaceSource {
  title: string;
  uri: string;
  placeId?: string;
  reviewSnippets?: string[];
}

export interface RouteGuideResult {
  origin: string;
  mode: RouteTravelMode;
  summaryMarkdown: string;
  sources: GroundedPlaceSource[];
  generatedAt: string;
  cached?: boolean;
}

interface WillerbyRouteGuideContextValue {
  originInput: string;
  setOriginInput: (value: string) => void;
  mode: RouteTravelMode;
  activeResult: RouteGuideResult | null;
  isLoading: boolean;
  error: string | null;
  lookupRoute: (customOrigin?: string, targetMode?: RouteTravelMode) => Promise<void>;
  switchMode: (nextMode: RouteTravelMode) => Promise<void>;
  clearError: () => void;
}

const DESTINATION_QUERY = '1b The Square, Willerby, Hull, HU10 7UA, UK';
const WILLERBY_MAPS_PLACE_URL =
  'https://www.google.com/maps/place/Talk+With+Liam/@53.7570981,-0.451291,17z/data=!3m1!4b1!4m6!3m5!1s0x4878c1bd4df063e7:0x6dd2a9885229174d!8m2!3d53.7570982!4d-0.4464255!16s%2Fg%2F11z1zsmj7z';

function buildInstantRouteGuide(origin: string, mode: RouteTravelMode): RouteGuideResult {
  const encodedOrigin = encodeURIComponent(origin);
  const encodedDestination = encodeURIComponent(DESTINATION_QUERY);
  const travelParam = mode === 'bus' ? 'transit' : 'driving';
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&origin=${encodedOrigin}&destination=${encodedDestination}&travelmode=${travelParam}`;

  const summaryMarkdown =
    mode === 'driving'
      ? [
          `**Destination:** The Willerby Practice, 1b The Square, Willerby (HU10 7UA).`,
          `- **Direct live route from ${origin}:** Open the Google Maps directions link below for real-time traffic and turn-by-turn guidance straight to The Square.`,
          `- **Free parking nearby:** There is free on-street and square parking right around The Square, along Main Street and on nearby side streets. Arrive five minutes early at busy mid-morning times.`,
          `- **Finding the room:** Entrance is on The Square (HU10 7UA), second floor via stairs. If stairs are difficult, online video sessions are available at the same £30 fee.`,
        ].join('\n')
      : [
          `**Destination:** The Willerby Practice, 1b The Square, Willerby (HU10 7UA).`,
          `- **Live bus times from ${origin}:** Open the Google Maps transit link below for the next East Yorkshire bus departures, stop names and walking times.`,
          `- **Main local corridors:** Regular East Yorkshire buses run from Hull Interchange, Cottingham, Hessle and Anlaby along Kingston Road and Beverley Road, stopping a short flat walk from The Square.`,
          `- **Arriving:** The consulting room is at 1b The Square (second floor via stairs).`,
        ].join('\n');

  return {
    origin,
    mode,
    summaryMarkdown,
    sources: [
      {
        title:
          mode === 'driving'
            ? `Open live driving directions from ${origin} in Google Maps`
            : `Open live bus & walking times from ${origin} in Google Maps`,
        uri: directionsUrl,
      },
      {
        title: 'View Talk With Liam (1b The Square, Willerby) on Google Maps',
        uri: WILLERBY_MAPS_PLACE_URL,
      },
    ],
    generatedAt: new Date().toISOString(),
    cached: false,
  };
}

const WillerbyRouteGuideContext = createContext<WillerbyRouteGuideContextValue | null>(null);

export const WillerbyRouteGuideProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [originInput, setOriginInput] = useState<string>('');
  const [mode, setMode] = useState<RouteTravelMode>('driving');
  const [activeResult, setActiveResult] = useState<RouteGuideResult | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const clientCacheRef = useRef<Map<string, RouteGuideResult>>(new Map());

  const lookupRoute = useCallback(
    async (customOrigin?: string, targetMode?: RouteTravelMode) => {
      const originToQuery = (customOrigin !== undefined ? customOrigin : originInput).trim();
      const modeToUse = targetMode ?? mode;

      if (customOrigin !== undefined) {
        setOriginInput(customOrigin);
      }
      if (targetMode !== undefined) {
        setMode(targetMode);
      }

      if (originToQuery.length < 2) {
        setError('Please enter a starting postcode, village or town (for example, HU5 2AA or Beverley).');
        return;
      }

      setError(null);
      const cacheKey = `${modeToUse}:${originToQuery.toLowerCase().replace(/\s+/g, ' ')}`;
      const cached = clientCacheRef.current.get(cacheKey);
      if (cached) {
        setActiveResult(cached);
        return;
      }

      setIsLoading(false);
      const result = buildInstantRouteGuide(originToQuery, modeToUse);
      clientCacheRef.current.set(cacheKey, result);
      setActiveResult(result);
    },
    [originInput, mode]
  );

  const switchMode = useCallback(
    async (nextMode: RouteTravelMode) => {
      setMode(nextMode);
      const currentOrigin = originInput.trim() || activeResult?.origin || '';
      if (currentOrigin.length >= 2) {
        await lookupRoute(currentOrigin, nextMode);
      }
    },
    [originInput, activeResult, lookupRoute]
  );

  const clearError = useCallback(() => setError(null), []);

  return (
    <WillerbyRouteGuideContext.Provider
      value={{
        originInput,
        setOriginInput,
        mode,
        activeResult,
        isLoading,
        error,
        lookupRoute,
        switchMode,
        clearError,
      }}
    >
      {children}
    </WillerbyRouteGuideContext.Provider>
  );
};

export function useWillerbyRouteGuide(): WillerbyRouteGuideContextValue {
  const ctx = useContext(WillerbyRouteGuideContext);
  if (!ctx) {
    throw new Error('useWillerbyRouteGuide must be used within a WillerbyRouteGuideProvider');
  }
  return ctx;
}
