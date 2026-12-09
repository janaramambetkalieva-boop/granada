// Stripe Checkout (sandbox / test mode only) for paying a room reservation online.
// Uses the Stripe REST API directly, so no extra npm dependency is needed.
import {
  type ApiResult,
  type Lang,
  EMAIL_RE,
  EXTRA_GAZEBO_EUR,
  EXTRA_TRANSFER_EUR,
  MAX_NIGHTS,
  ROOM_PRICES,
  nightsBetween,
  pick,
  toLang,
  todayUtc,
} from "./_shared.js";
import { insertReservation, markReservationPaid } from "./_db.js";
import { sendReservationEmails, type EmailResult } from "./_email.js";

function getTestKey(): string | null {
  const key = process.env.STRIPE_SECRET_KEY?.trim();
  // Sandbox only: refuse live keys so no real card is ever charged.
  if (!key || !key.startsWith("sk_test_")) return null;
  return key;
}

async function stripeRequest(
  key: string,
  method: "GET" | "POST",
  path: string,
  params?: URLSearchParams
): Promise<{ ok: boolean; data: Record<string, any> }> {
  const response = await fetch(`https://api.stripe.com/v1/${path}`, {
    method,
    headers: {
      Authorization: `Bearer ${key}`,
      ...(params ? { "Content-Type": "application/x-www-form-urlencoded" } : {}),
    },
    body: params ? params.toString() : undefined,
  });
  const data = (await response.json()) as Record<string, any>;
  return { ok: response.ok, data };
}

function str(value: unknown, max: number): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function int(value: unknown, min: number, max: number, fallback: number): number {
  const n = Math.floor(Number(value));
  if (!Number.isFinite(n)) return fallback;
  return Math.min(max, Math.max(min, n));
}

export async function createCheckout(raw: unknown, origin: string): Promise<ApiResult> {
  const body = (raw || {}) as Record<string, unknown>;
  const lang = toLang(body.lang);
  const roomId = str(body.roomId, 40);
  const room = ROOM_PRICES[roomId];
  const checkIn = str(body.checkIn, 10);
  const checkOut = str(body.checkOut, 10);
  const nights = nightsBetween(checkIn, checkOut);
  const adults = int(body.adults, 1, 6, 2);
  const children = int(body.children, 0, 4, 0);
  const transfer = body.transfer === true;
  const gazebo = body.gazebo === true;
  const fullName = str(body.fullName, 100);
  const emailRaw = str(body.email, 200);
  const email = EMAIL_RE.test(emailRaw) ? emailRaw : "";
  const phone = str(body.phone, 40);
  const notes = str(body.notes, 400);

  if (!room || nights <= 0 || fullName.length < 2 || !email) {
    return {
      status: 400,
      body: {
        error: pick(lang, {
          ru: "Проверьте номер, даты заезда и выезда, имя и email.",
          en: "Please check the room, check-in/check-out dates, your name and e-mail.",
          de: "Bitte prüfen Sie Zimmer, An- und Abreisedatum, Namen und E-Mail.",
          tr: "Lütfen oda, giriş/çıkış tarihleri, ad soyad ve e-posta bilgilerini kontrol edin.",
        }),
      },
    };
  }
  if (checkIn < todayUtc()) {
    return {
      status: 400,
      body: {
        error: pick(lang, {
          ru: "Дата заезда не может быть в прошлом.",
          en: "The check-in date cannot be in the past.",
          de: "Das Anreisedatum darf nicht in der Vergangenheit liegen.",
          tr: "Giriş tarihi geçmişte olamaz.",
        }),
      },
    };
  }
  if (nights > MAX_NIGHTS) {
    return {
      status: 400,
      body: {
        error: pick(lang, {
          ru: `Онлайн можно забронировать не более ${MAX_NIGHTS} ночей. Для долгого проживания напишите нам в WhatsApp.`,
          en: `Online bookings are limited to ${MAX_NIGHTS} nights. For longer stays, message us on WhatsApp.`,
          de: `Online sind maximal ${MAX_NIGHTS} Nächte buchbar. Für längere Aufenthalte schreiben Sie uns per WhatsApp.`,
          tr: `Online en fazla ${MAX_NIGHTS} gece rezervasyon yapılabilir. Uzun konaklamalar için WhatsApp'tan yazın.`,
        }),
      },
    };
  }

  const key = getTestKey();
  if (!key) {
    return {
      status: 503,
      body: {
        error: pick(lang, {
          ru: "Онлайн-оплата пока не настроена. Отправьте заявку через WhatsApp.",
          en: "Online payment is not configured yet. Please send your request via WhatsApp.",
          de: "Online-Zahlung ist noch nicht eingerichtet. Bitte senden Sie Ihre Anfrage per WhatsApp.",
          tr: "Online ödeme henüz yapılandırılmadı. Lütfen talebinizi WhatsApp'tan gönderin.",
        }),
      },
    };
  }

  const roomTotal = nights * room.eur;
  const extrasTotal = (transfer ? EXTRA_TRANSFER_EUR : 0) + (gazebo ? EXTRA_GAZEBO_EUR : 0);
  const totalEur = roomTotal + extrasTotal;
  const reference = `GRN-${Math.floor(100000 + Math.random() * 900000)}`;
  const roomName = room.name[lang];

  const params = new URLSearchParams();
  params.set("mode", "payment");
  params.set("locale", lang);
  let i = 0;
  const addLine = (name: string, description: string, eur: number, quantity: number) => {
    params.set(`line_items[${i}][quantity]`, String(quantity));
    params.set(`line_items[${i}][price_data][currency]`, "eur");
    params.set(`line_items[${i}][price_data][unit_amount]`, String(eur * 100));
    params.set(`line_items[${i}][price_data][product_data][name]`, name);
    if (description) params.set(`line_items[${i}][price_data][product_data][description]`, description);
    i += 1;
  };
  addLine(
    roomName,
    `${checkIn} — ${checkOut} · ${nights} × €${room.eur} · Granada Luxury Okurcalar`,
    room.eur,
    nights
  );
  if (transfer) {
    addLine(
      pick(lang, {
        ru: "VIP-трансфер из аэропорта",
        en: "VIP airport transfer",
        de: "VIP-Flughafentransfer",
        tr: "VIP havalimanı transferi",
      }),
      "",
      EXTRA_TRANSFER_EUR,
      1
    );
  }
  if (gazebo) {
    addLine(
      pick(lang, {
        ru: "Беседка на пирсе",
        en: "Private pier gazebo",
        de: "Privater Pavillon am Steg",
        tr: "İskelede özel köşk",
      }),
      "",
      EXTRA_GAZEBO_EUR,
      1
    );
  }
  params.set("success_url", `${origin}/?payment=success&session_id={CHECKOUT_SESSION_ID}`);
  params.set("cancel_url", `${origin}/?payment=cancelled`);
  params.set("customer_email", email);
  params.set("client_reference_id", reference);
  const meta: Record<string, string> = {
    reference,
    roomId,
    checkIn,
    checkOut,
    nights: String(nights),
    adults: String(adults),
    children: String(children),
    transfer: String(transfer),
    gazebo: String(gazebo),
    fullName,
    email,
    phone,
    notes,
    lang,
  };
  for (const [k, v] of Object.entries(meta)) if (v) params.set(`metadata[${k}]`, v);

  try {
    const { ok, data } = await stripeRequest(key, "POST", "checkout/sessions", params);
    if (!ok || typeof data.url !== "string") {
      console.error("Stripe checkout error:", data?.error?.message ?? data);
      return {
        status: 502,
        body: {
          error: pick(lang, {
            ru: "Не удалось открыть страницу оплаты. Попробуйте ещё раз.",
            en: "Could not open the payment page. Please try again.",
            de: "Die Zahlungsseite konnte nicht geöffnet werden. Bitte versuchen Sie es erneut.",
            tr: "Ödeme sayfası açılamadı. Lütfen tekrar deneyin.",
          }),
        },
      };
    }
    // Stored as "pending_payment"; becomes "paid" once Stripe confirms the payment.
    await insertReservation({
      reference,
      room_id: roomId,
      room_name: roomName,
      check_in: checkIn,
      check_out: checkOut,
      nights,
      adults,
      children,
      transfer,
      gazebo,
      full_name: fullName,
      email,
      phone: phone || null,
      notes: notes || null,
      lang,
      status: "pending_payment",
      amount_eur: totalEur,
      stripe_session_id: typeof data.id === "string" ? data.id : null,
    });
    return { status: 200, body: { url: data.url, reference } };
  } catch (error: unknown) {
    console.error("Stripe request failed:", error instanceof Error ? error.message : error);
    return {
      status: 502,
      body: {
        error: pick(lang, {
          ru: "Платёжный сервис недоступен. Попробуйте позже.",
          en: "The payment service is unavailable. Please try later.",
          de: "Der Zahlungsdienst ist nicht erreichbar. Bitte später erneut versuchen.",
          tr: "Ödeme servisine ulaşılamıyor. Lütfen daha sonra deneyin.",
        }),
      },
    };
  }
}

function customerEmailOf(session: Record<string, any>, meta: Record<string, string>): string | null {
  return meta.email || session.customer_details?.email || session.customer_email || null;
}

// Sends the Resend confirmation once per payment. The "sent" flag lives in the
// PaymentIntent metadata, so reloading the success page does not send it again.
async function sendConfirmationOnce(
  key: string,
  session: Record<string, any>,
  meta: Record<string, string>
): Promise<EmailResult | "already_sent"> {
  try {
    const paymentIntentId = typeof session.payment_intent === "string" ? session.payment_intent : null;
    if (!paymentIntentId) return "failed";
    const piPath = `payment_intents/${encodeURIComponent(paymentIntentId)}`;
    const pi = await stripeRequest(key, "GET", piPath);
    if (!pi.ok) return "failed";
    if (pi.data?.metadata?.confirmation_email_sent === "true") return "already_sent";

    const lang: Lang = toLang(meta.lang);
    const room = ROOM_PRICES[meta.roomId ?? ""];
    const result = await sendReservationEmails({
      reference: meta.reference ?? session.client_reference_id ?? "",
      roomName: room ? room.name[lang] : meta.roomId ?? "",
      checkIn: meta.checkIn ?? "",
      checkOut: meta.checkOut ?? "",
      nights: Number(meta.nights) || 0,
      adults: Number(meta.adults) || 0,
      children: Number(meta.children) || 0,
      transfer: meta.transfer === "true",
      gazebo: meta.gazebo === "true",
      amountEur: typeof session.amount_total === "number" ? session.amount_total / 100 : null,
      fullName: meta.fullName ?? "",
      phone: meta.phone ?? "",
      notes: meta.notes ?? "",
      lang,
      customerEmail: customerEmailOf(session, meta),
    });

    if (result === "sent") {
      const params = new URLSearchParams();
      params.set("metadata[confirmation_email_sent]", "true");
      await stripeRequest(key, "POST", piPath, params);
    }
    return result;
  } catch (error: unknown) {
    // E-mail problems must never break the payment confirmation.
    console.error("Confirmation e-mail failed:", error instanceof Error ? error.message : error);
    return "failed";
  }
}

export async function checkoutStatus(sessionId: string | null): Promise<ApiResult> {
  if (!sessionId || !/^cs_test_[A-Za-z0-9_]+$/.test(sessionId)) {
    return { status: 400, body: { error: "Invalid session id" } };
  }
  const key = getTestKey();
  if (!key) return { status: 503, body: { error: "Stripe is not configured" } };
  try {
    const { ok, data } = await stripeRequest(
      key,
      "GET",
      `checkout/sessions/${encodeURIComponent(sessionId)}`
    );
    if (!ok) return { status: 404, body: { error: "Session not found" } };

    const meta = (data.metadata || {}) as Record<string, string>;
    const paid = data.payment_status === "paid";
    const amountEur = typeof data.amount_total === "number" ? data.amount_total / 100 : null;
    let saved: boolean | null = null;
    let emailStatus: EmailResult | "already_sent" | null = null;
    if (paid) {
      saved = await markReservationPaid(sessionId, amountEur);
      emailStatus = await sendConfirmationOnce(key, data, meta);
    }
    return {
      status: 200,
      body: {
        paid,
        amountEur,
        reference: meta.reference ?? data.client_reference_id ?? null,
        roomId: meta.roomId ?? null,
        checkIn: meta.checkIn ?? "",
        checkOut: meta.checkOut ?? "",
        nights: Number(meta.nights) || 0,
        fullName: meta.fullName ?? "",
        email: customerEmailOf(data, meta) ?? "",
        emailStatus,
        saved,
      },
    };
  } catch {
    return { status: 502, body: { error: "Stripe request failed" } };
  }
}
