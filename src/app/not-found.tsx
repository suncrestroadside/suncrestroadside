import CallButton from "@/components/CallButton";

export default function NotFound() {
  return (
    <div className="max-w-xl space-y-4">
      <h1 className="text-3xl font-bold text-slate-900">We can&apos;t find that page</h1>
      <p className="text-lg text-slate-700">
        If you need roadside help right now, just call. We&apos;re open 24/7.
      </p>
      <CallButton />
    </div>
  );
}
