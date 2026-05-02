import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { CurrencyProvider } from "@/lib/currency-context";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import GoogleAnalytics from "@/components/GoogleAnalytics";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Alsadat Travels & Tours | Premium Luxury Tours in Skardu",
    template: "%s | Alsadat Travels & Tours",
  },
  description:
    "Experience the majestic beauty of Skardu with Alsadat Travels & Tours. Premium luxury tours, world-class transport fleet, and artisanal bakery in the heart of Gilgit-Baltistan.",
  keywords: [
    "Skardu tours",
    "luxury tours Pakistan",
    "Gilgit-Baltistan travel",
    "Skardu transport",
    "Pakistan adventure tours",
    "Karakoram tours",
    "Alsadat Travels",
    "Skardu bakery",
  ],
  authors: [{ name: "Alsadat Travels & Tours" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://alsadattravels.com",
    siteName: "Alsadat Travels & Tours",
    title: "Alsadat Travels & Tours | Premium Luxury Tours in Skardu",
    description:
      "Experience the majestic beauty of Skardu with premium luxury tours, world-class transport, and artisanal bakery.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Alsadat Travels & Tours - Skardu",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Alsadat Travels & Tours | Premium Luxury Tours in Skardu",
    description:
      "Experience the majestic beauty of Skardu with premium luxury tours.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="font-sans min-h-screen flex flex-col">
        <GoogleAnalytics />
        <CurrencyProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <WhatsAppButton />
        </CurrencyProvider>
      </body>
    </html>
  );
}
