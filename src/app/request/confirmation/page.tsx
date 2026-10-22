import Link from "next/link";
import type { Metadata } from "next";
import { SITE, telHref } from "@/lib/site";

export const metadata: Metadata = { title: "Request received" };

export default async function Confirmation({
  searchParams,
}: {
  searchParams: Promise<{ ref?: string | string[] }>;
}) {
  const { ref } = await searchParams;
  const callRef = (Array.isArray(ref) ? ref[0] : ref)?.slice(0, 40);

  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-bold text-slate-900">Request received</h1>
      {callRef && <p className="text-lg">Your reference: <strong>{callRef}</strong></p>}
      <p className="text-slate-700">
        Dispatch will contact you shortly. Keep your phone nearby and stay safe,
        away from traffic.
      </p>
      <p className="text-slate-700">
        Need us faster?{" "}
        <a href={telHref(SITE.phone)} className="font-bold underline">Call {SITE.phone}</a>
      </p>
      <p className="text-slate-700">
        Payment is taken after service. <Link href="/pay" className="font-bold underline">Pay online</Link> once you&apos;re done.
      </p>
    </div>
  );
}
