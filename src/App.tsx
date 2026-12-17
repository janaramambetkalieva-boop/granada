import {useEffect, useState} from 'react';
import {APIProvider} from '@vis.gl/react-google-maps';
import {Calendar, Globe, MapPin, Menu, MessageCircle, X} from 'lucide-react';
import {BookingModal} from './components/BookingModal';
import {ContactsSection} from './components/ContactsSection';
import {ResilientImage} from './components/ResilientImage';
import {ResortMapSection} from './components/ResortMapSection';
import {ReviewsSection} from './components/ReviewsSection';
import {RoomsSection} from './components/RoomsSection';
import {ServicesSection} from './components/ServicesSection';
import {Ticker} from './components/Ticker';
import {WeatherWidget} from './components/WeatherWidget';
import {HOTEL_INFO, Locale, PageRoute, RESORT_IMAGES, ROOM_TYPES} from './data/hotelData';
import {TRANSLATIONS} from './i18n/translations';

const GOOGLE_MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '';

function defaultOffsetDate(days: number): string {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString().split('T')[0];
}

function parseHashRoute(): PageRoute {
  const raw = window.location.hash.replace(/^#\/?/, '').toLowerCase();
  if (raw === 'rooms' || raw === 'services' || raw === 'reviews' || raw === 'contacts') {
    return raw;
  }
  return 'home';
}

export default function App() {
  const [locale, setLocale] = useState<Locale>('ru');
  const [activePage, setActivePage] = useState<PageRoute>(() => parseHashRoute());
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [quotaExceeded, setQuotaExceeded] = useState(false);

  // Quick booking bar state
  const [quickCheckIn, setQuickCheckIn] = useState(() => defaultOffsetDate(14));
  const [quickCheckOut, setQuickCheckOut] = useState(() => defaultOffsetDate(19));
  const [quickAdults, setQuickAdults] = useState(2);
  const [quickChildren, setQuickChildren] = useState(0);
  const [quickRoomId, setQuickRoomId] = useState<string>(ROOM_TYPES[0].id);

  // Booking modal state
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [modalRoomId, setModalRoomId] = useState<string>(ROOM_TYPES[0].id);
  const [paymentReturn, setPaymentReturn] = useState<{
    sessionId: string | null;
    cancelled: boolean;
  } | null>(null);

  const t = TRANSLATIONS[locale];

  // Back from Stripe Checkout (?payment=success&session_id=... or ?payment=cancelled):
  // open the booking window with the result and clean the address bar.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const payment = params.get('payment');
    if (payment !== 'success' && payment !== 'cancelled') return;
    setPaymentReturn({
      sessionId: payment === 'success' ? params.get('session_id') : null,
      cancelled: payment === 'cancelled',
    });
    setBookingModalOpen(true);
    window.history.replaceState(null, '', window.location.pathname + window.location.hash);
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  useEffect(() => {
    const onQuota = () => setQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', onQuota);
    return () => window.removeEventListener('gmp-quota-exceeded', onQuota);
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      setActivePage(parseHashRoute());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigateTo = (page: PageRoute) => {
    setActivePage(page);
    setMobileMenuOpen(false);
    window.location.hash = page === 'home' ? '' : `#/${page}`;
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const openBookingForRoom = (roomId?: string) => {
    setModalRoomId(roomId || quickRoomId || ROOM_TYPES[0].id);
    setPaymentReturn(null);
    setBookingModalOpen(true);
  };

  const scrollToMap = () => {
    if (activePage !== 'home' && activePage !== 'contacts') {
      setActivePage('home');
      window.location.hash = '';
      setTimeout(() => {
        document.getElementById('map-section')?.scrollIntoView({behavior: 'smooth'});
      }, 120);
    } else {
      document.getElementById('map-section')?.scrollIntoView({behavior: 'smooth'});
    }
  };

  const navItems: {id: PageRoute; label: string}[] = [
    {id: 'home', label: t.nav.home},
    {id: 'rooms', label: t.nav.rooms},
    {id: 'services', label: t.nav.services},
    {id: 'reviews', label: t.nav.reviews},
    {id: 'contacts', label: t.nav.contacts},
  ];

  const whatsappHref = `https://wa.me/${HOTEL_INFO.whatsappDigits}?text=${encodeURIComponent(
    t.whatsapp.prefillMessage
  )}`;

  return (
    <APIProvider
      apiKey={GOOGLE_MAPS_API_KEY}
      libraries={['places', 'marker', 'geometry', 'routes', 'maps']}
      region="TR"
    >
      <div className="min-h-screen flex flex-col bg-[#FAFAF8] text-[#111C24]">
        {/* Demo-key quota defense banner */}
        {quotaExceeded && (
          <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
            <span>
              {t.quotaBanner.prefix}
              <a
                href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
                target="_blank"
                rel="noopener noreferrer"
                className="underline font-semibold text-amber-950 hover:text-amber-800"
              >
                {t.quotaBanner.linkText}
              </a>
              {t.quotaBanner.suffix}
            </span>
          </div>
        )}

        {/* Strict 3-Zone Top Bar Contract */}
        <header className="sticky top-0 z-40 bg-[#FAFAF8]/95 backdrop-blur-md border-b border-stone-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
            {/* Zone 1: Single-line Brand Wordmark */}
            <a
              href="#/"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('home');
              }}
              className="font-serif text-xl sm:text-2xl font-semibold tracking-tight text-[#111C24] whitespace-nowrap shrink-0"
            >
              Granada Luxury Okurcalar
            </a>

            {/* Zone 2: 5 concise single-line text nav links */}
            <nav
              aria-label="Primary"
              className="hidden md:flex items-center gap-6 text-sm font-medium text-[#4E5A63]"
            >
              {navItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigateTo(item.id)}
                  className={`py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 ${
                    activePage === item.id
                      ? 'text-[#111C24] border-[#B08D57]'
                      : 'border-transparent hover:text-[#111C24] hover:border-stone-300'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </nav>

            {/* Zone 3: 1 Primary Action + mobile menu button */}
            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => openBookingForRoom()}
                className="px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-[#111C24] hover:bg-[#B08D57] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {t.nav.bookNow}
              </button>
              <button
                type="button"
                onClick={() => setMobileMenuOpen((v) => !v)}
                aria-label="Toggle navigation"
                className="md:hidden p-2 rounded-lg text-[#111C24] hover:bg-stone-100 cursor-pointer"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* Mobile Drawer */}
          {mobileMenuOpen && (
            <div className="md:hidden bg-[#FAFAF8] border-t border-stone-200 px-4 py-3 space-y-1">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigateTo(item.id)}
                  className={`block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium cursor-pointer ${
                    activePage === item.id
                      ? 'bg-[#111C24] text-white'
                      : 'text-[#4E5A63] hover:bg-stone-100'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          )}
        </header>

        <main className="flex-1">
          <Ticker items={t.ticker} />
          {/* Language & Coastal Utility Ribbon (above the fold, outside header contract) */}
          <div className="bg-[#111C24] text-stone-200 border-b border-white/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-wrap items-center justify-between gap-4 text-xs">
              <div className="flex items-center gap-2 text-stone-300 min-w-0">
                <MapPin className="w-3.5 h-3.5 text-[#D4B47C] shrink-0" aria-hidden="true" />
                <span className="truncate">{HOTEL_INFO.address[locale]}</span>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <Globe className="w-3.5 h-3.5 text-[#D4B47C]" aria-hidden="true" />
                <div
                  role="group"
                  aria-label="Language switcher"
                  className="inline-flex items-center bg-white/10 rounded-lg p-0.5"
                >
                  {(['ru', 'en', 'de', 'tr'] as Locale[]).map((lang) => (
                    <button
                      key={lang}
                      type="button"
                      onClick={() => setLocale(lang)}
                      className={`px-2.5 py-1 rounded-md text-xs font-semibold uppercase transition-colors cursor-pointer ${
                        locale === lang
                          ? 'bg-[#B08D57] text-white'
                          : 'text-stone-300 hover:text-white'
                      }`}
                    >
                      {lang}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {activePage === 'home' && (
            <>
              {/* Hero Section */}
              <section className="relative bg-[#111C24] text-white overflow-hidden">
                <div className="absolute inset-0">
                  <ResilientImage
                    src={RESORT_IMAGES.hero}
                    alt="Granada Luxury Okurcalar — 5-Star Mediterranean Resort in Alanya"
                    className="w-full h-full object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-[#111C24]/92 via-[#111C24]/68 to-[#111C24]/25" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111C24]/88 via-transparent to-transparent" />
                </div>

                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
                    <div className="lg:col-span-7 space-y-6">
                      <p className="text-xs sm:text-sm font-medium text-[#D4B47C] tracking-wide">
                        {t.hero.locationLine}
                      </p>
                      <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold leading-[1.08] tracking-tight text-white max-w-2xl">
                        {t.hero.title}
                      </h1>
                      <p className="text-base sm:text-lg text-stone-200 max-w-xl leading-relaxed">
                        {t.hero.subtitle}
                      </p>
                      <div className="flex flex-wrap items-center gap-4 pt-2">
                        <button
                          type="button"
                          onClick={() => navigateTo('rooms')}
                          className="px-6 py-3.5 text-sm font-semibold text-white bg-[#B08D57] hover:bg-[#967645] rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          {t.hero.primaryCta}
                        </button>
                        <button
                          type="button"
                          onClick={scrollToMap}
                          className="px-6 py-3.5 text-sm font-medium text-white bg-white/10 hover:bg-white/20 border border-white/25 rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          {t.hero.secondaryCta}
                        </button>
                      </div>
                    </div>

                    <div className="lg:col-span-5 flex lg:justify-end">
                      <WeatherWidget
                        locale={locale}
                        t={t.weather}
                        apiKey={GOOGLE_MAPS_API_KEY}
                      />
                    </div>
                  </div>

                  {/* Full-width 4-Column Key Resort Metrics */}
                  <div className="mt-14 pt-8 border-t border-white/15 grid grid-cols-2 lg:grid-cols-4 gap-6 tabular-nums">
                    <div>
                      <div className="font-serif text-3xl font-semibold text-[#D4B47C]">
                        {HOTEL_INFO.totalRooms}
                      </div>
                      <div className="text-xs text-stone-300 mt-1">{t.hero.statsRooms}</div>
                    </div>
                    <div>
                      <div className="font-serif text-3xl font-semibold text-[#D4B47C]">
                        {HOTEL_INFO.pierAreaSqm.toLocaleString()} m²
                      </div>
                      <div className="text-xs text-stone-300 mt-1">{t.hero.statsPier}</div>
                    </div>
                    <div>
                      <div className="font-serif text-2xl sm:text-3xl font-semibold text-white">
                        {t.hero.statsConceptVal}
                      </div>
                      <div className="text-xs text-stone-300 mt-1">{t.hero.statsConcept}</div>
                    </div>
                    <div>
                      <div className="font-serif text-2xl sm:text-3xl font-semibold text-white">
                        {t.hero.statsBeachVal}
                      </div>
                      <div className="text-xs text-stone-300 mt-1">{t.hero.statsBeach}</div>
                    </div>
                  </div>
                </div>
              </section>

              {/* Quick Online Availability & Booking Strip */}
              <section className="bg-white border-b border-stone-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      openBookingForRoom(quickRoomId);
                    }}
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4 items-end"
                  >
                    <div>
                      <label className="block text-xs font-medium text-[#4E5A63] mb-1">
                        {t.quickBook.checkIn}
                      </label>
                      <input
                        type="date"
                        value={quickCheckIn}
                        onChange={(e) => setQuickCheckIn(e.target.value)}
                        className="w-full px-3 py-2.5 text-sm bg-[#FAFAF8] border border-stone-200 rounded-xl tabular-nums"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-[#4E5A63] mb-1">
                        {t.quickBook.checkOut}
                      </label>
                      <input
                        type="date"
                        value={quickCheckOut}
                        onChange={(e) => setQuickCheckOut(e.target.value)}
                        className="w-full px-3 py-2.5 text-sm bg-[#FAFAF8] border border-stone-200 rounded-xl tabular-nums"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block text-xs font-medium text-[#4E5A63] mb-1">
                          {t.quickBook.adults}
                        </label>
                        <input
                          type="number"
                          min={1}
                          max={6}
                          value={quickAdults}
                          onChange={(e) => setQuickAdults(Math.max(1, Number(e.target.value)))}
                          className="w-full px-3 py-2.5 text-sm bg-[#FAFAF8] border border-stone-200 rounded-xl tabular-nums"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-[#4E5A63] mb-1">
                          {t.quickBook.children}
                        </label>
                        <input
                          type="number"
                          min={0}
                          max={4}
                          value={quickChildren}
                          onChange={(e) => setQuickChildren(Math.max(0, Number(e.target.value)))}
                          className="w-full px-3 py-2.5 text-sm bg-[#FAFAF8] border border-stone-200 rounded-xl tabular-nums"
                        />
                      </div>
                    </div>
                    <div className="lg:col-span-2">
                      <label className="block text-xs font-medium text-[#4E5A63] mb-1">
                        {t.quickBook.roomType}
                      </label>
                      <select
                        value={quickRoomId}
                        onChange={(e) => setQuickRoomId(e.target.value)}
                        className="w-full px-3 py-2.5 text-sm bg-[#FAFAF8] border border-stone-200 rounded-xl"
                      >
                        {ROOM_TYPES.map((room) => (
                          <option key={room.id} value={room.id}>
                            {room.name[locale]} (€{room.pricePerNightEur})
                          </option>
                        ))}
                      </select>
                    </div>
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 h-[42px] text-sm font-semibold text-white bg-[#0E5A64] hover:bg-[#0B464E] rounded-xl transition-colors whitespace-nowrap cursor-pointer"
                    >
                      <Calendar className="w-4 h-4" aria-hidden="true" />
                      <span>{t.quickBook.checkAvailability}</span>
                    </button>
                  </form>
                </div>
              </section>

              <RoomsSection locale={locale} t={t.rooms} onBookRoom={openBookingForRoom} />
              <ServicesSection
                locale={locale}
                t={t.services}
                compact
                onOpenServicesPage={() => navigateTo('services')}
              />
              <ResortMapSection locale={locale} t={t.map} />
              <ReviewsSection
                locale={locale}
                t={t.reviews}
                compact
                onOpenFullPage={() => navigateTo('reviews')}
              />
              <ContactsSection
                locale={locale}
                t={t.contacts}
                whatsappPrefill={t.whatsapp.prefillMessage}
              />
            </>
          )}

          {activePage === 'rooms' && (
            <>
              <RoomsSection locale={locale} t={t.rooms} onBookRoom={openBookingForRoom} />
              <ServicesSection locale={locale} t={t.services} compact onOpenServicesPage={() => navigateTo('services')} />
            </>
          )}

          {activePage === 'services' && (
            <>
              <ServicesSection locale={locale} t={t.services} />
              <ResortMapSection locale={locale} t={t.map} />
            </>
          )}

          {activePage === 'reviews' && (
            <ReviewsSection locale={locale} t={t.reviews} compact={false} />
          )}

          {activePage === 'contacts' && (
            <>
              <ContactsSection
                locale={locale}
                t={t.contacts}
                whatsappPrefill={t.whatsapp.prefillMessage}
              />
              <ResortMapSection locale={locale} t={t.map} />
            </>
          )}
        </main>

        {/* Quiet Editorial Footer */}
        <footer className="bg-[#111C24] text-stone-300 border-t border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start pb-10 border-b border-white/10">
              <div className="md:col-span-5 space-y-3">
                <div className="font-serif text-2xl font-semibold text-white">
                  Granada Luxury Okurcalar
                </div>
                <p className="text-sm text-stone-400 leading-relaxed">{t.footer.tagline}</p>
                <div className="text-xs text-stone-400 tabular-nums space-x-3">
                  <a href={`tel:${HOTEL_INFO.phone.replace(/\s+/g, '')}`} className="hover:text-white">
                    {HOTEL_INFO.phone}
                  </a>
                  <span aria-hidden="true">·</span>
                  <a href={`mailto:${HOTEL_INFO.email}`} className="hover:text-white">
                    {HOTEL_INFO.email}
                  </a>
                </div>
              </div>

              <div className="md:col-span-4 flex flex-wrap gap-x-6 gap-y-2 text-sm">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => navigateTo(item.id)}
                    className="text-stone-300 hover:text-white transition-colors cursor-pointer"
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              <div className="md:col-span-3 flex flex-col items-start md:items-end gap-4">
                <div className="inline-flex items-center bg-white/10 rounded-lg p-0.5">
                  {(['ru', 'en', 'de', 'tr'] as Locale[]).map((lang) => (
                    <button
                      key={lang}
                      type="button"
                      onClick={() => setLocale(lang)}
                      className={`px-2.5 py-1 rounded-md text-xs font-semibold uppercase transition-colors cursor-pointer ${
                        locale === lang
                          ? 'bg-[#B08D57] text-white'
                          : 'text-stone-300 hover:text-white'
                      }`}
                    >
                      {lang}
                    </button>
                  ))}
                </div>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-semibold text-[#7AC4CC] hover:text-white transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>{t.whatsapp.buttonLabel}</span>
                </a>
              </div>
            </div>

            <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-stone-400">
              <span>{t.footer.rights}</span>
              <span>{t.footer.mapsNotice}</span>
            </div>
          </div>
        </footer>

        {/* Floating Quick Access WhatsApp Button */}
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t.whatsapp.buttonLabel}
          className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#1E8E64] hover:bg-[#177250] text-white text-xs sm:text-sm font-semibold shadow-lg transition-transform duration-150 hover:scale-[1.03]"
        >
          <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
          <span className="hidden sm:inline whitespace-nowrap">{t.whatsapp.buttonLabel}</span>
        </a>

        {/* Online Room Booking Modal */}
        <BookingModal
          isOpen={bookingModalOpen}
          onClose={() => {
            setBookingModalOpen(false);
            setPaymentReturn(null);
          }}
          locale={locale}
          t={t.bookingModal}
          initialRoomId={modalRoomId}
          initialCheckIn={quickCheckIn}
          initialCheckOut={quickCheckOut}
          initialAdults={quickAdults}
          initialChildren={quickChildren}
          returnSessionId={paymentReturn?.sessionId ?? null}
          returnCancelled={paymentReturn?.cancelled ?? false}
        />
      </div>
    </APIProvider>
  );
}
