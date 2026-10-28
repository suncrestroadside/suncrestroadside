import { SERVICES, type Service } from "@/data/services";

export function findService(slug: string | undefined): Service | undefined {
  return SERVICES.find((s) => s.slug === slug);
}

export const formatPrice = (n: number) => `$${n.toFixed(2).replace(/\.00$/, "")}`;

// Only link to Square-hosted checkout over https.
function safeSquare(raw: string | undefined): string | null {
  if (!raw) return null;
  try {
    const u = new URL(raw);
    const ok =
      u.protocol === "https:" && /(^|\.)square(up|sandbox)?\.(com|site|link)$/.test(u.hostname);
    return ok ? u.toString() : null;
  } catch {
    return null;
  }
}

// Per-service Square link (SQUARE_LINK_TIRE_CHANGE, ...) so each carries its own
// fixed amount. With a service there is no generic fallback (it would charge the
// wrong amount); SQUARE_PAYMENT_LINK_URL is only used when no service is known.
export function squareLinkFor(service?: Service): string | null {
  if (!service) return safeSquare(process.env.SQUARE_PAYMENT_LINK_URL);
  return safeSquare(process.env[`SQUARE_LINK_${service.slug.toUpperCase().replace(/-/g, "_")}`]);
}

const handle = (h: string | undefined) => (h && /^[A-Za-z0-9_.-]{2,40}$/.test(h.replace(/^[@$]/, "")) ? h.replace(/^[@$]/, "") : null);

export function venmoLink(service?: Service): string | null {
  const h = handle(process.env.VENMO_HANDLE);
  if (!h) return null;
  const q = new URLSearchParams({ txn: "pay", note: service ? `Suncrest ${service.name}` : "Suncrest" });
  if (service?.price != null) q.set("amount", String(service.price));
  return `https://venmo.com/u/${h}?${q}`;
}

export function cashAppLink(service?: Service): string | null {
  const h = handle(process.env.CASHAPP_HANDLE);
  if (!h) return null;
  return `https://cash.app/$${h}${service?.price != null ? `/${service.price}` : ""}`;
}
