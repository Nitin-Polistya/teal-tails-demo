"use client";

import React from "react";
import Image from "next/image";

export function getHeroScene(onBookClick: () => void) {
  return {
    id: "hero",
    bgColor: "#064C4B", // Deep Teal
    leftContent: (
      <div className="max-w-xl flex flex-col justify-center">
        {/* Eyebrow Badge */}
        <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-teal-primary/20 border border-teal-primary/35 text-cream-warm text-xs font-bold tracking-widest uppercase mb-8 w-fit">
          <span className="w-2 h-2 rounded-full bg-teal-primary animate-pulse" />
          Pinson, Alabama · Gentle Pet Styling
        </div>

        {/* Oversized Expressive Headline */}
        <h1 className="text-7xl sm:text-8xl lg:text-[130px] font-black text-cream-paper tracking-tighter leading-none mb-6 select-none">
          TEAL
        </h1>

        {/* Verified Brand Narrative */}
        <p className="text-base sm:text-lg lg:text-xl text-cream-warm/90 font-medium leading-relaxed mb-10 max-w-md">
          Gentle personalized grooming. Expressive trims & creative color. One-on-one calm attention for Pinson’s dogs.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-5">
          <button
            onClick={onBookClick}
            className="px-9 py-4 rounded-full bg-cream-warm text-teal-deep font-bold hover:bg-cream-paper transition-all duration-300 text-xs tracking-wider uppercase shadow-xl hover:scale-[1.02] cursor-pointer"
          >
            Book a Groom
          </button>
          <a
            href="tel:2056875899"
            className="text-xs font-mono tracking-widest text-cream-warm/80 hover:text-cream-paper transition-colors py-3.5 px-5 rounded-full border border-cream-warm/25"
          >
            (205) 687-5899
          </a>
        </div>
      </div>
    ),
    rightContent: (
      <div className="relative w-full h-full flex flex-col items-center justify-center">
        {/* Ambient Radial Depth Glow */}
        <div className="absolute w-[560px] h-[560px] rounded-full bg-teal-primary/25 blur-3xl pointer-events-none" />

        {/* Layer 1: Giant Integrated TAILS Background Typography */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none z-0">
          <span className="text-[140px] sm:text-[200px] lg:text-[260px] font-black text-stroke-cream opacity-15 tracking-tighter leading-none">
            TAILS
          </span>
        </div>

        {/* Layer 2: Seamless Integrated Editorial Pet Photography (Versioned Asset hero-dog-v2.png) */}
        <div className="relative z-10 w-full max-w-md aspect-square sm:aspect-[4/5] flex items-center justify-center">
          <div className="relative w-full h-full transform transition-transform duration-700 hover:scale-[1.01]">
            <Image
              src="/assets/teal-tails/editorial/hero-dog-v2.png"
              alt="Teal Tails Styling Seamless Editorial Pet Portrait"
              fill
              sizes="(max-width: 768px) 90vw, 448px"
              className="object-cover rounded-3xl drop-shadow-2xl"
              priority
            />
          </div>
        </div>

        {/* Layer 3: Floating Location Tag */}
        <div className="absolute bottom-6 right-6 z-20 hidden sm:flex items-center gap-3 px-4 py-2 rounded-full bg-charcoal/70 backdrop-blur-md border border-cream-warm/15 text-cream-warm text-[11px] font-mono shadow-lg">
          <span className="w-1.5 h-1.5 rounded-full bg-teal-primary" />
          <span>4298 Main Street · Est. 2026</span>
        </div>
      </div>
    ),
  };
}
