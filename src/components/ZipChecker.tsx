"use client";

import { useState } from "react";
import ZipMap from "@/components/ZipMap";
import { SERVICE_AREAS } from "@/data/service-area";
import { SITE, telHref } from "@/lib/site";

export default function ZipChecker() {
  const [zip, setZip] = useState("");
  const clean = zip.replace(/\D/g, "").slice(0, 5);
  const area = SERVICE_AREAS.find((a) => a.zips.includes(clean));

  return (
    <div className="space-y-4">
      <div>
        <label htmlFor="zip-check" className="font-semibold text-slate-900">
          Enter your ZIP code to see if we cover you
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
          className="mt-1 block w-full rounded-lg border border-slate-400 px-3 py-3 text-lg"
        />
      </div>

      <div id="zip-result" role="status" aria-live="polite">
        {clean.length === 5 &&
          (area ? (
            <p className="rounded-lg bg-green-100 p-4 font-semibold text-green-900">
              Yes, we serve {clean} ({area.name}). Call us any time, 24/7.
            </p>
          ) : (
            <p className="rounded-lg bg-slate-100 p-4 font-semibold text-slate-900">
              {clean} isn&apos;t in our listed area, but call us and we&apos;ll check.
            </p>
          ))}
      </div>
      {clean.length === 5 && (
        <a
          href={telHref(SITE.phone)}
          className="block rounded-lg bg-amber-500 px-6 py-4 text-center text-lg font-bold text-slate-900 sm:inline-block"
        >
          Call {SITE.phone}
        </a>
      )}

      <div className="space-y-2">
        <p className="text-sm text-slate-700">Or tap your area on the map (colored areas are covered):</p>
        <ZipMap selected={clean} onSelect={setZip} />
        <p className="text-xs text-slate-600">
          Also covered, with no map area (PO box ZIPs): 24505, 24506, 24513, 24514. Maps are approximate.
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
                    className={`min-h-11 rounded-full border px-4 py-2 text-sm font-semibold ${
                      clean === z
                        ? "border-slate-900 bg-slate-900 text-white"
                        : "border-slate-300 bg-white text-slate-800"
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
