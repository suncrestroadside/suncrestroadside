import Link from "next/link";
import Carousel from "@/components/Carousel";
import ReviewList from "@/components/ReviewList";
import { GALLERY } from "@/data/gallery";
import { REVIEWS } from "@/data/reviews";
import { SERVICES } from "@/data/services";
import { formatPrice } from "@/lib/payment";
import { SITE, telHref } from "@/lib/site";

export default function Home() {
  return (
    <div className="space-y-10">
      <Carousel slides={GALLERY} />

      <Link
        href="/reviews"
        className="inline-block rounded-lg bg-slate-200 px-5 py-3 font-semibold text-slate-900"
      >
        See our customer reviews
      </Link>

      <section className="space-y-4 rounded-xl bg-slate-50 p-6 text-center">
        <p className="text-sm font-bold uppercase tracking-wide text-amber-700">
          {SITE.name}
        </p>
        <h1 className="text-3xl font-bold text-slate-900">
          24/7 Roadside Assistance, Serving {SITE.serviceArea}
        </h1>
        <p className="text-lg text-slate-700">
          Dead battery, flat tire, locked out or out of gas? We come to you with fixed,
          upfront prices.
        </p>
        <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
          <a
            href={telHref(SITE.phone)}
            className="rounded-lg bg-amber-500 px-6 py-4 text-lg font-bold text-slate-900"
          >
            Call now: {SITE.phone}
          </a>
          <Link
            href="/request"
            className="rounded-lg border-2 border-slate-900 px-6 py-4 text-lg font-bold text-slate-900"
          >
            Request help online
          </Link>
        </div>
      </section>

      <section aria-labelledby="services-heading" className="space-y-4">
        <h2 id="services-heading" className="text-2xl font-bold text-slate-900">
          Our roadside services
        </h2>
        <ul className="grid gap-4 sm:grid-cols-2">
          {SERVICES.map((s) => (
            <li key={s.slug} className="flex flex-col gap-2 rounded-xl border border-slate-200 p-4">
              <h3 className="text-lg font-bold text-slate-900">{s.name}</h3>
              <p className="text-slate-700">{s.description}</p>
              <p className="font-bold text-slate-900">
                {s.price != null ? formatPrice(s.price) : (s.priceNote ?? "Price confirmed by dispatch")}
              </p>
              <Link
                href={`/request?service=${s.slug}`}
                className="mt-auto inline-block py-2 font-semibold underline"
              >
                Request {s.name.toLowerCase()}
              </Link>
            </li>
          ))}
        </ul>
        <Link href="/services" className="inline-block py-2 font-semibold underline">
          See all service details
        </Link>
      </section>

      {REVIEWS.length > 0 && (
        <section aria-labelledby="reviews-heading" className="space-y-3">
          <h2 id="reviews-heading" className="text-2xl font-bold text-slate-900">
            What customers say
          </h2>
          <ReviewList limit={3} />
          <Link href="/reviews" className="inline-block py-2 font-semibold underline">
            Read all reviews
          </Link>
        </section>
      )}
    </div>
  );
}
