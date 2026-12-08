import type { Metadata } from "next";
import { Cormorant_Garamond, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "99th COEP Regatta · Kinetic Exhibition | Est. 1928",
  description:
    "Grand Inauguration Exhibition of the 99th COEP Regatta on 9 December 2026 at COEP Boat Club, Mula River, Pune. India's longest-running college festival since 1928.",
  icons: {
    icon: "/icon.ico",
    shortcut: "/icon.ico",
  },
  openGraph: {
    title: "99th COEP Regatta · Grand Inauguration",
    description:
      "99 Years on the Mula River. Explore the Inauguration Ceremony on 9 December 2026, Heritage Legacy, and Signature Events of COEP Boat Club.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${spaceGrotesk.variable} ${jetbrains.variable}`}
    >
      <body className="min-h-screen bg-[#F4F3EF] text-[#0A0A0A] antialiased">
        {children}
      </body>
    </html>
  );
}
