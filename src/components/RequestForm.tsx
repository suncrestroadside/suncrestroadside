"use client";

import { useState } from "react";
import { SERVICES } from "@/data/services";
import { validateRequest, type RequestErrors, type RequestInput } from "@/lib/validate";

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
  });
  const [errors, setErrors] = useState<RequestErrors>({});
  const [gpsStatus, setGpsStatus] = useState("");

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

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validateRequest(values);
    setErrors(errs);
    if (Object.keys(errs).length > 0) {
      document.getElementById(`f-${Object.keys(errs)[0]}`)?.focus();
      return;
    }
    // TODO(T5): POST to /api/request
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
        <span className="font-semibold">Where are you?</span>
        <button
          type="button"
          onClick={useGps}
          className="block w-full rounded-lg border-2 border-slate-900 px-4 py-3 font-bold"
        >
          Use my current location
        </button>
        <p role="status" className="text-sm text-slate-700">{gpsStatus}</p>
        <label htmlFor="f-address" className="block text-sm">Or type your location / nearest landmark</label>
        <input {...a11y("address")} autoComplete="street-address" value={values.address} onChange={set("address")} className={field} />
        {err("address")}
      </div>
      <div>
        <label htmlFor="f-notes" className="font-semibold">Anything else we should know? (optional)</label>
        <textarea {...a11y("notes")} rows={3} maxLength={500} value={values.notes} onChange={set("notes")} className={field} />
        {err("notes")}
      </div>
      <button type="submit" className="w-full rounded-lg bg-amber-500 px-6 py-4 text-lg font-bold text-slate-900">
        Request help
      </button>
    </form>
  );
}
