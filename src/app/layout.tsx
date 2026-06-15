import type { Metadata } from "next";
import { Fraunces, Inter, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Viraj Rastogi",
  description:
    "Incoming MBA-BM student at XIM University Bhubaneswar (2026–2028). Former Research Analyst at Gain.pro. Finance, strategy, and operations.",
  openGraph: {
    title: "Viraj Rastogi",
    description:
      "Incoming MBA-BM student at XIMB. Finance analyst, operator, builder.",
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
      className={`${fraunces.variable} ${inter.variable} ${ibmPlexMono.variable}`}
    >
      <body className="font-sans antialiased bg-paper text-ink min-h-screen">
        {children}
      </body>
    </html>
  );
}
