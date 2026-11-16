import Link from "next/link";
import { SITE, telHref } from "@/lib/site";
import { SERVICES } from "@/data/services";
import { REVIEWS } from "@/data/reviews";
import ReviewList from "@/components/ReviewList";

export default function Home() {
  return (
    <div className="space-y-8">
      <section className="space-y-4">
        <h1 className="text-3xl font-bold text-slate-900">
          Stranded? We&apos;re on our way.
        </h1>
        <p className="text-lg text-slate-700">
          {SITE.name} provides roadside help 24/7 across our service area.
        </p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <a
            href={telHref(SITE.phone)}
            className="rounded-lg bg-amber-500 px-6 py-4 text-center text-lg font-bold text-slate-900"
          >
            Call {SITE.phone}
          </a>
          <Link
            href="/request"
            className="rounded-lg border-2 border-slate-900 px-6 py-4 text-center text-lg font-bold text-slate-900"
          >
            Request help online
          </Link>
        </div>
      </section>

      <section aria-labelledby="services-heading" className="space-y-3">
        <h2 id="services-heading" className="text-xl font-bold text-slate-900">
          What we do
        </h2>
        <ul className="list-inside list-disc text-slate-700">
          {SERVICES.map((s) => (
            <li key={s.slug}>{s.name}</li>
          ))}
        </ul>
        <Link href="/services" className="inline-block py-2 font-semibold underline">
          See all services
        </Link>
      </section>

      {REVIEWS.length > 0 && (
        <section aria-labelledby="reviews-heading" className="space-y-3">
          <h2 id="reviews-heading" className="text-xl font-bold text-slate-900">
            What customers say
          </h2>
          <ReviewList limit={3} />
          <Link href="/reviews" className="inline-block py-2 font-semibold underline">
            Read all reviews
          </Link>
        </section>
      )}

      <section aria-labelledby="area-heading" className="space-y-2">
        <h2 id="area-heading" className="text-xl font-bold text-slate-900">
          Service area &amp; hours
        </h2>
        <p className="text-slate-700">
          Open 24 hours a day, 7 days a week. Serving {SITE.serviceArea}.
        </p>
      </section>
    </div>
  );
}
