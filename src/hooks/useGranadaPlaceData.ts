/// <reference types="google.maps" />
import {useEffect, useRef, useState} from 'react';
import {useMapsLibrary} from '@vis.gl/react-google-maps';
import {Locale} from '../data/hotelData';

export interface GooglePlaceReviewItem {
  authorName: string;
  authorUri: string;
  authorPhotoUri: string;
  rating: number;
  relativeTime: string;
  text: string;
  languageCode: string;
}

export interface GooglePlacePhotoItem {
  uri: string;
  attributionName: string;
  attributionUri: string;
}

export interface GranadaPlaceSnapshot {
  placeId: string;
  displayName: string;
  formattedAddress: string;
  rating: number | null;
  userRatingCount: number | null;
  googleMapsURI: string;
  reviews: GooglePlaceReviewItem[];
  photos: GooglePlacePhotoItem[];
}

export function useGranadaPlaceData(locale: Locale) {
  const placesLib = useMapsLibrary('places');
  const [data, setData] = useState<GranadaPlaceSnapshot | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const lastFetchedLocaleRef = useRef<string | null>(null);
  const inFlightRef = useRef<{key: string; promise: Promise<void>} | null>(null);

  useEffect(() => {
    if (!placesLib) return;
    if (lastFetchedLocaleRef.current === locale) return;

    let cancelled = false;
    const requestKey = locale;

    const runFetch = async () => {
      setLoading(true);
      setError(null);
      try {
        const {places} = await placesLib.Place.searchByText({
          textQuery: 'Granada Luxury Okurcalar Alanya',
          fields: [
            'id',
            'displayName',
            'formattedAddress',
            'rating',
            'userRatingCount',
            'reviews',
            'photos',
            'googleMapsURI',
          ],
          language: locale,
          region: 'TR',
          maxResultCount: 1,
        });

        if (cancelled) return;
        lastFetchedLocaleRef.current = requestKey;

        const place = places?.[0];
        if (!place) {
          setData(null);
          setLoading(false);
          return;
        }

        const reviews: GooglePlaceReviewItem[] = (place.reviews || []).map(
          (rev: google.maps.places.Review) => ({
            authorName: rev.authorAttribution?.displayName || 'Google Guest',
            authorUri: rev.authorAttribution?.uri || '',
            authorPhotoUri: rev.authorAttribution?.photoURI || '',
            rating: typeof rev.rating === 'number' ? rev.rating : 5,
            relativeTime: rev.relativePublishTimeDescription || '',
            text: rev.text || '',
            languageCode: rev.textLanguageCode || '',
          })
        );

        const photos: GooglePlacePhotoItem[] = (place.photos || [])
          .slice(0, 6)
          .map((photo: google.maps.places.Photo) => {
            const attr = photo.authorAttributions?.[0];
            return {
              uri: photo.getURI({maxWidth: 1000}),
              attributionName: attr?.displayName || 'Google Maps Contributor',
              attributionUri: attr?.uri || '',
            };
          });

        setData({
          placeId: place.id || '',
          displayName: place.displayName || 'Granada Luxury Okurcalar',
          formattedAddress: place.formattedAddress || '',
          rating: typeof place.rating === 'number' ? place.rating : null,
          userRatingCount: typeof place.userRatingCount === 'number' ? place.userRatingCount : null,
          googleMapsURI: place.googleMapsURI || '',
          reviews,
          photos,
        });
      } catch (err: unknown) {
        if (cancelled) return;
        lastFetchedLocaleRef.current = requestKey;
        const msg = err instanceof Error ? err.message : String(err);
        if (
          msg.includes('RESOURCE_EXHAUSTED') ||
          msg.includes('OVER_QUERY_LIMIT') ||
          msg.includes('429')
        ) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        setError(msg);
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    if (inFlightRef.current?.key === requestKey) {
      void inFlightRef.current.promise;
    } else {
      const promise = runFetch().finally(() => {
        if (inFlightRef.current?.key === requestKey) {
          inFlightRef.current = null;
        }
      });
      inFlightRef.current = {key: requestKey, promise};
    }

    return () => {
      cancelled = true;
    };
  }, [placesLib, locale]);

  return {data, loading, error};
}
