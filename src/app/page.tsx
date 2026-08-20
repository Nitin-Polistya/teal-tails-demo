"use client";

import React, { useState, useRef } from "react";
import SplitSceneStage, {
  SceneData,
  SplitSceneStageRef,
} from "@/components/motion/SplitSceneStage";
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
  const stageRef = useRef<SplitSceneStageRef>(null);

  const handleDirectNavigation = (index: number) => {
    if (stageRef.current) {
      stageRef.current.navigateToScene(index);
    } else if (typeof window !== "undefined") {
      const targetScroll = index * window.innerHeight;
      window.scrollTo({ top: targetScroll, behavior: "instant" as ScrollBehavior });
    }
  };

  const scenes: SceneData[] = [
    getHeroScene(() => handleDirectNavigation(5)),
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
        activeIndex={activeIndex}
        activeBgColor={currentBgColor}
        onNavigateToScene={handleDirectNavigation}
      />

      {/* Main Motion Stage */}
      <SplitSceneStage
        ref={stageRef}
        scenes={scenes}
        onActiveSceneChange={setActiveIndex}
      />

      {/* Minimal Footer */}
      <SiteFooter />
    </main>
  );
}
