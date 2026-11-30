"use client";

import { useEffect, useState } from "react";
import HeroStage from "@/components/HeroStage";
import EcosystemShowcase from "@/components/EcosystemShowcase";
import AboutSection from "@/components/AboutSection";
import ContactSection from "@/components/ContactSection";

export default function HomePage() {
  const [activeIndex, setActiveIndex] = useState(1);
  const [isLight, setIsLight] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("theme-light", isLight);
  }, [isLight]);

  return (
    <main
      className={`min-h-screen transition-colors duration-300 ${
        isLight ? "bg-[#F6F7FA]" : "bg-[#05060A]"
      }`}
    >
      <HeroStage
        activeIndex={activeIndex}
        onSelectIndex={setActiveIndex}
        isLight={isLight}
        onToggleTheme={() => setIsLight((prev) => !prev)}
      />
      <EcosystemShowcase
        activeIndex={activeIndex}
        onSelectIndex={setActiveIndex}
        isLight={isLight}
      />
      <AboutSection isLight={isLight} />
      <ContactSection isLight={isLight} />
    </main>
  );
}
