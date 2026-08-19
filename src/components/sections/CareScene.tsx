"use client";

import React from "react";
import Image from "next/image";

export function getCareScene() {
  return {
    id: "care",
    bgColor: "#DFE9E4", // Soft Sage
    leftContent: (
      <div className="max-w-xl text-charcoal flex flex-col justify-center">
        {/* Eyebrow Label */}
        <div className="text-xs font-mono text-teal-deep tracking-widest uppercase mb-4 font-bold">
          03 / ONE-ON-ONE CARE
        </div>

        {/* Section Headline */}
        <h2 className="text-5xl sm:text-6xl lg:text-7xl font-black text-teal-deep tracking-tighter leading-none mb-6">
          GOOD GROOMING SHOULD FEEL GOOD TOO.
        </h2>

        <p className="text-base sm:text-lg text-charcoal/80 mb-8 leading-relaxed">
          We prioritize comfort and trust above all. Sensitive dogs receive extra patience, gentle rest breaks, and quiet handling so grooming becomes a happy routine rather than a stressful event.
        </p>

        {/* Typographic Care Principles (No Card UI Pills) */}
        <div className="space-y-4 border-t border-teal-deep/15 pt-6">
          {[
            "Individualized 1-on-1 grooming attention for every pet",
            "Calmer, noise-reduced studio atmosphere",
            "Patience-first rest breaks for anxious or senior dogs",
            "Positive trust-building coaxing & gentle handling",
          ].map((text, idx) => (
            <div key={idx} className="flex items-center gap-4">
              <span className="w-6 h-6 rounded-full bg-teal-deep text-cream-paper flex items-center justify-center text-xs font-bold shrink-0">
                ✓
              </span>
              <span className="text-sm sm:text-base font-semibold text-teal-deep tracking-tight">
                {text}
              </span>
            </div>
          ))}
        </div>
      </div>
    ),
    rightContent: (
      <div className="relative w-full h-full flex flex-col items-center justify-center">
        <div className="relative z-10 w-full max-w-md aspect-[4/5] flex items-center justify-center">
          <Image
            src="/assets/teal-tails/care-portrait.svg"
            alt="One on One Calming Grooming Care"
            fill
            className="object-contain drop-shadow-xl"
          />
        </div>
      </div>
    ),
  };
}
