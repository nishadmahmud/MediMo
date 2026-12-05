import React from "react";
import { Nav } from "@/components/landing/Nav";
import { Hero } from "@/components/landing/Hero";
import { Marquee } from "@/components/landing/Marquee";
import { StatsBand } from "@/components/landing/StatsBand";
import { PatientFlow } from "@/components/landing/PatientFlow";
import { DemoShowcase } from "@/components/landing/DemoShowcase";
import { PharmacyFlow } from "@/components/landing/PharmacyFlow";
import { Pricing } from "@/components/landing/Pricing";
import { SdgBand } from "@/components/landing/SdgBand";
import { Footer } from "@/components/landing/Footer";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-bg text-ink">
      <Nav />
      <Hero />
      <Marquee />
      <main>
        <StatsBand />
        <PatientFlow />
        <DemoShowcase />
        <PharmacyFlow />
        <Pricing />
      </main>
      <SdgBand />
      <Footer />
    </div>
  );
}
