import { findService, formatPrice } from "@/lib/payment";

export default function NextSteps({ slug }: { slug?: string }) {
  const service = findService(slug);
  return (
    <section aria-labelledby="next-heading" className="space-y-3">
      <h2 id="next-heading" className="text-xl font-bold text-slate-900">What happens next</h2>
      {service && (
        <p className="text-slate-700">
          {service.name}:{" "}
          <strong>
            {service.price != null
              ? `${formatPrice(service.price)} (fixed rate)`
              : (service.priceNote ?? "price confirmed by dispatch")}
          </strong>
        </p>
      )}
      <ol className="list-inside list-decimal space-y-1 text-slate-700">
        <li>Dispatch will contact you shortly to confirm your request.</li>
        <li>You&apos;ll be sent a secure link to confirm your location and pay by card through Square.</li>
        <li>Your service is dispatched once payment is made.</li>
      </ol>
      <p className="text-sm text-slate-700">Card details are entered on Square, never on this site.</p>
    </section>
  );
}
