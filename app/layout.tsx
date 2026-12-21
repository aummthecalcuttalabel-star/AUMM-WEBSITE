import type { Metadata } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { siteUrl } from "@/lib/site-config";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-serif",
});

const sans = Jost({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "AUMM | The Calcutta Label",
    template: "%s | AUMM",
  },
  description:
    "AUMM, The Calcutta Label. Timeless Indian craftsmanship, designed for the modern woman.",
  openGraph: {
    title: "AUMM | The Calcutta Label",
    description: "A new expression of elegance.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body id="top">
        {/* JS band ho to bhi content dikhe */}
        <noscript>
          <style>{`.reveal{opacity:1!important;transform:none!important}`}</style>
        </noscript>

        <div className="flex items-center justify-center gap-4 bg-emerald-deep px-4 py-2.5 text-center text-[10px] uppercase tracking-luxe text-gold-light">
          <span className="hidden h-px w-14 bg-gold/60 sm:block" />
          <span>Complimentary shipping across India</span>
          <span className="hidden h-px w-14 bg-gold/60 sm:block" />
        </div>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
