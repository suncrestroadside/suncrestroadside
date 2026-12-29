import type { Metadata } from "next";
import { SITE } from "@/lib/site";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function Privacy() {
  return (
    <article className="max-w-3xl space-y-4 text-slate-800">
      <h1 className="text-3xl font-bold text-slate-900">Privacy Policy</h1>
      <p className="text-sm">
        Draft template. Have it reviewed by a qualified professional before launch.
      </p>
      <h2 className="text-xl font-bold">This website</h2>
      <p>
        This site does not collect personal information through forms. To request
        service, you call us at {SITE.phone}.
      </p>
      <h2 className="text-xl font-bold">Phone calls and service</h2>
      <p>
        When you call, we collect the details needed to help you, such as your
        name, phone number, vehicle and location, and we use them only to dispatch
        and complete your service, to contact you about it, and to process
        payment. We do not sell your information. Payments are processed by
        Square; card details are never stored by this website.
      </p>
      <h2 className="text-xl font-bold">Analytics</h2>
      <p>
        If enabled, we use Google Analytics to understand how people use the site.
        It uses cookies or similar technology and collects usage data such as
        pages viewed, device type and an approximate location derived from your
        IP address.
      </p>
      <h2 className="text-xl font-bold">Your choices</h2>
      <p>To ask us to correct or delete information we hold, call {SITE.phone}.</p>
      <h2 className="text-xl font-bold">Contact</h2>
      <p>{SITE.name}, {SITE.phone}</p>
    </article>
  );
}
