import { toResponse } from "./_shared.js";
import { checkoutStatus } from "./_stripe.js";

export async function GET(request: Request): Promise<Response> {
  const sessionId = new URL(request.url).searchParams.get("session_id");
  return toResponse(await checkoutStatus(sessionId));
}
