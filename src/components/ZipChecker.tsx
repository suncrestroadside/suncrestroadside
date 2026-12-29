"use client";

import { useState } from "react";
import ZipMap from "@/components/ZipMap";
import { SERVICE_AREAS } from "@/data/service-area";
import CallButton from "@/components/CallButton";

export default function ZipChecker() {
  const [zip, setZip] = useState("");
  const clean = zip.replace(/\D/g, "").slice(0, 5);
  const area = SERVICE_AREAS.find((a) => a.zips.includes(clean));

  return (
    <div className="space-y-4">
      <div>
        <label htmlFor="zip-check" className="font-semibold text-slate-900">
          Where are you stuck? Enter your ZIP code.
        </label>
        <input
          id="zip-check"
          inputMode="numeric"
          autoComplete="postal-code"
          maxLength={5}
          placeholder="e.g. 24501"
          value={zip}
          onChange={(e) => setZip(e.target.value)}
          aria-describedby="zip-result"
          className="mt-1 block w-full rounded-lg border-2 border-slate-500 px-3 py-3 text-lg placeholder:text-slate-500 focus:border-slate-900"
        />
      </div>

      <div id="zip-result" role="status" aria-live="polite">
        {clean.length === 5 &&
          (area ? (
            <p className="rounded-lg bg-green-100 p-4 font-semibold text-green-900">
              <span aria-hidden="true">✓ </span>Good news, we cover {clean} ({area.name}). Call us now, we&apos;re open 24/7.
            </p>
          ) : (
            <p className="rounded-lg bg-slate-100 p-4 font-semibold text-slate-900">
              <span aria-hidden="true">⚠ </span>We don&apos;t list {clean} as a regular area. Call us and we&apos;ll confirm.
            </p>
          ))}
      </div>
      {clean.length === 5 && <CallButton className="w-full sm:w-auto" />}

      <div className="space-y-2">
        <p className="text-sm text-slate-700">Or tap your area on the map. Green areas are covered.</p>
        <ZipMap selected={clean} onSelect={setZip} />
        <p className="text-sm text-slate-700">
          These PO-box ZIPs are covered too but don&apos;t show on the map: 24505, 24506, 24513, 24514. Maps are approximate.
        </p>
      </div>

      <div className="space-y-3">
        {SERVICE_AREAS.map((a) => (
          <div key={a.name}>
            <h3 className="font-bold text-slate-900">{a.name}</h3>
            <ul className="mt-1 flex flex-wrap gap-2">
              {a.zips.map((z) => (
                <li key={z}>
                  <button
                    type="button"
                    onClick={() => setZip(z)}
                    aria-label={`Check ZIP ${z}`}
                    aria-pressed={clean === z}
                    className={`min-h-11 rounded-full border-2 px-4 py-2 text-sm font-semibold ${
                      clean === z
                        ? "border-slate-900 bg-slate-900 text-white"
                        : "border-slate-300 bg-white text-slate-800 hover:border-slate-900"
                    }`}
                  >
                    {z}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
