import type { Metadata } from "next";
import { Inter, Instrument_Sans } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const instrumentSans = Instrument_Sans({
  variable: "--font-instrument-sans",
  subsets: ["latin"],
  display: "swap",
});

const termina = localFont({
  src: [
    {
      path: "./fonts/Termina-Regular.woff2",
      weight: "400",
      style: "normal",
    },
  ],
  variable: "--font-termina",
  display: "swap",
  fallback: ["Arial", "sans-serif"],
});

export const metadata: Metadata = {
  title: "Guardize",
  description: "Landing Page Guardize",
  manifest: "/manifest.json",
  themeColor: "#0070E1",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body
        className={`${inter.variable} ${instrumentSans.variable} ${termina.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
