import { SITE, telHref } from "@/lib/site";

// The one call-to-action style used everywhere. Amber is reserved for calling.
export default function CallButton({
  children,
  ariaLabel,
  className = "",
}: {
  children?: React.ReactNode;
  ariaLabel?: string;
  className?: string;
}) {
  return (
    <a
      href={telHref(SITE.phone)}
      aria-label={ariaLabel}
      className={`inline-flex min-h-14 items-center justify-center rounded-xl border-2 border-amber-700 bg-amber-500 px-6 py-3 text-center text-lg font-extrabold text-slate-900 transition hover:bg-amber-400 active:translate-y-px active:bg-amber-600 ${className}`}
    >
      {children ?? `Call now: ${SITE.phone}`}
    </a>
  );
}
