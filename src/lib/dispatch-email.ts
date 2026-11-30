import { SERVICES } from "@/data/services";
import type { RequestInput } from "@/lib/validate";

// Server-only. Sends the request to dispatch via Resend's HTTP API (no SDK).
// Returns false if email isn't configured or sending fails.
export async function emailDispatch(input: RequestInput, reason: string): Promise<boolean> {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.DISPATCH_EMAIL;
  const from = process.env.DISPATCH_FROM_EMAIL;
  if (!key || !to) return false;
  // Resend's test sender only delivers to the account owner, so require a verified sender in production.
  if (!from && process.env.NODE_ENV === "production") {
    console.error("dispatch-email: DISPATCH_FROM_EMAIL is not set");
    return false;
  }

  const service = SERVICES.find((s) => s.slug === input.service)?.name ?? input.service;
  const lines = [
    `New roadside request (${reason})`,
    `Service: ${service}`,
    `Name: ${input.name}`,
    `Phone: ${input.phone}`,
    `Vehicle: ${input.vehicle}`,
    `Location: ${input.address || "(none typed)"}`,
    input.coords ? `GPS: https://maps.google.com/?q=${input.coords}` : "",
    input.notes ? `Notes: ${input.notes}` : "",
  ].filter(Boolean);

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: from ?? "Suncrest Requests <onboarding@resend.dev>",
        to: [to],
        subject: `Roadside request: ${service}${input.address || input.coords ? "" : " [NO LOCATION - ask caller]"}`,
        text: lines.join("\n"),
      }),
    });
    if (!res.ok) console.error(`dispatch-email: Resend responded ${res.status}`);
    return res.ok;
  } catch {
    return false;
  }
}
