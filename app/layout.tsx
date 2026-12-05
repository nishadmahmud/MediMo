import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono, Hind_Siliguri } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-display",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

const hindSiliguri = Hind_Siliguri({
  subsets: ["bengali"],
  weight: ["400", "500", "600"],
  variable: "--font-bn",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://medimo.eurus.studio"),
  title: "MediMo - Your Offline Prescription Companion",
  description:
    "Scan handwritten prescriptions offline, verify against a Bangladeshi medicine registry, explain in Bangla, and run pharmacy counters.",
  keywords: [
    "MediMo",
    "offline prescription companion",
    "Bangladesh pharmacy software",
    "Bangla medicine guide",
    "pharmacy POS",
    "prescription scanner",
  ],
  icons: {
    icon: "/favicon.svg",
  },
  openGraph: {
    title: "MediMo - Your Offline Prescription Companion",
    description:
      "Read prescriptions offline in Bangla and English. Free for patients, live-stock counter POS for pharmacies.",
    url: "https://medimo.eurus.studio/",
    type: "website",
    locale: "en_US",
    siteName: "MediMo",
    images: [
      {
        url: "https://medimo.eurus.studio/og-image.png",
        width: 1200,
        height: 630,
        alt: "MediMo - Your Offline Prescription Companion",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "MediMo - Your Offline Prescription Companion",
    description:
      "Read prescriptions offline in Bangla and English. Free for patients, live-stock counter POS for pharmacies.",
    images: ["https://medimo.eurus.studio/og-image.png"],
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
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} ${hindSiliguri.variable}`}
    >
      <body className="bg-bg text-ink font-sans antialiased selection:bg-accent selection:text-bg">
        {children}
      </body>
    </html>
  );
}
