// Reservation confirmation e-mail via Resend (https://resend.com), sent after a
// successful Stripe payment. Uses the Resend REST API directly (no npm dependency).
//
// Env:
//   RESEND_API_KEY       — required to send anything.
//   RESEND_FROM          — sender, e.g. "Granada Luxury <booking@your-domain.com>".
//                          Defaults to Resend's test sender onboarding@resend.dev, which
//                          only delivers to the e-mail of your own Resend account.
//   RESEND_NOTIFY_EMAIL  — optional hotel address that gets a copy of every paid booking.
import type { Lang } from "./_shared.js";

export interface PaidReservation {
  reference: string;
  roomName: string;
  checkIn: string;
  checkOut: string;
  nights: number;
  adults: number;
  children: number;
  transfer: boolean;
  gazebo: boolean;
  amountEur: number | null;
  fullName: string;
  phone: string;
  notes: string;
  lang: Lang;
  customerEmail: string | null;
}

export type EmailResult = "sent" | "not_configured" | "no_email" | "failed";

const DEFAULT_FROM = "Granada Luxury Okurcalar <onboarding@resend.dev>";
const HOTEL_PHONE = "+90 242 510 07 07";
const HOTEL_ADDRESS = "Alparslan Türkeş Blv., Alara Turizm Merkezi, 07415 Okurcalar, Alanya / Antalya";

const L: Record<
  Lang,
  {
    subject: string;
    heading: string;
    intro: string;
    ref: string;
    room: string;
    dates: string;
    nights: string;
    guests: string;
    adults: string;
    children: string;
    extras: string;
    transfer: string;
    gazebo: string;
    guest: string;
    phone: string;
    paid: string;
    testMode: string;
    notes: string;
    footer: string;
    notifySubject: string;
  }
> = {
  ru: {
    subject: "Бронирование подтверждено",
    heading: "Ваше бронирование подтверждено",
    intro: "Оплата получена. Ждём вас в Granada Luxury Okurcalar! Заезд с 14:00, выезд до 12:00.",
    ref: "Номер брони",
    room: "Номер",
    dates: "Даты",
    nights: "ночей",
    guests: "Гости",
    adults: "взрослых",
    children: "детей",
    extras: "Дополнительно",
    transfer: "VIP-трансфер из аэропорта",
    gazebo: "Беседка на пирсе",
    guest: "Гость",
    phone: "Телефон",
    paid: "Оплачено",
    testMode: "тестовый режим",
    notes: "Пожелания",
    footer: "Вопросы и изменения брони",
    notifySubject: "Новая оплаченная бронь",
  },
  en: {
    subject: "Reservation confirmed",
    heading: "Your reservation is confirmed",
    intro: "Payment received. We look forward to welcoming you at Granada Luxury Okurcalar! Check-in from 14:00, check-out by 12:00.",
    ref: "Reservation no.",
    room: "Room",
    dates: "Dates",
    nights: "nights",
    guests: "Guests",
    adults: "adults",
    children: "children",
    extras: "Extras",
    transfer: "VIP airport transfer",
    gazebo: "Private pier gazebo",
    guest: "Guest",
    phone: "Phone",
    paid: "Paid",
    testMode: "test mode",
    notes: "Requests",
    footer: "Questions or changes",
    notifySubject: "New paid reservation",
  },
  de: {
    subject: "Reservierung bestätigt",
    heading: "Ihre Reservierung ist bestätigt",
    intro: "Zahlung erhalten. Wir freuen uns auf Sie im Granada Luxury Okurcalar! Check-in ab 14:00, Check-out bis 12:00.",
    ref: "Reservierungsnr.",
    room: "Zimmer",
    dates: "Zeitraum",
    nights: "Nächte",
    guests: "Gäste",
    adults: "Erwachsene",
    children: "Kinder",
    extras: "Extras",
    transfer: "VIP-Flughafentransfer",
    gazebo: "Private Pavillon am Steg",
    guest: "Gast",
    phone: "Telefon",
    paid: "Bezahlt",
    testMode: "Testmodus",
    notes: "Wünsche",
    footer: "Fragen oder Änderungen",
    notifySubject: "Neue bezahlte Reservierung",
  },
  tr: {
    subject: "Rezervasyonunuz onaylandı",
    heading: "Rezervasyonunuz onaylandı",
    intro: "Ödemeniz alındı. Sizi Granada Luxury Okurcalar'da ağırlamayı sabırsızlıkla bekliyoruz! Giriş 14:00'ten itibaren, çıkış 12:00'ye kadar.",
    ref: "Rezervasyon no",
    room: "Oda",
    dates: "Tarihler",
    nights: "gece",
    guests: "Misafirler",
    adults: "yetişkin",
    children: "çocuk",
    extras: "Ekstralar",
    transfer: "VIP havalimanı transferi",
    gazebo: "İskelede özel köşk",
    guest: "Misafir",
    phone: "Telefon",
    paid: "Ödenen",
    testMode: "test modu",
    notes: "Notlar",
    footer: "Sorular ve değişiklikler",
    notifySubject: "Yeni ödenmiş rezervasyon",
  },
};

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function isEmail(value: string | null | undefined): value is string {
  return !!value && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function buildEmail(b: PaidReservation): { subject: string; html: string; text: string } {
  const t = L[b.lang];
  const amount = b.amountEur !== null ? `€${b.amountEur.toLocaleString("en-US")}` : "—";
  const extras = [b.transfer ? t.transfer : "", b.gazebo ? t.gazebo : ""].filter(Boolean);
  const rows: [string, string][] = [
    [t.ref, b.reference],
    [t.room, b.roomName],
    [t.dates, `${b.checkIn} — ${b.checkOut} (${b.nights} ${t.nights})`],
    [t.guests, `${b.adults} ${t.adults}${b.children ? `, ${b.children} ${t.children}` : ""}`],
    ...(extras.length ? ([[t.extras, extras.join(", ")]] as [string, string][]) : []),
    [t.guest, b.fullName],
    ...(b.phone ? ([[t.phone, b.phone]] as [string, string][]) : []),
    [t.paid, `${amount} (${t.testMode})`],
    ...(b.notes ? ([[t.notes, b.notes]] as [string, string][]) : []),
  ];

  const subject = `${t.subject} — ${b.reference} · Granada Luxury Okurcalar`;
  const footer = `${t.footer}: ${HOTEL_PHONE} · WhatsApp`;

  const rowsHtml = rows
    .map(
      ([label, value]) =>
        `<tr><td style="padding:8px 0;color:#4E5A63;font-size:13px;width:150px;vertical-align:top">${escapeHtml(
          label
        )}</td><td style="padding:8px 0;color:#111C24;font-size:14px;font-weight:600">${escapeHtml(
          value
        )}</td></tr>`
    )
    .join("");

  const html = `<!DOCTYPE html><html><body style="margin:0;background:#F3F1EC;font-family:Arial,Helvetica,sans-serif">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#F3F1EC;padding:24px 12px"><tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:540px;background:#ffffff;border-top:4px solid #B08D57">
<tr><td style="padding:28px 28px 8px"><div style="font-size:12px;letter-spacing:1px;color:#B08D57;text-transform:uppercase">Granada Luxury Okurcalar</div>
<h1 style="margin:8px 0 6px;font-size:22px;color:#111C24">${escapeHtml(t.heading)}</h1>
<p style="margin:0;color:#4E5A63;font-size:14px;line-height:1.5">${escapeHtml(t.intro)}</p></td></tr>
<tr><td style="padding:12px 28px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-top:1px solid #eee;border-bottom:1px solid #eee">${rowsHtml}</table></td></tr>
<tr><td style="padding:8px 28px 28px;color:#4E5A63;font-size:13px;line-height:1.5">${escapeHtml(footer)}<br>${escapeHtml(HOTEL_ADDRESS)}</td></tr>
</table></td></tr></table></body></html>`;

  const text = [t.heading, t.intro, "", ...rows.map(([l, v]) => `${l}: ${v}`), "", footer, HOTEL_ADDRESS].join("\n");
  return { subject, html, text };
}

/** Sends the confirmation to the guest (and the hotel copy, if configured). */
export async function sendReservationEmails(b: PaidReservation): Promise<EmailResult> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    console.warn("RESEND_API_KEY is not set; skipping confirmation e-mail.");
    return "not_configured";
  }
  if (!isEmail(b.customerEmail)) return "no_email";

  const from = process.env.RESEND_FROM?.trim() || DEFAULT_FROM;
  const notify = process.env.RESEND_NOTIFY_EMAIL?.trim();
  const { subject, html, text } = buildEmail(b);

  const messages: { to: string; subject: string; customer: boolean }[] = [
    { to: b.customerEmail, subject, customer: true },
  ];
  if (isEmail(notify) && notify !== b.customerEmail) {
    messages.push({
      to: notify,
      subject: `${L[b.lang].notifySubject}: ${b.reference} · ${b.roomName} · ${b.checkIn} — ${b.checkOut}`,
      customer: false,
    });
  }

  let customerSent = false;
  for (const m of messages) {
    try {
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
        body: JSON.stringify({ from, to: [m.to], subject: m.subject, html, text }),
      });
      if (response.ok) {
        if (m.customer) customerSent = true;
      } else {
        console.error("Resend error:", response.status, await response.text());
      }
    } catch (error: unknown) {
      console.error("Resend request failed:", error instanceof Error ? error.message : error);
    }
  }
  return customerSent ? "sent" : "failed";
}
