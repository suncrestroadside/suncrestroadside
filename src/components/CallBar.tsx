import { SITE, telHref } from "@/lib/site";

export default function CallBar() {
  return (
    <div className="sticky top-0 z-20 bg-slate-900 text-white">
      <div className="mx-auto flex max-w-3xl flex-wrap items-center justify-center gap-x-4 gap-y-2 px-4 py-2 text-center">
        <p className="text-sm">{SITE.name}: roadside help 24/7</p>
        <a
          href={telHref(SITE.phone)}
          className="rounded-lg bg-amber-500 px-5 py-2 font-bold text-slate-900"
        >
          Call now: {SITE.phone}
        </a>
      </div>
    </div>
  );
}
