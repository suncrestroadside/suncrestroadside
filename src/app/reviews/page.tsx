import type { Metadata } from "next";
import ReviewList from "@/components/ReviewList";
import Stars from "@/components/Stars";
import { REVIEWS } from "@/data/reviews";
import { SITE, telHref } from "@/lib/site";

export const metadata: Metadata = { title: "Customer reviews" };

export default function ReviewsPage() {
  const googleUrl = process.env.NEXT_PUBLIC_GOOGLE_BUSINESS_URL;
  const hasLink = googleUrl?.startsWith("https://");
  const avg = REVIEWS.length
    ? REVIEWS.reduce((n, r) => n + r.rating, 0) / REVIEWS.length
    : 0;

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-slate-900">Customer reviews</h1>
      {hasLink && (
        <a
          href={googleUrl}
          rel="noopener noreferrer"
          className="inline-block rounded-lg bg-amber-500 px-5 py-3 font-bold text-slate-900"
        >
          See and leave a review on Google
        </a>
      )}
      {REVIEWS.length > 0 ? (
        <>
          <p className="flex items-center gap-2 text-lg">
            <Stars rating={Math.round(avg)} />
            <span>
              {avg.toFixed(1)} average from {REVIEWS.length} review{REVIEWS.length === 1 ? "" : "s"}
            </span>
          </p>
          <ReviewList />
        </>
      ) : (
        <p className="text-slate-700">Customer reviews are coming soon.</p>
      )}
      <p>
        <a href={telHref(SITE.phone)} className="font-semibold underline">Need help now? Call {SITE.phone}</a>
      </p>
    </div>
  );
}
