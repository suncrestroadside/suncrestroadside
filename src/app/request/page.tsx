import type { Metadata } from "next";
import RequestForm from "@/components/RequestForm";
import { SERVICES } from "@/data/services";
import { SITE, telHref } from "@/lib/site";

export const metadata: Metadata = { title: "Request help" };

export default async function RequestPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string | string[] }>;
}) {
  const { service } = await searchParams;
  const slug = Array.isArray(service) ? service[0] : service;
  const initialService = SERVICES.some((s) => s.slug === slug) ? slug! : "";

  return (
    <div className="space-y-5">
      <h1 className="text-3xl font-bold text-slate-900">Request roadside help</h1>
      <p className="text-slate-700">
        In a hurry? <a href={telHref(SITE.phone)} className="font-bold underline">Call {SITE.phone}</a>.
      </p>
      <RequestForm initialService={initialService} />
    </div>
  );
}
