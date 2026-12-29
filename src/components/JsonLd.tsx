import { SERVICES } from "@/data/services";
import { SITE, telHref } from "@/lib/site";

// Structured data for local search. Only facts the owner confirmed: name, phone,
// areas, 24/7 hours and the fixed prices. No address, ratings or reviews.
export default function JsonLd() {
  const url = process.env.NEXT_PUBLIC_SITE_URL ?? "https://suncrestroadside.com";
  const data = {
    "@context": "https://schema.org",
    "@type": "AutomotiveBusiness",
    name: SITE.name,
    url,
    telephone: telHref(SITE.phone).replace("tel:", ""),
    areaServed: ["Lynchburg, VA", "Forest, VA", "Roanoke, VA"].map((name) => ({
      "@type": "City",
      name,
    })),
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday",
      ],
      opens: "00:00",
      closes: "23:59",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Roadside services",
      itemListElement: SERVICES.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.name, description: s.description },
        ...(s.price != null ? { price: String(s.price), priceCurrency: "USD" } : {}),
      })),
    },
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
