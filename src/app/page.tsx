"use client";

import { useState } from "react";
import HeroStage from "@/components/HeroStage";
import EcosystemShowcase from "@/components/EcosystemShowcase";
import AboutSection from "@/components/AboutSection";
import ContactSection from "@/components/ContactSection";

export default function HomePage() {
  // Default center card: 02 Chilli Store (matching the hero composition)
  const [activeIndex, setActiveIndex] = useState(1);

  return (
    <main className="min-h-screen bg-[#05060A]">
      <HeroStage activeIndex={activeIndex} onSelectIndex={setActiveIndex} />
      <EcosystemShowcase
        activeIndex={activeIndex}
        onSelectIndex={setActiveIndex}
      />
      <AboutSection />
      <ContactSection />
    </main>
  );
}
