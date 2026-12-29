import Link from "next/link";
import Carousel from "@/components/Carousel";
import CallButton from "@/components/CallButton";
import ReviewList from "@/components/ReviewList";
import ZipChecker from "@/components/ZipChecker";
import { realSlides } from "@/data/gallery";
import { REVIEWS } from "@/data/reviews";
import { SERVICES } from "@/data/services";
import { priceLabel } from "@/lib/format";
import { SITE } from "@/lib/site";

const STEPS = [
  "Call us and tell us where you are and what's wrong.",
  "We confirm your price, and you pay by card before we head out.",
  "We come to you.",
];

export default function Home() {
  const slides = realSlides();
  return (
    <div className="space-y-12">
      <section className="on-dark space-y-4 rounded-2xl bg-slate-900 p-6 text-white sm:p-10">
        <p className="text-sm font-bold uppercase tracking-wide text-amber-300">
          Open 24/7 · Lynchburg · Forest · Roanoke
        </p>
        <h1 className="text-3xl font-extrabold leading-tight sm:text-5xl">
          Stuck on the road? Call us. We&apos;ll come to you.
        </h1>
        <p className="text-lg text-slate-200">
          Dead battery, flat tire, locked out or out of gas? Fixed prices, and you hear the price
          before we send anyone.
        </p>
        <CallButton className="w-full sm:w-auto" />
        <p className="text-sm text-slate-300">
          In an emergency or a dangerous spot, call 911 first.
        </p>
      </section>

      {slides.length > 0 && <Carousel slides={slides} />}

      <section aria-labelledby="how-heading" className="space-y-4">
        <h2 id="how-heading" className="text-2xl font-bold text-slate-900 md:text-3xl">
          What happens when you call
        </h2>
        <ol className="grid gap-4 md:grid-cols-3">
          {STEPS.map((t, i) => (
            <li key={t} className="flex gap-4 rounded-xl bg-slate-50 p-5">
              <span
                aria-hidden="true"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-900 text-lg font-bold text-white"
              >
                {i + 1}
              </span>
              <span className="text-lg leading-relaxed text-slate-800">{t}</span>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="services-heading" className="space-y-4">
        <h2 id="services-heading" className="text-2xl font-bold text-slate-900 md:text-3xl">
          How we can help
        </h2>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s) => (
            <li
              key={s.slug}
              className="flex flex-col gap-3 rounded-xl border border-slate-200 border-t-4 border-t-amber-500 p-5"
            >
              <h3 className="text-xl font-bold text-slate-900">{s.name}</h3>
              <p className="text-lg leading-relaxed text-slate-700">{s.description}</p>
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
            </li>
          ))}
        </ul>
        <Link href="/services" className="inline-flex min-h-11 items-center font-semibold underline">
          See all service details
        </Link>
      </section>

      <section aria-labelledby="area-heading" className="space-y-4 rounded-2xl bg-slate-50 p-5 sm:p-8">
        <h2 id="area-heading" className="text-2xl font-bold text-slate-900 md:text-3xl">
          Where we help
        </h2>
        <p className="text-lg text-slate-700">
          Open 24 hours a day, 7 days a week, in {SITE.serviceArea}.
        </p>
        <ZipChecker />
        <p className="text-slate-700">
          Not sure you&apos;re covered? Just call {SITE.phone}. We&apos;ll tell you.
        </p>
      </section>

      {REVIEWS.length > 0 && (
        <section aria-labelledby="reviews-heading" className="space-y-3">
          <h2 id="reviews-heading" className="text-2xl font-bold text-slate-900 md:text-3xl">
            What customers say
          </h2>
          <ReviewList limit={3} />
          <Link href="/reviews" className="inline-flex min-h-11 items-center font-semibold underline">
            Read all reviews
          </Link>
        </section>
      )}

      <section className="on-dark space-y-3 rounded-2xl bg-slate-900 p-6 text-center text-white sm:p-10">
        <h2 className="text-2xl font-extrabold sm:text-3xl">Still stuck? Call now.</h2>
        <p className="text-slate-200">Our phone line is open 24/7.</p>
        <CallButton className="w-full sm:w-auto" />
      </section>
    </div>
  );
}
