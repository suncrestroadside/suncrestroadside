"use client";

import { useState } from "react";
import Script from "next/script";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { SERVICES } from "@/data/services";
import { validateRequest, type RequestErrors, type RequestInput } from "@/lib/validate";

declare global {
  interface Window {
    turnstile?: { reset: () => void };
  }
}

const field =
  "mt-1 block w-full rounded-lg border border-slate-400 px-3 py-3 text-base";

export default function RequestForm({ initialService }: { initialService: string }) {
  const [values, setValues] = useState<RequestInput>({
    name: "",
    phone: "",
    service: initialService,
    vehicle: "",
    address: "",
    coords: "",
    notes: "",
    consent: false,
  });
  const [errors, setErrors] = useState<RequestErrors>({});
  const [gpsStatus, setGpsStatus] = useState("");
  const [status, setStatus] = useState<"idle" | "sending">("idle");
  const [formError, setFormError] = useState("");
  const router = useRouter();
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

  const set = (k: keyof RequestInput) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      setValues((v) => ({ ...v, [k]: e.target.value }));

  function useGps() {
    if (!navigator.geolocation) {
      setGpsStatus("Location isn't available on this device. Please type where you are.");
      return;
    }
    setGpsStatus("Finding your location…");
    navigator.geolocation.getCurrentPosition(
      (p) => {
        setValues((v) => ({
          ...v,
          coords: `${p.coords.latitude.toFixed(5)},${p.coords.longitude.toFixed(5)}`,
        }));
        setGpsStatus("Location shared. You can add a landmark below to help us find you.");
      },
      () => setGpsStatus("Couldn't get your location. Please type where you are."),
      { enableHighAccuracy: true, timeout: 10000 },
    );
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const errs = validateRequest(values);
    setErrors(errs);
    if (Object.keys(errs).length > 0) {
      document.getElementById(`f-${Object.keys(errs)[0]}`)?.focus();
      return;
    }
    const data = new FormData(e.currentTarget);
    setStatus("sending");
    setFormError("");
    try {
      const res = await fetch("/api/request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          website: data.get("website"),
          turnstileToken: data.get("cf-turnstile-response"),
        }),
      });
      const json = await res.json();
      if (res.ok) {
        router.push(
          `/request/confirmation?service=${encodeURIComponent(values.service)}` +
            (json.ref ? `&ref=${encodeURIComponent(json.ref)}` : ""),
        );
        return;
      }
      window.turnstile?.reset(); // tokens are single-use
      if (json.errors) setErrors(json.errors);
      setFormError(json.error ?? "Please check the form and try again.");
    } catch {
      window.turnstile?.reset();
      setFormError("Couldn't send your request. Please call us instead.");
    }
    setStatus("idle");
  }

  const err = (k: keyof RequestInput) =>
    errors[k] ? (
      <p id={`e-${k}`} role="alert" className="mt-1 text-sm font-medium text-red-700">
        {errors[k]}
      </p>
    ) : null;
  const a11y = (k: keyof RequestInput) => ({
    id: `f-${k}`,
    "aria-invalid": errors[k] ? true : undefined,
    "aria-describedby": errors[k] ? `e-${k}` : undefined,
  });

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      {siteKey && (
        <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js" strategy="afterInteractive" />
      )}
      <div className="hidden" aria-hidden="true">
        <label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>
      <div>
        <label htmlFor="f-service" className="font-semibold">Service needed</label>
        <select {...a11y("service")} value={values.service} onChange={set("service")} className={field}>
          <option value="">Select a service…</option>
          {SERVICES.map((s) => (
            <option key={s.slug} value={s.slug}>{s.name}</option>
          ))}
        </select>
        {err("service")}
      </div>
      <div>
        <label htmlFor="f-name" className="font-semibold">Your name</label>
        <input {...a11y("name")} autoComplete="name" value={values.name} onChange={set("name")} className={field} />
        {err("name")}
      </div>
      <div>
        <label htmlFor="f-phone" className="font-semibold">Phone number</label>
        <input {...a11y("phone")} type="tel" autoComplete="tel" inputMode="tel" value={values.phone} onChange={set("phone")} className={field} />
        {err("phone")}
      </div>
      <div>
        <label htmlFor="f-vehicle" className="font-semibold">Vehicle (year, make, model)</label>
        <input {...a11y("vehicle")} value={values.vehicle} onChange={set("vehicle")} className={field} />
        {err("vehicle")}
      </div>
      <div className="space-y-2">
        <span className="font-semibold">Where are you? (optional)</span>
        <button
          type="button"
          onClick={useGps}
          className="block w-full rounded-lg border-2 border-slate-900 px-4 py-3 font-bold"
        >
          Use my current location
        </button>
        <p role="status" className="text-sm text-slate-700">{gpsStatus}</p>
        <label htmlFor="f-address" className="block text-sm">Or type your location / nearest landmark (you can also confirm it in our text)</label>
        <input {...a11y("address")} autoComplete="street-address" value={values.address} onChange={set("address")} className={field} />
        {err("address")}
      </div>
      <div>
        <label htmlFor="f-notes" className="font-semibold">Anything else we should know? (optional)</label>
        <textarea {...a11y("notes")} rows={3} maxLength={500} value={values.notes} onChange={set("notes")} className={field} />
        {err("notes")}
      </div>
      <div>
        <label className="flex items-start gap-3 text-sm text-slate-800">
          <input
            id="f-consent"
            type="checkbox"
            checked={values.consent}
            onChange={(e) => setValues((v) => ({ ...v, consent: e.target.checked }))}
            aria-invalid={errors.consent ? true : undefined}
            aria-describedby={errors.consent ? "e-consent" : undefined}
            className="mt-1 h-6 w-6 shrink-0"
          />
          <span>
            I agree to the <Link href="/terms" className="underline">Terms</Link> and{" "}
            <Link href="/privacy" className="underline">Privacy Policy</Link>, and consent to
            text messages about my request (message and data rates may apply; reply STOP to opt out).
          </span>
        </label>
        {err("consent")}
      </div>
      {siteKey && <div className="cf-turnstile" data-sitekey={siteKey} />}
      {formError && (
        <p role="alert" className="font-medium text-red-700">{formError}</p>
      )}
      <button
        type="submit"
        disabled={status === "sending"}
        className="w-full rounded-lg bg-amber-500 px-6 py-4 text-lg font-bold text-slate-900 disabled:opacity-60"
      >
        {status === "sending" ? "Sending…" : "Request help"}
      </button>
    </form>
  );
}
