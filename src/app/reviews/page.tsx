import type { Metadata } from "next";
import CallButton from "@/components/CallButton";
import ReviewList from "@/components/ReviewList";
import Stars from "@/components/Stars";
import { REVIEWS } from "@/data/reviews";

export const metadata: Metadata = {
  title: "Customer reviews",
  description: "Customer reviews for Suncrest Roadside Services in Lynchburg, Forest and Roanoke VA.",
  alternates: { canonical: "/reviews" },
};

export default function ReviewsPage() {
  const googleUrl = process.env.NEXT_PUBLIC_GOOGLE_BUSINESS_URL;
  const hasLink = googleUrl?.startsWith("https://");
  const avg = REVIEWS.length
    ? REVIEWS.reduce((n, r) => n + r.rating, 0) / REVIEWS.length
    : 0;

  return (
    <div className="max-w-3xl space-y-6">
      <h1 className="text-3xl font-bold text-slate-900 md:text-4xl">Customer reviews</h1>
      {hasLink && (
        <a
          href={googleUrl}
          rel="noopener noreferrer"
          className="inline-flex min-h-12 items-center rounded-xl border-2 border-slate-900 px-5 py-3 font-bold text-slate-900"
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
        <p className="text-lg text-slate-700">
          No reviews are posted on this site yet. Call us any time, 24/7.
        </p>
      )}
      <CallButton />
    </div>
  );
}
