import Link from "next/link";
import { SITE, telHref } from "@/lib/site";

export default function Header() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-3xl flex-wrap items-center justify-between gap-2 px-4 py-3">
        <Link href="/" className="text-lg font-bold text-slate-900">
          {SITE.name}
        </Link>
        <nav aria-label="Main" className="flex items-center gap-4 text-sm font-medium">
          <Link href="/services" className="py-2">Services</Link>
          <Link href="/reviews" className="py-2">Reviews</Link>
          <Link href="/request" className="py-2">Request help</Link>
          <a
            href={telHref(SITE.phone)}
            className="rounded-lg bg-amber-500 px-4 py-3 font-bold text-slate-900"
          >
            Call {SITE.phone}
          </a>
        </nav>
      </div>
    </header>
  );
}
