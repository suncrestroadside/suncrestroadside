import type { Metadata } from "next";
import { SITE } from "@/lib/site";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function Privacy() {
  return (
    <article className="space-y-4 text-slate-800">
      <h1 className="text-3xl font-bold text-slate-900">Privacy Policy</h1>
      <p className="text-sm">
        Draft template. Have it reviewed by a qualified professional before launch.
      </p>
      <h2 className="text-xl font-bold">What we collect</h2>
      <p>
        When you request service we collect your name, phone number, vehicle
        details, your location (GPS coordinates if you choose to share them, or
        the address you type) and any notes you add.
      </p>
      <h2 className="text-xl font-bold">How we use it</h2>
      <p>
        We use this information only to dispatch and complete your roadside
        service, to contact you about your request, and to process payment.
        Your location is used only for that request. We do not sell your
        information.
      </p>
      <h2 className="text-xl font-bold">Who we share it with</h2>
      <p>
        Service providers that help us run the service: our dispatch software
        (Towbook), email delivery, bot protection (Cloudflare Turnstile) and
        payment processing (Square). Card details are entered on Square and are
        never seen or stored by this site.
      </p>
      <h2 className="text-xl font-bold">Text messages</h2>
      <p>
        If you submit a request you agree to receive text messages about it,
        such as a link to share your location. Message and data rates may
        apply. Reply STOP to opt out.
      </p>
      <h2 className="text-xl font-bold">Retention and your choices</h2>
      <p>
        Request details are kept in our dispatch system for as long as needed
        for business and legal purposes. To ask us to correct or delete your
        information, contact us at {SITE.phone}.
      </p>
      <h2 className="text-xl font-bold">Contact</h2>
      <p>{SITE.name}, {SITE.phone}</p>
    </article>
  );
}
