import {FormEvent, useState} from 'react';
import {CheckCircle2, Clock, Mail, MapPin, MessageCircle, Phone, Plane} from 'lucide-react';
import {HOTEL_INFO, Locale} from '../data/hotelData';
import {TranslationSchema} from '../i18n/translations';

interface ContactsSectionProps {
  locale: Locale;
  t: TranslationSchema['contacts'];
  whatsappPrefill: string;
}

export function ContactsSection({locale, t, whatsappPrefill}: ContactsSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState<keyof TranslationSchema['contacts']['topics']>('booking');
  const [message, setMessage] = useState('');
  const [error, setError] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    if (!name.trim() || !validEmail || !message.trim()) {
      setError(true);
      return;
    }
    setError(false);
    setSubmitted(true);
  };

  const resetForm = () => {
    setName('');
    setEmail('');
    setPhone('');
    setMessage('');
    setSubmitted(false);
  };

  const whatsappUrl = `https://wa.me/${HOTEL_INFO.whatsappDigits}?text=${encodeURIComponent(whatsappPrefill)}`;

  return (
    <section id="contacts-section" className="py-20 bg-[#FAFAF8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-semibold tracking-wider text-[#0E5A64] uppercase">{t.eyebrow}</p>
          <h2 className="mt-2 text-3xl sm:text-4xl font-semibold text-[#111C24] tracking-tight">
            {t.title}
          </h2>
          <p className="mt-3 text-base text-[#4E5A63] leading-relaxed">{t.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Official Contact Directory */}
          <div className="lg:col-span-5 bg-[#111C24] text-white rounded-2xl p-6 sm:p-8 space-y-6">
            <div className="space-y-5">
              <div className="flex items-start gap-3.5">
                <MapPin className="w-5 h-5 text-[#D4B47C] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <div className="text-xs text-stone-400">{t.addressLabel}</div>
                  <div className="text-sm font-medium mt-0.5 leading-relaxed">
                    {HOTEL_INFO.address[locale]}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone className="w-5 h-5 text-[#D4B47C] shrink-0 mt-0.5" aria-hidden="true" />
                <div className="tabular-nums space-y-1">
                  <div className="text-xs text-stone-400">{t.phoneLabel}</div>
                  <a
                    href={`tel:${HOTEL_INFO.phone.replace(/\s+/g, '')}`}
                    className="text-sm font-medium hover:text-[#D4B47C] transition-colors block"
                  >
                    {HOTEL_INFO.phone}
                  </a>
                  <div className="text-xs text-stone-400 pt-1">{t.reservationLabel}</div>
                  <a
                    href={`tel:${HOTEL_INFO.reservationLine.replace(/\s+/g, '')}`}
                    className="text-sm font-medium hover:text-[#D4B47C] transition-colors block"
                  >
                    {HOTEL_INFO.reservationLine}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Mail className="w-5 h-5 text-[#D4B47C] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <div className="text-xs text-stone-400">{t.emailLabel}</div>
                  <a
                    href={`mailto:${HOTEL_INFO.email}`}
                    className="text-sm font-medium hover:text-[#D4B47C] transition-colors mt-0.5 block"
                  >
                    {HOTEL_INFO.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Clock className="w-5 h-5 text-[#D4B47C] shrink-0 mt-0.5" aria-hidden="true" />
                <div className="tabular-nums">
                  <div className="text-xs text-stone-400">{t.hoursLabel}</div>
                  <div className="text-sm font-medium mt-0.5">{t.hoursValue}</div>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Plane className="w-5 h-5 text-[#D4B47C] shrink-0 mt-0.5" aria-hidden="true" />
                <div className="tabular-nums">
                  <div className="text-xs text-stone-400">{t.airportsLabel}</div>
                  <div className="text-sm font-medium mt-0.5">{t.airportsValue}</div>
                </div>
              </div>
            </div>

            <div className="pt-5 border-t border-white/10 flex flex-col gap-3">
              <div className="text-xs text-stone-400 tabular-nums">
                {t.coordinatesLabel}: {HOTEL_INFO.coordinates.lat.toFixed(6)},{' '}
                {HOTEL_INFO.coordinates.lng.toFixed(6)}
              </div>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 w-full py-3 px-4 rounded-xl bg-[#1E8E64] hover:bg-[#187652] text-white text-sm font-semibold transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>{t.whatsappCta}</span>
              </a>
            </div>
          </div>

          {/* Feedback Form */}
          <div className="lg:col-span-7 bg-white border border-stone-200 rounded-2xl p-6 sm:p-8">
            <h3 className="text-2xl font-semibold text-[#111C24]">{t.formTitle}</h3>
            <p className="text-sm text-[#4E5A63] mt-1.5 mb-6">{t.formSubtitle}</p>

            {submitted ? (
              <div className="py-10 text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-[#0E5A64]/10 text-[#0E5A64] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h4 className="text-xl font-semibold text-[#111C24]">{t.successTitle}</h4>
                <p className="text-sm text-[#4E5A63] max-w-md mx-auto leading-relaxed">
                  {t.successBody}
                </p>
                <button
                  type="button"
                  onClick={resetForm}
                  className="px-5 py-2.5 text-sm font-medium text-[#111C24] border border-stone-300 rounded-xl hover:bg-stone-50 cursor-pointer"
                >
                  {t.sendAnother}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-[#4E5A63] mb-1.5">
                      {t.nameLabel}
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAFAF8] border border-stone-200 rounded-xl focus:outline-none focus:border-[#0E5A64]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#4E5A63] mb-1.5">
                      {t.emailInputLabel}
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAFAF8] border border-stone-200 rounded-xl focus:outline-none focus:border-[#0E5A64]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-[#4E5A63] mb-1.5">
                      {t.phoneInputLabel}
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAFAF8] border border-stone-200 rounded-xl focus:outline-none focus:border-[#0E5A64]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#4E5A63] mb-1.5">
                      {t.topicLabel}
                    </label>
                    <select
                      value={topic}
                      onChange={(e) =>
                        setTopic(e.target.value as keyof TranslationSchema['contacts']['topics'])
                      }
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAFAF8] border border-stone-200 rounded-xl focus:outline-none focus:border-[#0E5A64]"
                    >
                      {Object.entries(t.topics).map(([k, label]) => (
                        <option key={k} value={k}>
                          {label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#4E5A63] mb-1.5">
                    {t.messageLabel}
                  </label>
                  <textarea
                    required
                    rows={4}
                    placeholder={t.messagePlaceholder}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAFAF8] border border-stone-200 rounded-xl focus:outline-none focus:border-[#0E5A64]"
                  />
                </div>

                {error && (
                  <p className="text-xs font-medium text-red-700 bg-red-50 border border-red-200 px-3.5 py-2.5 rounded-xl">
                    {t.validationError}
                  </p>
                )}

                <button
                  type="submit"
                  className="px-6 py-3.5 text-sm font-semibold text-white bg-[#111C24] hover:bg-[#1D2D38] rounded-xl transition-colors cursor-pointer"
                >
                  {t.sendButton}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
