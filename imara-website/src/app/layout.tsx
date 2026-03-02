import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const playfair = Playfair_Display({
  variable: "--font-serif",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "The Imara Project | Empowering Women, Building Futures",
  description:
    "The Imara Project empowers women through innovation, economic growth, and community building. Join us in bridging ideas to impact across Africa and beyond.",
  keywords: [
    "women empowerment",
    "Africa",
    "entrepreneurship",
    "SDG",
    "innovation",
    "community",
  ],
  openGraph: {
    title: "The Imara Project | Empowering Women, Building Futures",
    description:
      "Empowering women through innovation, economic growth, and community building.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${playfair.variable} ${inter.variable} font-sans antialiased`}
      >
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
