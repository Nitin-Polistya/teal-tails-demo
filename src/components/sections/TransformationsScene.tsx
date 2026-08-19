"use client";

import React from "react";
import Image from "next/image";

export function getTransformationsScene() {
  return {
    id: "transformations",
    bgColor: "#171918", // Charcoal
    leftContent: (
      <div className="max-w-lg text-cream-paper flex flex-col justify-center py-6">
        {/* Eyebrow Label */}
        <div className="text-xs font-mono text-teal-primary tracking-widest uppercase mb-3 font-bold">
          02 / TRANSFORMATIONS
        </div>

        {/* Section Headline */}
        <h2 className="text-5xl sm:text-6xl lg:text-7xl font-black text-cream-paper tracking-tighter leading-none mb-6">
          FROM FLOOF → FRESH.
        </h2>

        <p className="text-sm sm:text-base text-cream-warm/80 mb-8 leading-relaxed max-w-md">
          See the magical difference clean scissoring, deep conditioning, and expressive styling make. Every tail leaves picture-ready and feeling light.
        </p>

        {/* Editorial Neutral Labels */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 border-t border-cream-warm/15 pt-6">
          <div className="border-l-2 border-teal-deep pl-4">
            <span className="text-xs font-mono text-cream-warm/60 uppercase font-bold block mb-1">
              01 / PRE-GROOM
            </span>
            <p className="text-base font-bold text-cream-paper">Natural Coat</p>
            <p className="text-xs text-cream-warm/70 mt-1 leading-normal">Natural coat growth before personalized styling.</p>
          </div>
          <div className="border-l-2 border-teal-primary pl-4">
            <span className="text-xs font-mono text-teal-primary uppercase font-bold block mb-1">
              02 / AFTER STYLING
            </span>
            <p className="text-base font-bold text-cream-paper">Polished Finish</p>
            <p className="text-xs text-cream-warm/80 mt-1 leading-normal">Sculpted shape, light coat, and fresh finish.</p>
          </div>
        </div>
      </div>
    ),
    rightContent: (
      <div className="relative w-full h-full flex flex-col items-center justify-center">
        <div className="relative z-10 w-full max-w-lg aspect-[16/10] flex items-center justify-center">
          <Image
            src="/assets/teal-tails/editorial/transformation-before-after.png"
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
