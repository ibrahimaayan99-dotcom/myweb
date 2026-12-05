import React, {useCallback, useEffect, useRef, useState} from 'react';
import {
  AdvancedMarker,
  APIProvider,
  APILoadingStatus,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import {ExternalLink, MapPin, Navigation, Phone} from 'lucide-react';
import {INSTITUTION} from '../data/universityData';

interface LatLngLiteral {
  lat: number;
  lng: number;
}

interface ResolvedPlace {
  location: LatLngLiteral;
  displayName: string;
  formattedAddress: string;
}

function isQuotaError(err: unknown): boolean {
  const msg = err instanceof Error ? err.message : String(err);
  return (
    msg.includes('RESOURCE_EXHAUSTED') ||
    msg.includes('OVER_QUERY_LIMIT') ||
    msg.includes('429') ||
    msg.includes('Quota')
  );
}

function CampusMapInner() {
  const placesLib = useMapsLibrary('places');
  const loadingStatus = useApiLoadingStatus();
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [infoOpen, setInfoOpen] = useState(true);
  const [resolvedPlace, setResolvedPlace] = useState<ResolvedPlace | null>(null);
  const [searchError, setSearchError] = useState<string | null>(null);
  const lastQueryKeyRef = useRef<string | null>(null);

  useEffect(() => {
    if (!placesLib) return;
    const queryKey = INSTITUTION.mapQuery;
    if (lastQueryKeyRef.current === queryKey) return;
    lastQueryKeyRef.current = queryKey;

    let cancelled = false;

    const lookupCampus = async () => {
      try {
        const {places} = await placesLib.Place.searchByText({
          textQuery: INSTITUTION.mapQuery,
          fields: ['location', 'displayName', 'formattedAddress'],
          region: 'PK',
          maxResultCount: 1,
        });

        if (cancelled) return;

        const first = places?.[0];
        if (first?.location) {
          setResolvedPlace({
            location: {
              lat: first.location.lat(),
              lng: first.location.lng(),
            },
            displayName: first.displayName || INSTITUTION.name,
            formattedAddress: first.formattedAddress || INSTITUTION.address,
          });
          return;
        }

        // Secondary address-based lookup if campus name query returned empty
        const fallbackRes = await placesLib.Place.searchByText({
          textQuery: INSTITUTION.address,
          fields: ['location', 'displayName', 'formattedAddress'],
          region: 'PK',
          maxResultCount: 1,
        });

        if (cancelled) return;
        const second = fallbackRes.places?.[0];
        if (second?.location) {
          setResolvedPlace({
            location: {
              lat: second.location.lat(),
              lng: second.location.lng(),
            },
            displayName: INSTITUTION.name,
            formattedAddress: second.formattedAddress || INSTITUTION.address,
          });
        } else {
          setSearchError('Campus coordinates could not be resolved on the live map.');
        }
      } catch (err: unknown) {
        if (cancelled) return;
        if (isQuotaError(err)) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        setSearchError('Interactive map lookup is currently unavailable.');
      }
    };

    void lookupCampus();

    return () => {
      cancelled = true;
    };
  }, [placesLib]);

  const handleCloseInfo = useCallback(() => setInfoOpen(false), []);

  if (
    loadingStatus === APILoadingStatus.FAILED ||
    loadingStatus === APILoadingStatus.AUTH_FAILURE ||
    searchError
  ) {
    return (
      <div className="flex h-full min-h-[380px] flex-col items-center justify-center bg-slate-50 p-6 text-center">
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#0B1F3A] text-[#DFBA4C] mb-3">
          <MapPin className="h-6 w-6" />
        </div>
        <h4 className="font-serif text-lg font-bold text-[#0B1F3A]">{INSTITUTION.name}</h4>
        <p className="text-sm text-slate-600 max-w-md mt-1">{INSTITUTION.address}</p>
        <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
          <a
            href={INSTITUTION.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-[#0B1F3A] px-4 py-2 text-sm font-semibold text-white hover:bg-[#132E53] transition-colors"
          >
            <Navigation className="h-4 w-4 text-[#DFBA4C]" />
            <span>Open Directions in Google Maps</span>
          </a>
          <a
            href={INSTITUTION.phoneHref}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-[#0B1F3A] hover:bg-slate-50 transition-colors"
          >
            <Phone className="h-4 w-4 text-[#9A7414]" />
            <span>{INSTITUTION.phone}</span>
          </a>
        </div>
      </div>
    );
  }

  if (!resolvedPlace) {
    return (
      <div className="flex h-full min-h-[380px] flex-col items-center justify-center bg-slate-50 p-6 text-center">
        <div className="h-8 w-8 rounded-full border-2 border-[#0B1F3A] border-t-[#C59B27] animate-spin mb-3" />
        <p className="text-sm font-medium text-slate-600">
          Locating {INSTITUTION.name} via Google Maps...
        </p>
      </div>
    );
  }

  return (
    <GoogleMap
      mapId="DEMO_MAP_ID"
      defaultCenter={resolvedPlace.location}
      defaultZoom={15}
      gestureHandling="cooperative"
      internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
      style={{width: '100%', height: '100%', minHeight: '380px'}}
    >
      <AdvancedMarker
        ref={markerRef}
        position={resolvedPlace.location}
        title={INSTITUTION.name}
        onClick={() => setInfoOpen(true)}
      >
        <Pin background="#0B1F3A" borderColor="#C59B27" glyphColor="#DFBA4C" scale={1.15} />
      </AdvancedMarker>

      {infoOpen && marker && (
        <InfoWindow anchor={marker} maxWidth={280} onCloseClick={handleCloseInfo}>
          <div className="p-1 text-slate-800 space-y-1.5">
            <p className="font-serif text-sm font-bold text-[#0B1F3A]">
              {resolvedPlace.displayName}
            </p>
            <p className="text-xs text-slate-600 leading-snug">{INSTITUTION.address}</p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href={INSTITUTION.phoneHref}
                className="text-xs font-semibold text-[#0B1F3A] underline"
              >
                {INSTITUTION.phone}
              </a>
              <a
                href={INSTITUTION.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#9A7414] hover:underline"
              >
                <span>Directions</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>
        </InfoWindow>
      )}
    </GoogleMap>
  );
}

export function CampusMap() {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;

  if (!apiKey) {
    return (
      <div className="flex h-[400px] flex-col items-center justify-center rounded-2xl border border-slate-200 bg-slate-50 p-6 text-center">
        <MapPin className="h-8 w-8 text-[#0B1F3A] mb-2" />
        <h4 className="font-serif text-lg font-bold text-[#0B1F3A]">{INSTITUTION.name}</h4>
        <p className="text-sm text-slate-600 max-w-md mt-1">{INSTITUTION.address}</p>
        <a
          href={INSTITUTION.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center gap-2 rounded-lg bg-[#0B1F3A] px-4 py-2 text-sm font-semibold text-white hover:bg-[#132E53]"
        >
          <Navigation className="h-4 w-4 text-[#DFBA4C]" />
          <span>Open in Google Maps</span>
        </a>
      </div>
    );
  }

  return (
    <div className="h-[400px] sm:h-[440px] w-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-sm">
      <APIProvider apiKey={apiKey} libraries={['places', 'marker']} language="en" region="PK">
        <CampusMapInner />
      </APIProvider>
    </div>
  );
}
