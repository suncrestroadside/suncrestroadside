import type { Metadata } from "next";
import { SITE } from "@/lib/site";

export const metadata: Metadata = { title: "Terms of Service" };

export default function Terms() {
  return (
    <article className="max-w-3xl space-y-4 text-slate-800">
      <h1 className="text-3xl font-bold text-slate-900">Terms of Service</h1>
      <p className="text-sm">
        Draft template. Have it reviewed by a qualified professional before launch.
      </p>
      <h2 className="text-xl font-bold">Service</h2>
      <p>
        {SITE.name} provides roadside assistance. Calling us
        is not a guarantee of service or of an arrival time. Response times
        depend on availability, distance and conditions. In an emergency, call
        911.
      </p>
      <h2 className="text-xl font-bold">Pricing and payment</h2>
      <p>
        Services are charged at the fixed rate shown on our website, or, where
        noted (for example battery installation), at the price confirmed by our
        dispatcher. Payment is made upfront by card through Square before
        dispatch, arranged by phone.
      </p>
      <h2 className="text-xl font-bold">Your responsibilities</h2>
      <p>
        You confirm the information you give us is accurate, that you are the
        owner or authorized to request service for the vehicle, and that you
        are in a safe location.
      </p>
      <h2 className="text-xl font-bold">Limitation of liability</h2>
      <p>
        To the extent permitted by law, we are not liable for indirect or
        consequential losses arising from use of this website or delays in
        service.
      </p>
      <h2 className="text-xl font-bold">Contact</h2>
      <p>{SITE.name}, {SITE.phone}</p>
    </article>
  );
}
