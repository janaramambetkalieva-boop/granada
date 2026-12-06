import {FormEvent, useEffect, useState} from 'react';
import {ExternalLink, MessageSquarePlus, Star} from 'lucide-react';
import {Locale, RESORT_IMAGES} from '../data/hotelData';
import {useGranadaPlaceData} from '../hooks/useGranadaPlaceData';
import {TranslationSchema} from '../i18n/translations';
import {ResilientImage} from './ResilientImage';

interface GuestImpression {
  id: string;
  author: string;
  country: string;
  rating: number;
  comment: string;
  createdAt: string;
}

interface ReviewsSectionProps {
  locale: Locale;
  t: TranslationSchema['reviews'];
  compact?: boolean;
  onOpenFullPage?: () => void;
}

const STORAGE_KEY = 'granada_okurcalar_guest_reviews_v1';

export function ReviewsSection({locale, t, compact = false, onOpenFullPage}: ReviewsSectionProps) {
  const {data: placeData, loading} = useGranadaPlaceData(locale);
  const [filter, setFilter] = useState<'all' | '5' | '4plus'>('all');
  const [guestImpressions, setGuestImpressions] = useState<GuestImpression[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as GuestImpression[]) : [];
    } catch {
      return [];
    }
  });

  const [author, setAuthor] = useState('');
  const [country, setCountry] = useState('');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [submittedNotice, setSubmittedNotice] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(guestImpressions));
    } catch {
      // Ignore storage quota restrictions
    }
  }, [guestImpressions]);

  const handleReviewSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!author.trim() || !comment.trim()) return;
    const entry: GuestImpression = {
      id: `imp-${Date.now()}`,
      author: author.trim(),
      country: country.trim() || 'Alanya Guest',
      rating,
      comment: comment.trim(),
      createdAt: new Date().toLocaleDateString(
        locale === 'ru' ? 'ru-RU' : locale === 'de' ? 'de-DE' : locale === 'tr' ? 'tr-TR' : 'en-US'
      ),
    };
    setGuestImpressions((prev) => [entry, ...prev]);
    setAuthor('');
    setCountry('');
    setRating(5);
    setComment('');
    setSubmittedNotice(true);
    setTimeout(() => setSubmittedNotice(false), 5000);
  };

  const googleReviews = (placeData?.reviews || []).filter((r) => {
    if (filter === '5') return r.rating >= 5;
    if (filter === '4plus') return r.rating >= 4;
    return true;
  });

  const visibleGoogleReviews = compact ? googleReviews.slice(0, 3) : googleReviews;

  const fallbackGallery = [
    {uri: RESORT_IMAGES.hero, attributionName: 'Granada Luxury Okurcalar', attributionUri: ''},
    {uri: RESORT_IMAGES.pier, attributionName: 'Granada Luxury Okurcalar Pier', attributionUri: ''},
    {uri: RESORT_IMAGES.spaHammam, attributionName: 'Granada Ottoman Spa', attributionUri: ''},
  ];

  const galleryPhotos =
    placeData?.photos && placeData.photos.length > 0 ? placeData.photos : fallbackGallery;

  return (
    <section id="reviews-section" className="py-20 bg-[#FAFAF8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#0E5A64] uppercase">{t.eyebrow}</p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-semibold text-[#111C24] tracking-tight">
              {t.title}
            </h2>
            <p className="mt-3 text-base text-[#4E5A63] leading-relaxed">{t.subtitle}</p>
          </div>

          {placeData?.rating !== null && placeData?.rating !== undefined && (
            <div className="bg-white border border-stone-200 rounded-2xl px-6 py-4 flex items-center gap-5 self-start shrink-0">
              <div className="tabular-nums">
                <div className="text-xs text-[#4E5A63]">{t.googleRatingLabel}</div>
                <div className="flex items-baseline gap-2 mt-0.5">
                  <span className="font-serif text-3xl font-semibold text-[#111C24]">
                    {placeData.rating.toFixed(1)}
                  </span>
                  <span className="text-sm text-[#4E5A63]">/ 5.0</span>
                </div>
              </div>
              <div className="h-10 w-px bg-stone-200" aria-hidden="true" />
              <div className="text-xs text-[#4E5A63] tabular-nums">
                <div className="flex items-center gap-0.5 text-[#B08D57] mb-1">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <Star key={n} className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                  ))}
                </div>
                <span>
                  {placeData.userRatingCount?.toLocaleString()} · {t.basedOnReviews}
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Live Google Places & Resort Gallery */}
        {!compact && (
          <div className="mb-14">
            <h3 className="text-2xl font-semibold text-[#111C24] mb-5">{t.guestGalleryTitle}</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {galleryPhotos.slice(0, 6).map((photo, idx) => (
                <figure
                  key={`${photo.uri}-${idx}`}
                  className="bg-white border border-stone-200 rounded-xl overflow-hidden"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-stone-100">
                    <ResilientImage
                      src={photo.uri}
                      alt={`Granada Luxury Okurcalar — ${photo.attributionName}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <figcaption className="px-4 py-2.5 text-xs text-[#4E5A63] flex items-center justify-between gap-2">
                    <span className="truncate">
                      {t.photoAttribution}: {photo.attributionName}
                    </span>
                    {photo.attributionUri && (
                      <a
                        href={photo.attributionUri}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#0E5A64] hover:underline shrink-0"
                      >
                        Google Maps
                      </a>
                    )}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        )}

        {/* Filter Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div className="inline-flex items-center gap-1 p-1 bg-white border border-stone-200 rounded-xl">
            {(
              [
                {id: 'all', label: t.filterAll},
                {id: '5', label: t.filterFive},
                {id: '4plus', label: t.filterFourPlus},
              ] as const
            ).map((btn) => (
              <button
                key={btn.id}
                type="button"
                onClick={() => setFilter(btn.id)}
                className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  filter === btn.id
                    ? 'bg-[#111C24] text-white'
                    : 'text-[#4E5A63] hover:text-[#111C24]'
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>

          {placeData?.googleMapsURI && (
            <a
              href={placeData.googleMapsURI}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0E5A64] hover:underline"
            >
              <span>{t.liveGoogleBadge}</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          )}
        </div>

        {/* Google Reviews Grid */}
        {loading ? (
          <div className="py-12 text-center text-sm text-[#4E5A63] border border-stone-200 rounded-2xl bg-white">
            {t.loadingReviews}
          </div>
        ) : visibleGoogleReviews.length === 0 ? (
          <div className="py-12 text-center text-sm text-[#4E5A63] border border-stone-200 rounded-2xl bg-white">
            {t.noReviewsYet}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {visibleGoogleReviews.map((review, index) => (
              <article
                key={`${review.authorName}-${index}`}
                className="bg-white border border-stone-200 rounded-2xl p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-[#4E5A63] mb-4">
                    <div className="flex items-center gap-1 text-[#B08D57] tabular-nums">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          className={`w-3.5 h-3.5 ${
                            star <= Math.round(review.rating) ? 'fill-current' : 'text-stone-300'
                          }`}
                          aria-hidden="true"
                        />
                      ))}
                      <span className="ml-1 font-medium text-[#111C24]">{review.rating}.0</span>
                    </div>
                    <span>{review.relativeTime}</span>
                  </div>
                  <p className="text-sm text-[#2A3740] leading-relaxed line-clamp-6">
                    {review.text || '—'}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-stone-100 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 min-w-0">
                    {review.authorPhotoUri ? (
                      <img
                        src={review.authorPhotoUri}
                        alt={review.authorName}
                        referrerPolicy="no-referrer"
                        className="w-8 h-8 rounded-full object-cover shrink-0 bg-stone-100"
                      />
                    ) : (
                      <div className="w-8 h-8 rounded-full bg-[#F2F1EC] text-[#111C24] flex items-center justify-center text-xs font-semibold shrink-0">
                        {review.authorName.slice(0, 1).toUpperCase()}
                      </div>
                    )}
                    <div className="min-w-0">
                      {review.authorUri ? (
                        <a
                          href={review.authorUri}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm font-medium text-[#111C24] hover:text-[#0E5A64] truncate block"
                        >
                          {review.authorName}
                        </a>
                      ) : (
                        <span className="text-sm font-medium text-[#111C24] truncate block">
                          {review.authorName}
                        </span>
                      )}
                      <span className="text-xs text-[#4E5A63]">{t.liveGoogleBadge}</span>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {compact && onOpenFullPage && (
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={onOpenFullPage}
              className="px-6 py-3 text-sm font-medium text-[#111C24] bg-white border border-stone-300 rounded-xl hover:bg-stone-50 transition-colors cursor-pointer"
            >
              {t.viewAllReviews}
            </button>
          </div>
        )}

        {/* Full Reviews Page: Guest Submission Form & Recent Impressions */}
        {!compact && (
          <div className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 bg-white border border-stone-200 rounded-2xl p-6 sm:p-8">
              <div className="flex items-center gap-2.5 text-[#111C24] mb-2">
                <MessageSquarePlus className="w-5 h-5 text-[#B08D57]" aria-hidden="true" />
                <h3 className="text-2xl font-semibold">{t.leaveReviewTitle}</h3>
              </div>
              <p className="text-sm text-[#4E5A63] mb-6">{t.leaveReviewSubtitle}</p>

              <form onSubmit={handleReviewSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-[#4E5A63] mb-1.5">
                    {t.yourName}
                  </label>
                  <input
                    type="text"
                    required
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAFAF8] border border-stone-200 rounded-lg focus:outline-none focus:border-[#0E5A64]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#4E5A63] mb-1.5">
                    {t.yourCountry}
                  </label>
                  <input
                    type="text"
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAFAF8] border border-stone-200 rounded-lg focus:outline-none focus:border-[#0E5A64]"
                  />
                </div>
                <div>
                  <span className="block text-xs font-medium text-[#4E5A63] mb-1.5">
                    {t.yourRating}
                  </span>
                  <div className="flex items-center gap-1.5">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <button
                        key={n}
                        type="button"
                        onClick={() => setRating(n)}
                        aria-label={`${n} stars`}
                        className="p-1.5 rounded-lg hover:bg-stone-100 cursor-pointer"
                      >
                        <Star
                          className={`w-5 h-5 ${
                            n <= rating ? 'fill-[#B08D57] text-[#B08D57]' : 'text-stone-300'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#4E5A63] mb-1.5">
                    {t.yourComment}
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAFAF8] border border-stone-200 rounded-lg focus:outline-none focus:border-[#0E5A64]"
                  />
                </div>

                {submittedNotice && (
                  <p className="text-xs font-medium text-[#0E5A64] bg-[#0E5A64]/10 px-3 py-2 rounded-lg">
                    {t.reviewSubmitted}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full py-3 px-5 text-sm font-semibold text-white bg-[#111C24] hover:bg-[#1D2D38] rounded-xl transition-colors cursor-pointer"
                >
                  {t.submitReview}
                </button>
              </form>
            </div>

            <div className="lg:col-span-7 space-y-4">
              <h3 className="text-2xl font-semibold text-[#111C24]">{t.guestImpressionsTitle}</h3>
              {guestImpressions.length === 0 ? (
                <div className="bg-white border border-stone-200 rounded-2xl p-8 text-sm text-[#4E5A63]">
                  {t.leaveReviewSubtitle}
                </div>
              ) : (
                guestImpressions.map((item) => (
                  <article
                    key={item.id}
                    className="bg-white border border-stone-200 rounded-2xl p-6"
                  >
                    <div className="flex items-center justify-between gap-4 mb-3">
                      <div className="text-sm font-semibold text-[#111C24]">
                        {item.author}{' '}
                        <span className="font-normal text-[#4E5A63]">· {item.country}</span>
                      </div>
                      <div className="flex items-center gap-1 text-[#B08D57] tabular-nums text-xs">
                        {[1, 2, 3, 4, 5].map((s) => (
                          <Star
                            key={s}
                            className={`w-3.5 h-3.5 ${
                              s <= item.rating ? 'fill-current' : 'text-stone-300'
                            }`}
                            aria-hidden="true"
                          />
                        ))}
                        <span className="ml-2 text-[#4E5A63]">{item.createdAt}</span>
                      </div>
                    </div>
                    <p className="text-sm text-[#2A3740] leading-relaxed">{item.comment}</p>
                  </article>
                ))
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
