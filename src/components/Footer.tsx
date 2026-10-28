import Link from "next/link";
import { SITE } from "@/lib/site";

export default function Footer() {
  const reviews = process.env.NEXT_PUBLIC_GOOGLE_BUSINESS_URL;
  return (
    <footer className="mt-auto border-t border-slate-200 bg-slate-50">
      <div className="mx-auto flex max-w-3xl flex-wrap justify-between gap-2 px-4 py-6 text-sm text-slate-700">
        <span>© {SITE.name}</span>
        <span className="flex gap-4">
          {reviews?.startsWith("https://") && (
            <a href={reviews} rel="noopener noreferrer">Google reviews</a>
          )}
          <Link href="/pay">Pay</Link>
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
        </span>
      </div>
    </footer>
  );
}
