"use client";

import React from "react";
import Image from "next/image";

export function getTransformationsScene() {
  return {
    id: "transformations",
    bgColor: "#171918", // Charcoal
    leftContent: (
      <div className="max-w-lg text-cream-paper flex flex-col justify-start pt-8 sm:pt-12 pb-6">
        {/* Eyebrow Label */}
        <div className="text-xs font-mono text-teal-primary tracking-widest uppercase mb-3 font-bold">
          02 / TRANSFORMATIONS
        </div>

        {/* Section Headline */}
        <h2 className="text-5xl sm:text-6xl lg:text-7xl font-black text-cream-paper tracking-tighter leading-none mb-5 max-w-md">
          FROM FLOOF → FRESH.
        </h2>

        {/* Restrained Neutral Narrative */}
        <p className="text-xs sm:text-sm text-cream-warm/80 mb-6 leading-relaxed max-w-sm">
          See how thoughtful styling can transform the whole look — from natural coat to a fresh, polished finish.
        </p>

        {/* Editorial Neutral Labels */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-cream-warm/15 pt-5 max-w-sm">
          <div className="border-l-2 border-teal-deep pl-3">
            <span className="text-[10px] font-mono text-cream-warm/60 uppercase font-bold block mb-0.5">
              01 / PRE-GROOM
            </span>
            <p className="text-sm font-bold text-cream-paper">Natural Coat</p>
            <p className="text-[11px] text-cream-warm/70 mt-0.5 leading-normal">
              Natural coat before personalized styling.
            </p>
          </div>
          <div className="border-l-2 border-teal-primary pl-3">
            <span className="text-[10px] font-mono text-teal-primary uppercase font-bold block mb-0.5">
              02 / AFTER STYLING
            </span>
            <p className="text-sm font-bold text-cream-paper">Polished Finish</p>
            <p className="text-[11px] text-cream-warm/80 mt-0.5 leading-normal">
              Fresh shape and polished finish.
            </p>
          </div>
        </div>
      </div>
    ),
    rightContent: (
      <div className="relative w-full h-full flex flex-col items-center justify-center">
        {/* High-Resolution Editorial Clean Goldendoodle Transformation Spread (Versioned Asset transformation-before-after-v2.png) */}
        <div className="relative z-10 w-full max-w-md lg:max-w-lg aspect-square sm:aspect-[16/10] flex items-center justify-center">
          <Image
            src="/assets/teal-tails/editorial/transformation-before-after-v2.png"
            alt="Floof to Fresh Editorial Transformation Spread"
            fill
            sizes="(max-width: 768px) 90vw, 512px"
            className="object-cover rounded-3xl drop-shadow-2xl"
          />
        </div>
      </div>
    ),
  };
}
