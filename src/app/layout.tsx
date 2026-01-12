import type { Metadata } from "next";
import { Outfit, Playfair_Display } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Mobile & In-Home Massage Cedar Rapids, IA | Professional Massage Therapy",
  description: "Professional mobile massage therapy in Cedar Rapids, Iowa. We bring relaxation to you! Swedish, deep tissue, sports, and couples massage. Licensed & insured therapists serving Marion, Hiawatha, and Robins.",
  keywords: "mobile massage Cedar Rapids, in-home massage Cedar Rapids, massage therapy Iowa, couples massage Cedar Rapids, deep tissue massage, sports massage",
  openGraph: {
    title: "Mobile & In-Home Massage Cedar Rapids, IA",
    description: "Professional massage therapy delivered to your door. Swedish, deep tissue, sports, and couples massage.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${outfit.variable} ${playfair.variable} antialiased`}>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
