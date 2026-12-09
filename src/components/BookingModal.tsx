import {FormEvent, useEffect, useState} from 'react';
import {CheckCircle2, CreditCard, Loader2, Mail, MessageCircle, X} from 'lucide-react';
import {HOTEL_INFO, Locale, ROOM_TYPES} from '../data/hotelData';
import {TranslationSchema} from '../i18n/translations';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  locale: Locale;
  t: TranslationSchema['bookingModal'];
  initialRoomId?: string;
  initialCheckIn?: string;
  initialCheckOut?: string;
  initialAdults?: number;
  initialChildren?: number;
  /** Stripe Checkout session id after returning from a successful payment. */
  returnSessionId?: string | null;
  /** True after the guest cancelled on the Stripe payment page. */
  returnCancelled?: boolean;
}

interface PaidInfo {
  reference: string;
  amountEur: number | null;
  email: string;
  emailStatus: string | null;
}

function defaultDateOffset(days: number): string {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString().split('T')[0];
}

export function BookingModal({
  isOpen,
  onClose,
  locale,
  t,
  initialRoomId,
  initialCheckIn,
  initialCheckOut,
  initialAdults,
  initialChildren,
  returnSessionId,
  returnCancelled,
}: BookingModalProps) {
  const [roomId, setRoomId] = useState(initialRoomId || ROOM_TYPES[0].id);
  const [checkIn, setCheckIn] = useState(initialCheckIn || defaultDateOffset(14));
  const [checkOut, setCheckOut] = useState(initialCheckOut || defaultDateOffset(19));
  const [adults, setAdults] = useState(initialAdults || 2);
  const [children, setChildren] = useState(initialChildren || 0);
  const [includeTransfer, setIncludeTransfer] = useState(false);
  const [includeGazebo, setIncludeGazebo] = useState(false);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [paid, setPaid] = useState<PaidInfo | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const confirmedRef = paid?.reference ?? null;

  useEffect(() => {
    if (isOpen && !returnSessionId) {
      if (initialRoomId) setRoomId(initialRoomId);
      if (initialCheckIn) setCheckIn(initialCheckIn);
      if (initialCheckOut) setCheckOut(initialCheckOut);
      if (typeof initialAdults === 'number') setAdults(initialAdults);
      if (typeof initialChildren === 'number') setChildren(initialChildren);
      setErrorMsg(returnCancelled ? t.paymentCancelled : null);
      setPaid(null);
      setSubmitting(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, initialRoomId, initialCheckIn, initialCheckOut, initialAdults, initialChildren]);

  // Back from Stripe: verify the payment on the server (this also saves the
  // reservation as paid and sends the confirmation e-mail).
  useEffect(() => {
    if (!isOpen || !returnSessionId) return;
    let active = true;
    setVerifying(true);
    setErrorMsg(null);
    setPaid(null);
    fetch(`/api/checkout-status?session_id=${encodeURIComponent(returnSessionId)}`)
      .then(async (res) => {
        const data = await res.json().catch(() => ({}));
        if (!active) return;
        if (!res.ok || !data.paid) {
          setErrorMsg(t.paymentFailed);
          return;
        }
        if (data.roomId) setRoomId(data.roomId);
        if (data.checkIn) setCheckIn(data.checkIn);
        if (data.checkOut) setCheckOut(data.checkOut);
        if (data.fullName) setFullName(data.fullName);
        if (data.email) setEmail(data.email);
        setPaid({
          reference: data.reference || '',
          amountEur: typeof data.amountEur === 'number' ? data.amountEur : null,
          email: data.email || '',
          emailStatus: data.emailStatus ?? null,
        });
      })
      .catch(() => active && setErrorMsg(t.networkError))
      .finally(() => active && setVerifying(false));
    return () => {
      active = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, returnSessionId]);

  if (!isOpen) return null;

  const selectedRoom = ROOM_TYPES.find((r) => r.id === roomId) || ROOM_TYPES[0];
  const startMs = new Date(checkIn).getTime();
  const endMs = new Date(checkOut).getTime();
  const rawNights = Math.round((endMs - startMs) / (1000 * 60 * 60 * 24));
  const nights = Number.isFinite(rawNights) && rawNights > 0 ? rawNights : 0;

  const roomSubtotal = nights * selectedRoom.pricePerNightEur;
  const extrasSubtotal = (includeTransfer ? 95 : 0) + (includeGazebo ? 120 : 0);
  const totalEur = roomSubtotal + extrasSubtotal;

  const paidTotal = paid?.amountEur ?? totalEur;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    if (nights <= 0 || !fullName.trim() || !emailValid) {
      setErrorMsg(t.validationMsg);
      return;
    }
    setErrorMsg(null);
    setSubmitting(true);
    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          roomId,
          checkIn,
          checkOut,
          adults,
          children,
          transfer: includeTransfer,
          gazebo: includeGazebo,
          fullName: fullName.trim(),
          email: email.trim(),
          phone: phone.trim(),
          notes: notes.trim(),
          lang: locale,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && typeof data.url === 'string') {
        window.location.href = data.url; // Stripe Checkout
        return;
      }
      setErrorMsg(typeof data.error === 'string' ? data.error : t.networkError);
    } catch {
      setErrorMsg(t.networkError);
    }
    setSubmitting(false);
  };

  const whatsappSummary = encodeURIComponent(
    `Granada Luxury Okurcalar Booking ${confirmedRef || ''}\n` +
      `Room: ${selectedRoom.name[locale]}\n` +
      `Dates: ${checkIn} -> ${checkOut} (${nights} nights)\n` +
      `Guests: ${adults} adults, ${children} children\n` +
      `Guest: ${fullName} (${phone || email})\n` +
      (paid ? `Paid online: €${paidTotal}` : `Estimated Total: €${totalEur}`)
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#111C24]/70 backdrop-blur-sm overflow-y-auto"
    >
      <div className="bg-[#FAFAF8] border border-stone-200 rounded-2xl max-w-3xl w-full max-h-[92vh] overflow-y-auto shadow-2xl">
        <div className="sticky top-0 bg-[#FAFAF8] z-10 px-6 py-5 border-b border-stone-200 flex items-center justify-between gap-4">
          <div>
            <h2 id="booking-modal-title" className="text-2xl font-semibold text-[#111C24]">
              {t.title}
            </h2>
            <p className="text-xs text-[#4E5A63] mt-0.5">{t.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.close}
            className="p-2 rounded-lg text-[#4E5A63] hover:text-[#111C24] hover:bg-stone-100 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {verifying ? (
          <div className="p-12 flex flex-col items-center gap-3 text-sm text-[#4E5A63]">
            <Loader2 className="w-7 h-7 animate-spin text-[#0E5A64]" aria-hidden="true" />
            <span>{t.verifying}</span>
          </div>
        ) : confirmedRef ? (
          <div className="p-8 text-center space-y-5">
            <div className="w-12 h-12 rounded-full bg-[#0E5A64]/10 text-[#0E5A64] flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-7 h-7" />
            </div>
            <div>
              <h3 className="text-2xl font-semibold text-[#111C24]">{t.paidTitle}</h3>
              <p className="text-sm text-[#4E5A63] mt-2 tabular-nums">
                {t.confirmedRef}: <strong className="text-[#111C24]">{confirmedRef}</strong>
              </p>
            </div>
            <p className="text-sm text-[#4E5A63] max-w-lg mx-auto leading-relaxed">
              {t.paidBody}
            </p>
            <div className="bg-white border border-stone-200 rounded-xl p-4 max-w-md mx-auto text-left text-sm space-y-1.5 tabular-nums">
              <div className="font-semibold text-[#111C24]">{selectedRoom.name[locale]}</div>
              <div className="text-[#4E5A63]">
                {checkIn} — {checkOut} ({nights} {t.nights})
              </div>
              <div className="text-[#0E5A64] font-semibold">
                {t.amountPaid}: €{paidTotal.toLocaleString()}
              </div>
            </div>
            {paid && (paid.emailStatus === 'sent' || paid.emailStatus === 'already_sent') ? (
              <p className="text-xs text-[#0E5A64] font-medium">
                <Mail className="w-3.5 h-3.5 inline -mt-0.5 mr-1" aria-hidden="true" />
                {t.emailSent} <strong>{paid.email}</strong>
              </p>
            ) : (
              <p className="text-xs text-amber-800">{t.emailNotSent}</p>
            )}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <a
                href={`https://wa.me/${HOTEL_INFO.whatsappDigits}?text=${whatsappSummary}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#0E5A64] hover:bg-[#0B464E] rounded-xl transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>{t.sendViaWhatsapp}</span>
              </a>
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-3 text-sm font-medium text-[#111C24] bg-white border border-stone-300 rounded-xl hover:bg-stone-50 cursor-pointer"
              >
                {t.close}
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-6">
            <div>
              <label className="block text-xs font-semibold text-[#111C24] mb-2">
                {t.selectRoom}
              </label>
              <select
                value={roomId}
                onChange={(e) => setRoomId(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-stone-200 rounded-xl focus:outline-none focus:border-[#0E5A64]"
              >
                {ROOM_TYPES.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.name[locale]} — {r.areaSqm} m² · €{r.pricePerNightEur}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <div className="text-xs font-semibold text-[#111C24] mb-2">{t.datesAndGuests}</div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div>
                  <label className="block text-xs text-[#4E5A63] mb-1">{t.checkInField}</label>
                  <input
                    type="date"
                    required
                    value={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                    className="w-full px-3 py-2 text-sm bg-white border border-stone-200 rounded-xl tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#4E5A63] mb-1">{t.checkOutField}</label>
                  <input
                    type="date"
                    required
                    value={checkOut}
                    onChange={(e) => setCheckOut(e.target.value)}
                    className="w-full px-3 py-2 text-sm bg-white border border-stone-200 rounded-xl tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#4E5A63] mb-1">{t.adultsField}</label>
                  <input
                    type="number"
                    min={1}
                    max={6}
                    value={adults}
                    onChange={(e) => setAdults(Math.max(1, Number(e.target.value)))}
                    className="w-full px-3 py-2 text-sm bg-white border border-stone-200 rounded-xl tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#4E5A63] mb-1">{t.childrenField}</label>
                  <input
                    type="number"
                    min={0}
                    max={4}
                    value={children}
                    onChange={(e) => setChildren(Math.max(0, Number(e.target.value)))}
                    className="w-full px-3 py-2 text-sm bg-white border border-stone-200 rounded-xl tabular-nums"
                  />
                </div>
              </div>
            </div>

            <div className="space-y-2.5">
              <div className="text-xs font-semibold text-[#111C24]">{t.extrasTitle}</div>
              <label className="flex items-center justify-between gap-3 p-3.5 bg-white border border-stone-200 rounded-xl cursor-pointer">
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={includeTransfer}
                    onChange={(e) => setIncludeTransfer(e.target.checked)}
                    className="w-4 h-4 accent-[#0E5A64]"
                  />
                  <span className="text-sm text-[#111C24]">{t.extraTransfer}</span>
                </div>
                <span className="text-xs font-semibold text-[#0E5A64] tabular-nums whitespace-nowrap">
                  {t.extraTransferPrice}
                </span>
              </label>

              <label className="flex items-center justify-between gap-3 p-3.5 bg-white border border-stone-200 rounded-xl cursor-pointer">
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={includeGazebo}
                    onChange={(e) => setIncludeGazebo(e.target.checked)}
                    className="w-4 h-4 accent-[#0E5A64]"
                  />
                  <span className="text-sm text-[#111C24]">{t.extraGazebo}</span>
                </div>
                <span className="text-xs font-semibold text-[#0E5A64] tabular-nums whitespace-nowrap">
                  {t.extraGazeboPrice}
                </span>
              </label>
            </div>

            <div className="space-y-3">
              <div className="text-xs font-semibold text-[#111C24]">{t.guestDetails}</div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <input
                  type="text"
                  required
                  placeholder={t.fullName}
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="px-3.5 py-2.5 text-sm bg-white border border-stone-200 rounded-xl focus:outline-none focus:border-[#0E5A64]"
                />
                <input
                  type="email"
                  required
                  placeholder={t.email}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="px-3.5 py-2.5 text-sm bg-white border border-stone-200 rounded-xl focus:outline-none focus:border-[#0E5A64]"
                />
                <input
                  type="tel"
                  placeholder={t.phone}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="px-3.5 py-2.5 text-sm bg-white border border-stone-200 rounded-xl focus:outline-none focus:border-[#0E5A64]"
                />
              </div>
              <input
                type="text"
                placeholder={t.notes}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-stone-200 rounded-xl focus:outline-none focus:border-[#0E5A64]"
              />
            </div>

            <div className="bg-[#111C24] text-white rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 tabular-nums">
              <div className="space-y-1 text-xs text-stone-300">
                <div className="text-sm font-medium text-white">
                  {t.summaryTitle} · {nights} {t.nights}
                </div>
                <div>
                  {t.roomTotal}: €{roomSubtotal.toLocaleString()}
                  {extrasSubtotal > 0 && ` · ${t.extrasTotal}: €${extrasSubtotal}`}
                </div>
              </div>
              <div className="text-right">
                <div className="text-xs text-stone-300">{t.totalEstimate}</div>
                <div className="font-serif text-3xl font-semibold text-[#D4B47C]">
                  €{totalEur.toLocaleString()}
                </div>
              </div>
            </div>

            {errorMsg && (
              <p className="text-xs font-medium text-red-700 bg-red-50 border border-red-200 px-3.5 py-2.5 rounded-xl">
                {errorMsg}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 text-sm font-semibold text-white bg-[#B08D57] hover:bg-[#967645] disabled:opacity-70 disabled:cursor-wait rounded-xl transition-colors cursor-pointer tabular-nums"
            >
              {submitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                  <span>{t.redirecting}</span>
                </>
              ) : (
                <>
                  <CreditCard className="w-4 h-4" aria-hidden="true" />
                  <span>
                    {t.payOnline} — €{totalEur.toLocaleString()}
                  </span>
                </>
              )}
            </button>
            <p className="text-[11px] text-center text-[#4E5A63]">{t.testCardNote}</p>
          </form>
        )}
      </div>
    </div>
  );
}
