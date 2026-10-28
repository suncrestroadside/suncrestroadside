import { SERVICES } from "@/data/services";

export type RequestInput = {
  name: string;
  phone: string;
  service: string;
  vehicle: string;
  address: string;
  coords: string; // "lat,lng" from the GPS button, or ""
  notes: string;
  consent: boolean; // agreed to terms + SMS
};

export type RequestErrors = Partial<Record<keyof RequestInput, string>>;

export function validateRequest(v: RequestInput): RequestErrors {
  const e: RequestErrors = {};
  if (v.name.trim().length < 2 || v.name.length > 100) e.name = "Enter your name.";
  if (v.phone.length > 30 || v.phone.replace(/\D/g, "").length < 10) e.phone = "Enter a 10-digit phone number.";
  if (!SERVICES.some((s) => s.slug === v.service)) e.service = "Choose a service.";
  if (v.vehicle.trim().length < 3 || v.vehicle.length > 100) e.vehicle = "Enter year, make and model (e.g. 2018 Honda Civic).";
  if (v.address.length > 200) {
    e.address = "Keep the location under 200 characters.";
  } else if (!v.coords && v.address.trim().length < 5) {
    e.address = "Share your location or type where you are (street, city, nearest cross street).";
  }
  if (v.coords && !/^-?\d{1,3}\.\d+,-?\d{1,3}\.\d+$/.test(v.coords)) {
    e.coords = "Invalid location.";
  }
  if (!v.consent) e.consent = "Please agree to continue.";
  if (v.notes.length > 500) e.notes = "Keep notes under 500 characters.";
  return e;
}
