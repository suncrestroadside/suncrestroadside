import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SERVICES } from "@/data/services";
import { formatPrice } from "@/lib/payment";

export const metadata: Metadata = { title: "Services" };

export default function ServicesPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-slate-900">Our services</h1>
      <p className="text-slate-700">
        Fixed rates, paid securely by card upfront. Pick a service below to start your request.
      </p>
      <ul className="space-y-6">
        {SERVICES.map((s) => (
          <li key={s.slug} className="overflow-hidden rounded-xl border border-slate-200">
            <Image
              src={s.image}
              alt={s.imageAlt}
              width={400}
              height={240}
              className="h-auto w-full"
            />
            <div className="space-y-3 p-4">
              <h2 className="text-xl font-bold text-slate-900">{s.name}</h2>
              <p className="text-slate-700">{s.description}</p>
              <p className="font-bold text-slate-900">
                {s.price != null ? formatPrice(s.price) : (s.priceNote ?? "Price confirmed by dispatch")}
              </p>
              {s.brand && (
                <Image
                  src={s.brand.logo}
                  alt={`${s.brand.name} logo`}
                  width={120}
                  height={40}
                />
              )}
              <Link
                href={`/request?service=${s.slug}`}
                className="inline-block rounded-lg bg-amber-500 px-5 py-3 font-bold text-slate-900"
              >
                Request {s.name.toLowerCase()}
              </Link>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
