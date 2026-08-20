"use client";

import React from "react";
import Image from "next/image";

export function getCareScene() {
  return {
    id: "care",
    bgColor: "#DFE9E4", // Soft Sage
    leftContent: (
      <div className="max-w-md text-charcoal flex flex-col justify-start pt-16 sm:pt-20 pb-6">
        {/* Eyebrow Label */}
        <div className="text-xs font-mono text-teal-deep tracking-widest uppercase mb-3 font-bold">
          03 / ONE-ON-ONE CARE
        </div>

        {/* Section Headline */}
        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-teal-deep tracking-tighter leading-tight mb-5 max-w-sm">
          GOOD GROOMING SHOULD FEEL GOOD TOO.
        </h2>

        <p className="text-xs sm:text-sm text-charcoal/80 mb-6 leading-relaxed">
          We prioritize comfort and trust above all. Sensitive dogs receive extra patience, gentle rest breaks, and quiet handling so grooming becomes a happy routine.
        </p>

        {/* Typographic Care Principles */}
        <div className="space-y-3 border-t border-teal-deep/15 pt-4">
          {[
            "Individualized 1-on-1 grooming attention",
            "Calmer, personalized studio environment",
            "Patience-first rest breaks when needed",
            "Trust-building approach & gentle handling",
          ].map((text, idx) => (
            <div key={idx} className="flex items-center gap-3">
              <span className="w-5 h-5 rounded-full bg-teal-deep text-cream-paper flex items-center justify-center text-[10px] font-bold shrink-0">
                ✓
              </span>
              <span className="text-xs sm:text-sm font-bold text-teal-deep tracking-tight">
                {text}
              </span>
            </div>
          ))}
        </div>
      </div>
    ),
    rightContent: (
      <div className="relative w-full h-full flex flex-col items-center justify-center">
        {/* High-Resolution Emotional Editorial Care Photography */}
        <div className="relative z-10 w-full max-w-xs sm:max-w-sm aspect-[4/5] flex items-center justify-center">
          <Image
            src="/assets/teal-tails/editorial/care-portrait.png"
            alt="Gentle One-on-One Calming Pet Care Photography"
            fill
            sizes="(max-width: 768px) 90vw, 384px"
            className="object-cover rounded-3xl drop-shadow-2xl"
          />
        </div>
      </div>
    ),
  };
}
