import type { Metadata } from "next";
import localFont from "next/font/local";
import { Big_Shoulders, Instrument_Serif, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import MotionProvider from "@/components/MotionProvider";
import FilmGrainOverlay from "@/components/FilmGrainOverlay";
import CustomCursor from "@/components/CustomCursor";

const clashDisplay = localFont({
  src: [
    { path: "./fonts/ClashDisplay-Medium.woff2", weight: "500", style: "normal" },
    { path: "./fonts/ClashDisplay-Semibold.woff2", weight: "600", style: "normal" },
    { path: "./fonts/ClashDisplay-Bold.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-clash",
  display: "swap",
});

const cabinetGrotesk = localFont({
  src: [
    { path: "./fonts/CabinetGrotesk-Regular.woff2", weight: "400", style: "normal" },
    { path: "./fonts/CabinetGrotesk-Medium.woff2", weight: "500", style: "normal" },
    { path: "./fonts/CabinetGrotesk-Bold.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-cabinet",
  display: "swap",
});

const bigShoulders = Big_Shoulders({
  subsets: ["latin"],
  weight: ["700", "800", "900"],
  variable: "--font-shoulders",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-instrument",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "99th COEP Boat Club Regatta — Legacy in Motion | Est. 1928",
  description:
    "99th edition of the COEP Boat Club Regatta on the Mula River, Shivajinagar, Pune. India's longest-running collegiate festival since 1928 — on the threshold of the Centenary.",
  icons: {
    icon: "/icon.ico",
    shortcut: "/icon.ico",
  },
  openGraph: {
    title: "99th COEP Boat Club Regatta — Legacy in Motion",
    description:
      "Ninety-nine uninterrupted years of rowing and aquatic heritage on the Mula River, Pune. Established 1928.",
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
      className={`${clashDisplay.variable} ${cabinetGrotesk.variable} ${bigShoulders.variable} ${instrumentSerif.variable} ${ibmPlexMono.variable}`}
    >
      <body className="min-h-screen bg-[#0A0A0A] text-[#F2EFE9] antialiased selection:bg-[#D94E28] selection:text-[#F2EFE9]">
        <MotionProvider>
          <FilmGrainOverlay />
          <CustomCursor />
          {children}
        </MotionProvider>
      </body>
    </html>
  );
}
