import Link from "next/link";
import { SITE, telHref } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-slate-200 bg-slate-50 pb-24 md:pb-0">
      <div className="mx-auto max-w-5xl space-y-3 px-4 py-6 text-sm text-slate-700">
        <p className="font-semibold text-slate-900">
          In an emergency or a dangerous spot, call 911 first.
        </p>
        <p>
          {SITE.name} · {SITE.serviceArea} · Open 24/7 ·{" "}
          <a href={telHref(SITE.phone)} className="font-semibold underline">
            Call {SITE.phone}
          </a>
        </p>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-5">
          <Link href="/services" className="inline-flex min-h-11 items-center">Services</Link>
          <Link href="/reviews" className="inline-flex min-h-11 items-center">Reviews</Link>
          <Link href="/privacy" className="inline-flex min-h-11 items-center">Privacy</Link>
          <Link href="/terms" className="inline-flex min-h-11 items-center">Terms</Link>
        </nav>
      </div>
    </footer>
  );
}
