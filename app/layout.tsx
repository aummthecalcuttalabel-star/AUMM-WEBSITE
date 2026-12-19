import type { Metadata } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-serif",
});

const sans = Jost({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-sans",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://aummlanel.in";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "AUMM | The Calcutta Label",
    template: "%s | AUMM",
  },
  description:
    "AUMM, The Calcutta Label. Co-ord sets, indo-western and festive wear, crafted with heritage embroidery.",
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
      <body>
        <div className="bg-emerald-deep py-2.5 text-center text-[10px] uppercase tracking-luxe text-gold-light">
          Complimentary shipping across India
        </div>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
