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
  title: "MediMo — Your Offline Prescription Companion",
  description:
    "Scan handwritten prescriptions offline, verify against a Bangladeshi medicine registry, explain in Bangla + English, and run pharmacy counters from live stock.",
  icons: {
    icon: "/favicon.svg",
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
