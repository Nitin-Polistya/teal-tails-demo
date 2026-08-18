"use client";

import React, { useState, useRef } from "react";
import SplitSceneStage, { SceneData } from "@/components/motion/SplitSceneStage";
import SiteHeader from "@/components/navigation/SiteHeader";
import SiteFooter from "@/components/sections/SiteFooter";

import { getHeroScene } from "@/components/sections/HeroScene";
import { getServicesScene } from "@/components/sections/ServicesScene";
import { getTransformationsScene } from "@/components/sections/TransformationsScene";
import { getCareScene } from "@/components/sections/CareScene";
import { getLocalStoryScene } from "@/components/sections/LocalStoryScene";
import { getBookingScene } from "@/components/sections/BookingScene";

export default function Home() {
  const [activeIndex, setActiveIndex] = useState(0);

  const scrollToScene = (index: number) => {
    if (typeof window !== "undefined") {
      const targetScroll = index * window.innerHeight;
      window.scrollTo({
        top: targetScroll,
        behavior: "smooth",
      });
    }
  };

  const scenes: SceneData[] = [
    getHeroScene(() => scrollToScene(5)),
    getServicesScene(),
    getTransformationsScene(),
    getCareScene(),
    getLocalStoryScene(),
    getBookingScene(),
  ];

  const currentBgColor = scenes[activeIndex]?.bgColor || "#064C4B";

  return (
    <main className="w-full min-h-screen bg-charcoal text-cream-paper relative">
      {/* Site Header */}
      <SiteHeader
        activeBgColor={currentBgColor}
        onNavigateToScene={scrollToScene}
      />

      {/* Main Motion Stage */}
      <SplitSceneStage
        scenes={scenes}
        onActiveSceneChange={setActiveIndex}
      />

      {/* Minimal Footer */}
      <SiteFooter />

      {/* Active Scene Indicator Pill */}
      <div className="fixed bottom-6 right-6 z-50 px-4 py-2 rounded-full bg-charcoal/80 backdrop-blur-md border border-cream-warm/20 text-[11px] font-mono text-cream-warm shadow-lg hidden sm:block">
        <span className="text-teal-primary font-bold">SCENE {activeIndex + 1}/{scenes.length}</span> · {scenes[activeIndex]?.id.toUpperCase()}
      </div>
    </main>
  );
}
