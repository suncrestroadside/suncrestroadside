import type { Metadata } from "next";
import PaymentOptions from "@/components/PaymentOptions";

export const metadata: Metadata = { title: "Pay for service" };

// Dynamic so payment env vars are read at request time, not baked in at build.
export const dynamic = "force-dynamic";

export default async function PayPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string | string[] }>;
}) {
  const { service } = await searchParams;
  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-bold text-slate-900">Pay for your service</h1>
      <PaymentOptions slug={Array.isArray(service) ? service[0] : service} />
    </div>
  );
}
