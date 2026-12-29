import type { Metadata, Viewport } from "next";
import CallBar from "@/components/CallBar";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GoogleTag from "@/components/GoogleTag";
import JsonLd from "@/components/JsonLd";
import { SITE } from "@/lib/site";
import "./globals.css";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://suncrestroadside.com";
const DESCRIPTION = `Tire change, tire plug, jump-start, lockout, fuel delivery and battery installation. Fixed prices from $75. Call ${SITE.phone}, open 24/7.`;
const TITLE = "24/7 Roadside Assistance in Lynchburg, Forest & Roanoke VA";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: `${TITLE} | ${SITE.name}`, template: `%s | ${SITE.name}` },
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: SITE.name,
    locale: "en_US",
    title: `${TITLE} | ${SITE.name}`,
    description: DESCRIPTION,
    url: "/",
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

export const viewport: Viewport = { themeColor: "#0f172a" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="flex min-h-full flex-col">
        <CallBar />
        <Header />
        <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-6 md:py-10">{children}</main>
        <Footer />
        <GoogleTag />
        <JsonLd />
      </body>
    </html>
  );
}
