import type { Metadata } from "next";
import PaymentOptions from "@/components/PaymentOptions";
import { SITE, telHref } from "@/lib/site";

export const metadata: Metadata = { title: "Request received" };

export default async function Confirmation({
  searchParams,
}: {
  searchParams: Promise<{ ref?: string | string[]; service?: string | string[] }>;
}) {
  const { ref, service } = await searchParams;
  const slug = Array.isArray(service) ? service[0] : service;
  const callRef = (Array.isArray(ref) ? ref[0] : ref)?.slice(0, 40);

  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-bold text-slate-900">Request received</h1>
      {callRef && <p className="text-lg">Your reference: <strong>{callRef}</strong></p>}
      <p className="text-slate-700">
        Dispatch will contact you shortly and begins once payment is confirmed. Keep your phone nearby and stay safe,
        away from traffic.
      </p>
      <p className="text-slate-700">
        Need us faster?{" "}
        <a href={telHref(SITE.phone)} className="font-bold underline">Call {SITE.phone}</a>
      </p>
      <PaymentOptions slug={slug} />
    </div>
  );
}
