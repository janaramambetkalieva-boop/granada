/// <reference types="google.maps" />
import {useCallback, useEffect, useRef, useState} from 'react';
import {
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import {Compass, ExternalLink, MapPin, Navigation, RefreshCw, Route as RouteIcon, Star} from 'lucide-react';
import {HOTEL_INFO, Locale} from '../data/hotelData';
import {TranslationSchema} from '../i18n/translations';

type PoiCategory = 'attraction' | 'beach' | 'restaurant' | 'shopping';

interface PoiItem {
  id: string;
  name: string;
  address: string;
  lat: number;
  lng: number;
  rating: number | null;
  userRatingCount: number | null;
  googleMapsURI: string;
  distanceKm: number;
}

interface RouteMetrics {
  distanceText: string;
  durationText: string;
}

interface ResortMapSectionProps {
  locale: Locale;
  t: TranslationSchema['map'];
}

const CATEGORY_TYPES: Record<PoiCategory, string[]> = {
  attraction: ['tourist_attraction', 'historical_landmark', 'museum'],
  beach: ['beach', 'park', 'marina'],
  restaurant: ['restaurant', 'cafe'],
  shopping: ['shopping_mall', 'market'],
};

function PoiMarkerItem({
  poi,
  isSelected,
  onSelect,
  onBuildRoute,
  t,
}: {
  poi: PoiItem;
  isSelected: boolean;
  onSelect: (poi: PoiItem) => void;
  onBuildRoute: (poi: PoiItem) => void;
  t: TranslationSchema['map'];
}) {
  const [markerRef, marker] = useAdvancedMarkerRef();

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={{lat: poi.lat, lng: poi.lng}}
        title={poi.name}
        onClick={() => onSelect(poi)}
      >
        <Pin
          background={isSelected ? '#0E5A64' : '#111C24'}
          borderColor={isSelected ? '#FFFFFF' : '#B08D57'}
          glyphColor={isSelected ? '#FFFFFF' : '#D4B47C'}
          scale={isSelected ? 1.2 : 1}
        />
      </AdvancedMarker>

      {isSelected && marker && (
        <InfoWindow anchor={marker} maxWidth={260} onCloseClick={() => onSelect(poi)}>
          <div className="p-1 text-[#111C24] font-sans">
            <h4 className="font-semibold text-sm leading-snug">{poi.name}</h4>
            {poi.address && <p className="text-xs text-stone-600 mt-1">{poi.address}</p>}
            <div className="flex items-center gap-2 mt-2 text-xs text-stone-700 tabular-nums">
              {poi.rating !== null && (
                <span className="inline-flex items-center gap-1 font-medium">
                  <Star className="w-3.5 h-3.5 fill-[#B08D57] text-[#B08D57]" aria-hidden="true" />
                  {poi.rating.toFixed(1)}
                </span>
              )}
              <span aria-hidden="true">·</span>
              <span>
                {poi.distanceKm.toFixed(1)} {t.distanceKm}
              </span>
            </div>
            <div className="mt-2.5 flex items-center gap-3">
              <button
                type="button"
                onClick={() => onBuildRoute(poi)}
                className="text-xs font-semibold text-[#0E5A64] hover:underline cursor-pointer"
              >
                {t.buildRoute}
              </button>
              {poi.googleMapsURI && (
                <a
                  href={poi.googleMapsURI}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-medium text-stone-600 hover:text-[#111C24] inline-flex items-center gap-1"
                >
                  <span>Maps</span>
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </InfoWindow>
      )}
    </>
  );
}

function HotelAnchorMarker({t}: {t: TranslationSchema['map']}) {
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [open, setOpen] = useState(true);

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={HOTEL_INFO.coordinates}
        title={HOTEL_INFO.name}
        onClick={() => setOpen((v) => !v)}
        zIndex={50}
      >
        <Pin background="#B08D57" borderColor="#111C24" glyphColor="#111C24" scale={1.25} />
      </AdvancedMarker>
      {open && marker && (
        <InfoWindow anchor={marker} maxWidth={250} onCloseClick={() => setOpen(false)}>
          <div className="p-1 text-[#111C24]">
            <div className="font-serif text-base font-bold leading-tight">{HOTEL_INFO.name}</div>
            <p className="text-xs text-stone-600 mt-1">{t.hotelMarkerSubtitle}</p>
          </div>
        </InfoWindow>
      )}
    </>
  );
}

export function ResortMapSection({locale, t}: ResortMapSectionProps) {
  const mapInstance = useMap('granada-poi-map');
  const placesLib = useMapsLibrary('places');
  const geometryLib = useMapsLibrary('geometry');
  const routesLib = useMapsLibrary('routes');
  const mapsLib = useMapsLibrary('maps');

  const [category, setCategory] = useState<PoiCategory>('attraction');
  const [pois, setPois] = useState<PoiItem[]>([]);
  const [selectedPoi, setSelectedPoi] = useState<PoiItem | null>(null);
  const [loading, setLoading] = useState(false);
  const [searchError, setSearchError] = useState<string | null>(null);
  const [routeMetrics, setRouteMetrics] = useState<RouteMetrics | null>(null);
  const [routeLoading, setRouteLoading] = useState(false);

  const polylineRef = useRef<google.maps.Polyline | null>(null);
  const lastSearchKeyRef = useRef<string | null>(null);
  const inFlightSearchRef = useRef<{key: string; promise: Promise<void>} | null>(null);
  const lastRouteKeyRef = useRef<string | null>(null);

  const clearRoute = useCallback(() => {
    if (polylineRef.current) {
      polylineRef.current.setMap(null);
      polylineRef.current = null;
    }
    setRouteMetrics(null);
    lastRouteKeyRef.current = null;
  }, []);

  const fetchPois = useCallback(
    async (cat: PoiCategory, loc: Locale, force = false) => {
      if (!placesLib) return;
      const key = `${cat}:${loc}`;
      if (!force && lastSearchKeyRef.current === key) return;

      const execute = async () => {
        setLoading(true);
        setSearchError(null);
        clearRoute();
        try {
          const {places} = await placesLib.Place.searchNearby({
            fields: [
              'id',
              'displayName',
              'location',
              'formattedAddress',
              'rating',
              'userRatingCount',
              'googleMapsURI',
            ],
            locationRestriction: {
              center: HOTEL_INFO.coordinates,
              radius: 22000,
            },
            includedTypes: CATEGORY_TYPES[cat],
            maxResultCount: 8,
            rankPreference: placesLib.SearchNearbyRankPreference.POPULARITY,
            language: loc,
            region: 'TR',
          });

          lastSearchKeyRef.current = key;

          const items: PoiItem[] = (places || [])
            .filter((p: google.maps.places.Place) => Boolean(p.location))
            .map((p: google.maps.places.Place) => {
              const locVal = p.location!;
              const lat = typeof locVal.lat === 'function' ? locVal.lat() : Number(locVal.lat);
              const lng = typeof locVal.lng === 'function' ? locVal.lng() : Number(locVal.lng);
              let distKm = 0;
              if (geometryLib) {
                const meters = geometryLib.spherical.computeDistanceBetween(
                  HOTEL_INFO.coordinates,
                  {lat, lng}
                );
                distKm = meters / 1000;
              }
              return {
                id: p.id || `${lat}-${lng}`,
                name: p.displayName || 'Point of Interest',
                address: p.formattedAddress || '',
                lat,
                lng,
                rating: typeof p.rating === 'number' ? p.rating : null,
                userRatingCount: typeof p.userRatingCount === 'number' ? p.userRatingCount : null,
                googleMapsURI: p.googleMapsURI || '',
                distanceKm: distKm,
              };
            })
            .sort((a: PoiItem, b: PoiItem) => a.distanceKm - b.distanceKm);

          setPois(items);
          setSelectedPoi(items[0] || null);
        } catch (err: unknown) {
          lastSearchKeyRef.current = key;
          const msg = err instanceof Error ? err.message : String(err);
          if (
            msg.includes('RESOURCE_EXHAUSTED') ||
            msg.includes('OVER_QUERY_LIMIT') ||
            msg.includes('429')
          ) {
            window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
          }
          setSearchError(msg);
          setPois([]);
        } finally {
          setLoading(false);
        }
      };

      if (!force && inFlightSearchRef.current?.key === key) {
        await inFlightSearchRef.current.promise;
        return;
      }

      const promise = execute().finally(() => {
        if (inFlightSearchRef.current?.key === key) {
          inFlightSearchRef.current = null;
        }
      });
      inFlightSearchRef.current = {key, promise};
      await promise;
    },
    [placesLib, geometryLib, clearRoute]
  );

  useEffect(() => {
    void fetchPois(category, locale);
  }, [category, locale, fetchPois]);

  useEffect(() => {
    return () => {
      if (polylineRef.current) {
        polylineRef.current.setMap(null);
      }
    };
  }, []);

  const handleSelectPoi = useCallback(
    (poi: PoiItem) => {
      setSelectedPoi(poi);
      if (mapInstance) {
        mapInstance.panTo({lat: poi.lat, lng: poi.lng});
      }
    },
    [mapInstance]
  );

  const handleBuildRoute = useCallback(
    async (poi: PoiItem) => {
      if (!routesLib || !mapsLib || !mapInstance) return;
      const routeKey = `${poi.id}`;
      if (lastRouteKeyRef.current === routeKey) return;
      lastRouteKeyRef.current = routeKey;

      setRouteLoading(true);
      setSelectedPoi(poi);
      try {
        const response = await routesLib.Route.computeRoutes({
          origin: HOTEL_INFO.coordinates,
          destination: {lat: poi.lat, lng: poi.lng},
          travelMode: 'DRIVING',
          fields: ['path', 'distanceMeters', 'durationMillis', 'viewport'],
        });

        const route = response.routes?.[0];
        if (route && route.path) {
          if (polylineRef.current) {
            polylineRef.current.setMap(null);
          }
          polylineRef.current = new mapsLib.Polyline({
            path: route.path,
            geodesic: true,
            strokeColor: '#0E5A64',
            strokeOpacity: 0.9,
            strokeWeight: 4,
            map: mapInstance,
          });
          if (route.viewport) {
            mapInstance.fitBounds(route.viewport, 60);
          }
          const km = ((route.distanceMeters || 0) / 1000).toFixed(1);
          const mins = Math.max(1, Math.round((route.durationMillis || 0) / 60000));
          setRouteMetrics({
            distanceText: `${km} km`,
            durationText: `${mins} min`,
          });
        }
      } catch (err: unknown) {
        const msg = err instanceof Error ? err.message : String(err);
        if (
          msg.includes('RESOURCE_EXHAUSTED') ||
          msg.includes('OVER_QUERY_LIMIT') ||
          msg.includes('429')
        ) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
      } finally {
        setRouteLoading(false);
      }
    },
    [routesLib, mapsLib, mapInstance]
  );

  const categories: {id: PoiCategory; label: string}[] = [
    {id: 'attraction', label: t.catAttraction},
    {id: 'beach', label: t.catBeach},
    {id: 'restaurant', label: t.catRestaurant},
    {id: 'shopping', label: t.catShopping},
  ];

  return (
    <section id="map-section" className="py-20 bg-[#F2F1EC] border-y border-stone-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#0E5A64] uppercase">{t.eyebrow}</p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-semibold text-[#111C24] tracking-tight">
              {t.title}
            </h2>
            <p className="mt-3 text-base text-[#4E5A63] leading-relaxed">{t.subtitle}</p>
          </div>

          <div
            role="tablist"
            aria-label={t.eyebrow}
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-white border border-stone-200 rounded-xl self-start"
          >
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={category === cat.id}
                onClick={() => setCategory(cat.id)}
                className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  category === cat.id
                    ? 'bg-[#111C24] text-white'
                    : 'text-[#4E5A63] hover:text-[#111C24]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-8 bg-white border border-stone-200 rounded-2xl overflow-hidden relative min-h-[420px] h-[440px] lg:h-[540px]">
            <GoogleMap
              id="granada-poi-map"
              mapId="DEMO_MAP_ID"
              defaultCenter={HOTEL_INFO.coordinates}
              defaultZoom={12}
              gestureHandling="cooperative"
              internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
              style={{width: '100%', height: '100%'}}
            >
              <HotelAnchorMarker t={t} />
              {pois.map((poi) => (
                <PoiMarkerItem
                  key={poi.id}
                  poi={poi}
                  isSelected={selectedPoi?.id === poi.id}
                  onSelect={handleSelectPoi}
                  onBuildRoute={(p) => void handleBuildRoute(p)}
                  t={t}
                />
              ))}
            </GoogleMap>

            {routeMetrics && (
              <div className="absolute bottom-4 left-4 right-4 sm:right-auto bg-[#111C24]/95 text-white px-4 py-3 rounded-xl flex items-center justify-between gap-4 border border-white/15">
                <div className="flex items-center gap-2.5 text-sm tabular-nums">
                  <RouteIcon className="w-4 h-4 text-[#D4B47C]" aria-hidden="true" />
                  <span>
                    {t.routeSummary}: <strong>{routeMetrics.durationText}</strong> · {routeMetrics.distanceText}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={clearRoute}
                  className="text-xs text-[#D4B47C] hover:text-white underline whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {t.clearRoute}
                </button>
              </div>
            )}
          </div>

          <div className="lg:col-span-4 bg-white border border-stone-200 rounded-2xl p-5 flex flex-col h-[440px] lg:h-[540px]">
            <div className="flex items-center justify-between pb-3 border-b border-stone-200">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#111C24]">
                <Compass className="w-4 h-4 text-[#B08D57]" aria-hidden="true" />
                <span>{categories.find((c) => c.id === category)?.label}</span>
              </div>
              <button
                type="button"
                onClick={() => void fetchPois(category, locale, true)}
                className="text-xs text-[#4E5A63] hover:text-[#111C24] inline-flex items-center gap-1 cursor-pointer"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto divide-y divide-stone-100 pr-1 mt-2">
              {loading && (
                <div className="py-12 text-center text-sm text-[#4E5A63]">{t.loadingPois}</div>
              )}

              {!loading && searchError && (
                <div className="py-10 text-center space-y-3">
                  <p className="text-sm text-[#4E5A63]">{t.noPois}</p>
                  <button
                    type="button"
                    onClick={() => void fetchPois(category, locale, true)}
                    className="px-4 py-2 text-xs font-medium bg-[#111C24] text-white rounded-lg cursor-pointer"
                  >
                    {t.retrySearch}
                  </button>
                </div>
              )}

              {!loading && !searchError && pois.length === 0 && (
                <div className="py-12 text-center text-sm text-[#4E5A63]">{t.noPois}</div>
              )}

              {!loading &&
                pois.map((poi) => {
                  const active = selectedPoi?.id === poi.id;
                  return (
                    <div
                      key={poi.id}
                      className={`py-3.5 transition-colors rounded-lg px-2 -mx-2 ${
                        active ? 'bg-[#F2F1EC]' : 'hover:bg-stone-50'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => handleSelectPoi(poi)}
                        className="w-full text-left cursor-pointer"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="font-sans text-sm font-semibold text-[#111C24] leading-snug">
                            {poi.name}
                          </h3>
                          {poi.distanceKm > 0 && (
                            <span className="text-xs text-[#0E5A64] font-medium whitespace-nowrap tabular-nums shrink-0">
                              {poi.distanceKm.toFixed(1)} km
                            </span>
                          )}
                        </div>
                        {poi.address && (
                          <p className="text-xs text-[#4E5A63] mt-1 line-clamp-1">{poi.address}</p>
                        )}
                      </button>

                      <div className="mt-2 flex items-center justify-between gap-2 text-xs text-[#4E5A63] tabular-nums">
                        <div className="flex items-center gap-1.5">
                          {poi.rating !== null && (
                            <>
                              <Star className="w-3.5 h-3.5 fill-[#B08D57] text-[#B08D57]" aria-hidden="true" />
                              <span className="font-medium text-[#111C24]">{poi.rating.toFixed(1)}</span>
                              {poi.userRatingCount !== null && (
                                <span>
                                  ({poi.userRatingCount} {t.ratingReviews})
                                </span>
                              )}
                            </>
                          )}
                        </div>

                        <div className="flex items-center gap-3">
                          <button
                            type="button"
                            disabled={routeLoading}
                            onClick={() => void handleBuildRoute(poi)}
                            className="inline-flex items-center gap-1 font-medium text-[#0E5A64] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            <Navigation className="w-3 h-3" aria-hidden="true" />
                            <span>{t.buildRoute}</span>
                          </button>
                          {poi.googleMapsURI && (
                            <a
                              href={poi.googleMapsURI}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={t.openInGoogleMaps}
                              className="text-stone-500 hover:text-[#111C24]"
                            >
                              <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
