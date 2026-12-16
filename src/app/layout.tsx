import type { Metadata } from "next";
import CallBar from "@/components/CallBar";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GoogleTag from "@/components/GoogleTag";
import { SITE } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: { default: SITE.name, template: `%s | ${SITE.name}` },
  description: "24/7 roadside help: tire change, battery installation, fuel delivery, lockout and jumpstart.",
};

export default function RootLayout({ children }: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className="h-full antialiased"
    >
      <body className="flex min-h-full flex-col">
        <CallBar />
        <Header />
        <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-6">{children}</main>
        <Footer />
        <GoogleTag />
      </body>
    </html>
  );
}
