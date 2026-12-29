import type { Metadata } from "next";
import Image from "next/image";
import CallButton from "@/components/CallButton";
import { SERVICES } from "@/data/services";
import { hasPhoto, priceLabel } from "@/lib/format";

export const metadata: Metadata = {
  title: "Roadside services and prices",
  description:
    "Tire change, tire plug, jump-start, lockout, fuel delivery and battery installation in Lynchburg, Forest and Roanoke VA. Fixed prices from $75. Open 24/7.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-slate-900 md:text-4xl">Our services</h1>
      <p className="max-w-2xl text-lg text-slate-700">
        Simple, fixed prices. You&apos;ll hear the price on the phone before we send anyone, and you
        pay by card before we head out.
      </p>
      <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map((s) => (
          <li
            key={s.slug}
            className="flex flex-col overflow-hidden rounded-xl border border-slate-200 border-t-4 border-t-amber-500"
          >
            {hasPhoto(s.image) && (
              <Image
                src={s.image}
                alt={s.imageAlt}
                width={400}
                height={240}
                className="h-auto w-full"
              />
            )}
            <div className="flex flex-1 flex-col gap-3 p-5">
              <h2 className="text-xl font-bold text-slate-900">{s.name}</h2>
              <p className="text-lg leading-relaxed text-slate-700">{s.description}</p>
              {s.brand && (
                <p className="text-sm font-semibold text-slate-700">Uses {s.brand.name} batteries</p>
              )}
              <p
                className={
                  s.price != null
                    ? "text-3xl font-extrabold text-slate-900"
                    : "text-base font-semibold text-slate-900"
                }
              >
                {priceLabel(s)}
              </p>
              <CallButton
                ariaLabel={`Call now about ${s.name.toLowerCase()}`}
                className="mt-auto w-full"
              >
                Call now
              </CallButton>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
