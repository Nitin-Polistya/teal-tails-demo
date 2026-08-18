"use client";

import React from "react";
import Image from "next/image";

export function getCareScene() {
  return {
    id: "care",
    bgColor: "#DFE9E4", // Soft Sage
    leftContent: (
      <div className="max-w-xl text-charcoal">
        <div className="text-xs font-mono text-teal-deep tracking-widest uppercase mb-4 font-bold">
          03 / ONE-ON-ONE CARE
        </div>

        <h2 className="text-4xl sm:text-6xl lg:text-7xl font-black text-teal-deep tracking-tighter leading-none mb-6">
          GOOD GROOMING SHOULD FEEL GOOD TOO.
        </h2>

        <p className="text-base sm:text-lg text-charcoal/80 mb-8 leading-relaxed">
          We prioritize comfort and trust above all. Sensitive dogs receive extra patience, gentle rest breaks, and quiet handling so grooming becomes a happy routine rather than a stressful event.
        </p>

        <div className="space-y-3">
          {[
            "Individualized 1-on-1 grooming attention",
            "Calmer, reduced-noise atmosphere",
            "Rest breaks for anxious or senior pets",
            "Positive trust-building coaxing",
          ].map((text, idx) => (
            <div key={idx} className="flex items-center gap-3">
              <span className="w-5 h-5 rounded-full bg-teal-primary text-cream-paper flex items-center justify-center text-xs font-bold shrink-0">
                ✓
              </span>
              <span className="text-sm font-semibold text-teal-deep">
                {text}
              </span>
            </div>
          ))}
        </div>
      </div>
    ),
    rightContent: (
      <div className="relative w-full h-full flex flex-col items-center justify-center">
        <div className="relative z-10 w-full max-w-md aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl border border-teal-deep/20">
          <Image
            src="/assets/teal-tails/care-portrait.svg"
            alt="One on One Calming Grooming Care"
            fill
            className="object-cover"
          />
        </div>
      </div>
    ),
  };
}
