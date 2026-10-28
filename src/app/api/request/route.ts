import { NextResponse } from "next/server";
import { validateRequest, type RequestInput } from "@/lib/validate";
import { rateLimited } from "@/lib/rate-limit";
import { verifyTurnstile } from "@/lib/turnstile";
import { createTowbookCall } from "@/lib/towbook";
import { emailDispatch } from "@/lib/dispatch-email";

const str = (v: unknown) => (typeof v === "string" ? v : "");

export async function POST(req: Request) {
  // Platform-set headers; the first x-forwarded-for entry is client-controlled.
  const ip =
    req.headers.get("x-real-ip") ||
    req.headers.get("x-forwarded-for")?.split(",").pop()?.trim() ||
    "unknown";
  if (rateLimited(ip)) {
    return NextResponse.json({ error: "Too many requests. Please call us instead." }, { status: 429 });
  }

  let body: Record<string, unknown>;
  try {
    const parsed: unknown = await req.json();
    if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
      throw new Error("bad body");
    }
    body = parsed as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: bots fill the hidden field. Pretend success, do nothing.
  if (str(body.website)) return NextResponse.json({ ok: true });

  const input: RequestInput = {
    name: str(body.name),
    phone: str(body.phone),
    service: str(body.service),
    vehicle: str(body.vehicle),
    address: str(body.address),
    coords: str(body.coords),
    notes: str(body.notes),
    consent: body.consent === true,
  };
  const errors = validateRequest(input);
  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ errors }, { status: 400 });
  }

  if (!(await verifyTurnstile(str(body.turnstileToken) || undefined, ip))) {
    return NextResponse.json({ error: "Verification failed. Please try again." }, { status: 400 });
  }

  // Primary: Towbook. Fallback: email dispatch. Never log PII.
  try {
    const { callId } = await createTowbookCall(input);
    return NextResponse.json({ ok: true, ref: callId });
  } catch (err) {
    console.error(`towbook unavailable: ${err instanceof Error ? err.message : "unknown"}`);
    if (await emailDispatch(input, "Towbook unavailable")) {
      return NextResponse.json({ ok: true });
    }
  }

  // Nothing is configured in local dev: accept so the form can be exercised.
  if (process.env.NODE_ENV !== "production") {
    return NextResponse.json({ ok: true });
  }

  return NextResponse.json(
    { error: "We couldn't send your request. Please call us right away." },
    { status: 502 },
  );
}
