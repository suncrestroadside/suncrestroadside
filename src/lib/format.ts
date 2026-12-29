import type { Service } from "@/data/services";

export const formatPrice = (n: number) => `$${n.toFixed(2).replace(/\.00$/, "")}`;

export const priceLabel = (s: Service) =>
  s.price != null ? formatPrice(s.price) : (s.priceNote ?? "Price confirmed on the call");

// A service photo is shown only once a real (non-placeholder) image is set.
export const hasPhoto = (src: string) => !src.includes("placeholder");
