// Reservations storage in Supabase (Postgres) through its REST API (PostgREST),
// so no extra npm dependency is needed. Table: supabase/schema.sql.
//
// Env (server only): SUPABASE_URL (or NEXT_PUBLIC_SUPABASE_URL, set by the
// Vercel ↔ Supabase integration) and SUPABASE_SECRET_KEY / SUPABASE_SERVICE_ROLE_KEY.
// Without them the site keeps working and simply does not store reservations.
import type { Lang } from "./_shared.js";

const TABLE = "hotel_bookings";

export interface ReservationRow {
  reference: string;
  room_id: string;
  room_name: string;
  check_in: string;
  check_out: string;
  nights: number;
  adults: number;
  children: number;
  transfer: boolean;
  gazebo: boolean;
  full_name: string;
  email: string;
  phone: string | null;
  notes: string | null;
  lang: Lang;
  status: "pending_payment" | "paid";
  amount_eur: number;
  stripe_session_id: string | null;
}

function config(): { url: string; key: string } | null {
  const raw = (process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL)?.trim();
  const candidates = [process.env.SUPABASE_SECRET_KEY, process.env.SUPABASE_SERVICE_ROLE_KEY]
    .map((k) => k?.trim())
    .filter((k): k is string => !!k);
  // A publishable/anon key is rejected by RLS; prefer a real server key.
  const key = candidates.find((k) => !k.startsWith("sb_publishable_")) ?? candidates[0];
  if (!raw || !key) return null;
  let url = raw.replace(/\/+$/, "");
  try {
    url = new URL(raw).origin; // tolerate ".../rest/v1"
  } catch {
    /* reported by dbHealth */
  }
  return { url, key };
}

function headers(key: string): Record<string, string> {
  const h: Record<string, string> = {
    apikey: key,
    "Content-Type": "application/json",
    Prefer: "return=minimal",
  };
  // Legacy service_role keys are JWTs; new sb_secret_ keys go only in "apikey".
  if (key.startsWith("eyJ")) h.Authorization = `Bearer ${key}`;
  return h;
}

/** Diagnostics for /api/health. Never returns secrets. */
export async function dbHealth(): Promise<Record<string, unknown>> {
  const cfg = config();
  if (!cfg) return { configured: false };
  let host = "";
  try {
    host = new URL(cfg.url).host;
  } catch {
    return { configured: true, ok: false, problem: "SUPABASE_URL is not a valid URL" };
  }
  const keyType = cfg.key.startsWith("eyJ")
    ? "jwt"
    : cfg.key.startsWith("sb_secret_")
      ? "sb_secret"
      : cfg.key.startsWith("sb_publishable_")
        ? "sb_publishable (wrong key)"
        : "unknown";
  try {
    const response = await fetch(`${cfg.url}/rest/v1/${TABLE}?select=id&limit=1`, {
      headers: headers(cfg.key),
    });
    const text = await response.text();
    let code: string | undefined;
    let message: string | undefined;
    try {
      const parsed = JSON.parse(text);
      if (parsed && !Array.isArray(parsed)) {
        code = parsed.code;
        message = parsed.message;
      }
    } catch {
      /* not JSON */
    }
    return {
      configured: true,
      host,
      keyType,
      table: TABLE,
      ok: response.ok,
      httpStatus: response.status,
      ...(code ? { code } : {}),
      ...(message ? { message: String(message).slice(0, 200) } : {}),
    };
  } catch (error: unknown) {
    return {
      configured: true,
      host,
      keyType,
      ok: false,
      problem: error instanceof Error ? error.message : "request failed",
    };
  }
}

/** Inserts a reservation. Returns true on success; never throws. */
export async function insertReservation(row: ReservationRow): Promise<boolean> {
  const cfg = config();
  if (!cfg) return false;
  try {
    const response = await fetch(`${cfg.url}/rest/v1/${TABLE}`, {
      method: "POST",
      headers: headers(cfg.key),
      body: JSON.stringify(row),
    });
    if (!response.ok) {
      console.error("Supabase insert failed:", response.status, await response.text());
      return false;
    }
    return true;
  } catch (error: unknown) {
    console.error("Supabase insert error:", error instanceof Error ? error.message : error);
    return false;
  }
}

/** Marks the reservation of a Stripe Checkout session as paid. Never throws. */
export async function markReservationPaid(
  stripeSessionId: string,
  amountEur: number | null
): Promise<boolean> {
  const cfg = config();
  if (!cfg) return false;
  try {
    const patch: Record<string, unknown> = { status: "paid", paid_at: new Date().toISOString() };
    if (amountEur !== null) patch.amount_eur = amountEur;
    const response = await fetch(
      `${cfg.url}/rest/v1/${TABLE}?stripe_session_id=eq.${encodeURIComponent(
        stripeSessionId
      )}&status=neq.paid`,
      { method: "PATCH", headers: headers(cfg.key), body: JSON.stringify(patch) }
    );
    if (!response.ok) {
      console.error("Supabase update failed:", response.status, await response.text());
      return false;
    }
    return true;
  } catch (error: unknown) {
    console.error("Supabase update error:", error instanceof Error ? error.message : error);
    return false;
  }
}
