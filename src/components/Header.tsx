import Link from "next/link";
import { SITE } from "@/lib/site";

export default function Header() {
  return (
    <header className="border-b-4 border-amber-500 bg-white">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-2 px-4 py-2">
        <Link href="/" className="py-2 text-base font-extrabold text-slate-900 sm:text-lg">
          {SITE.name}
        </Link>
        <nav aria-label="Main" className="flex items-center text-sm font-semibold text-slate-900">
          <Link href="/services" className="inline-flex min-h-11 items-center px-3 hover:underline">
            Services
          </Link>
          <Link href="/reviews" className="inline-flex min-h-11 items-center px-3 hover:underline">
            Reviews
          </Link>
        </nav>
      </div>
    </header>
  );
}
