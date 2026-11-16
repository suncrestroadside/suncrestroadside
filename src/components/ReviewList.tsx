import Stars from "@/components/Stars";
import { REVIEWS } from "@/data/reviews";

export default function ReviewList({ limit }: { limit?: number }) {
  const reviews = limit ? REVIEWS.slice(0, limit) : REVIEWS;
  if (reviews.length === 0) return null;
  return (
    <ul className="space-y-4">
      {reviews.map((r, i) => (
        <li key={i} className="rounded-xl border border-slate-200 p-4">
          <Stars rating={r.rating} />
          <p className="mt-2 text-slate-800">{r.text}</p>
          <p className="mt-2 text-sm text-slate-600">
            {r.name} · {r.source === "Direct" ? "Direct review" : `Posted on ${r.source}`}
            {r.date ? ` · ${r.date}` : ""}
          </p>
        </li>
      ))}
    </ul>
  );
}
