import { SITE, telHref } from "@/lib/site";
import { cashAppLink, findService, formatPrice, squareLinkFor, venmoLink } from "@/lib/payment";

const btn = "block rounded-lg px-6 py-4 text-center text-lg font-bold";

export default function PaymentOptions({ slug }: { slug?: string }) {
  const service = findService(slug);
  const options = [
    { name: "Pay with Square (card)", href: squareLinkFor(service), style: "bg-amber-500 text-slate-900" },
    { name: "Pay with Venmo", href: venmoLink(service), style: "border-2 border-slate-900" },
    { name: "Pay with Cash App", href: cashAppLink(service), style: "border-2 border-slate-900" },
  ].filter((o): o is { name: string; href: string; style: string } => o.href !== null);

  return (
    <section aria-labelledby="pay-heading" className="space-y-3">
      <h2 id="pay-heading" className="text-xl font-bold text-slate-900">Pay to start your service</h2>
      {service && (
        <p className="text-slate-700">
          {service.name}:{" "}
          <strong>{service.price != null ? formatPrice(service.price) : "price confirmed by dispatch"}</strong>{" "}
          (fixed rate)
        </p>
      )}
      <p className="text-sm text-slate-700">
        Payment is taken upfront. Card details are entered on Square, never on this site. For Venmo or
        Cash App, dispatch confirms your payment by hand, so keep your phone nearby.
      </p>
      {options.length > 0 ? (
        <div className="space-y-3">
          {options.map((o) => (
            <a key={o.name} href={o.href} className={`${btn} ${o.style}`}>{o.name}</a>
          ))}
        </div>
      ) : (
        <p className="rounded-lg bg-slate-100 p-4 text-slate-800">
          Online payment isn&apos;t available right now. Please call{" "}
          <a href={telHref(SITE.phone)} className="font-bold underline">{SITE.phone}</a> to pay.
        </p>
      )}
    </section>
  );
}
