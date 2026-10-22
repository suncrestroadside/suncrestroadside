import type { Metadata } from "next";
import { SITE, telHref } from "@/lib/site";

export const metadata: Metadata = { title: "Pay for service" };

// Dynamic so the env var is read at request time, not baked in at build.
export const dynamic = "force-dynamic";

// Only link to Square-hosted checkout over https.
function squareLink(): string | null {
  const raw = process.env.SQUARE_PAYMENT_LINK_URL;
  if (!raw) return null;
  try {
    const u = new URL(raw);
    const ok = u.protocol === "https:" && /(^|\.)square(up|sandbox)?\.(com|site|link)$/.test(u.hostname);
    return ok ? u.toString() : null;
  } catch {
    return null;
  }
}

export default function PayPage() {
  const link = squareLink();
  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-bold text-slate-900">Pay for your service</h1>
      <p className="text-slate-700">
        Payment is taken after your service is complete. Your dispatcher will
        confirm the amount with you. Card details are entered on Square&apos;s
        secure checkout, never on this site.
      </p>
      {link ? (
        <a
          href={link}
          className="inline-block rounded-lg bg-amber-500 px-6 py-4 text-lg font-bold text-slate-900"
        >
          Pay securely with Square
        </a>
      ) : (
        <p className="rounded-lg bg-slate-100 p-4 text-slate-800">
          Online payment isn&apos;t available right now. Please call{" "}
          <a href={telHref(SITE.phone)} className="font-bold underline">{SITE.phone}</a> to pay.
        </p>
      )}
    </div>
  );
}
