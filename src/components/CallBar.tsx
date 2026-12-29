import CallButton from "@/components/CallButton";
import { SITE } from "@/lib/site";

// Phones: a thumb-reach bar fixed to the bottom. Desktop: a slim bar at the top.
export default function CallBar() {
  return (
    <>
      <div className="on-dark sticky top-0 z-30 hidden bg-slate-900 text-white md:block">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-2">
          <p className="text-sm">Roadside help, 24/7</p>
          <CallButton className="min-h-11 py-1 text-base">Call now: {SITE.phone}</CallButton>
        </div>
      </div>
      <div className="on-dark fixed inset-x-0 bottom-0 z-30 bg-slate-900 px-3 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] md:hidden">
        <CallButton className="w-full">Call now: {SITE.phone}</CallButton>
      </div>
    </>
  );
}
