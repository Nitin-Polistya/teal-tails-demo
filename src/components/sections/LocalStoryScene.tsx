"use client";

import React from "react";
import Image from "next/image";

export function getLocalStoryScene() {
  return {
    id: "story",
    bgColor: "#FBF7ED", // Paper Cream
    leftContent: (
      <div className="max-w-xl text-charcoal flex flex-col justify-end pb-12 sm:pb-16 pt-6 relative">
        {/* Giant Hero Street Number Typography */}
        <div className="absolute top-0 left-0 text-[140px] sm:text-[180px] font-black text-teal-primary/10 select-none pointer-events-none tracking-tighter leading-none -z-10">
          4298
        </div>

        {/* Eyebrow Label */}
        <div className="text-xs font-mono text-teal-primary tracking-widest uppercase mb-3 font-bold">
          04 / PINSON STUDIO STORY
        </div>

        {/* Section Hero Headline */}
        <h2 className="text-5xl sm:text-6xl lg:text-7xl font-black text-teal-deep tracking-tighter leading-none mb-5">
          A NEW GROOMING SPOT FOR PINSON’S PETS.
        </h2>

        {/* Body Narrative */}
        <p className="text-sm sm:text-base text-charcoal/80 mb-6 leading-relaxed max-w-md">
          Founded in 2026, Teal Tails Styling LLC brings fresh energy, loving care, and high styling standards directly to Main Street in Pinson, Alabama.
        </p>

        {/* Hero Address Typography & Secondary Social Details */}
        <div className="border-t border-sage-soft pt-5 space-y-3">
          <div>
            <span className="text-[11px] font-mono text-teal-primary uppercase font-bold block mb-0.5 tracking-wider">
              4298 MAIN STREET · PINSON, AL
            </span>
            <p className="text-xl sm:text-2xl font-black text-teal-deep tracking-tight">
              4298 Main Street, Pinson, AL 35126
            </p>
          </div>

          <div className="flex flex-wrap gap-3 pt-1 text-xs font-bold font-mono text-teal-primary">
            <a
              href="https://facebook.com/tealtailsstylingLLC"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-teal-deep underline"
            >
              Facebook: /tealtailsstylingLLC
            </a>
            <span className="text-charcoal/30">•</span>
            <span>Instagram: @tealtails_styling</span>
          </div>
        </div>
      </div>
    ),
    rightContent: (
      <div className="relative w-full h-full flex flex-col items-center justify-center">
        {/* Supporting Background Location Linework Graphic (Demoted, Subtle, Lower Contrast) */}
        <div className="relative z-10 w-full max-w-[220px] aspect-square flex items-center justify-center opacity-30 hover:opacity-60 transition-opacity">
          <Image
            src="/assets/teal-tails/local-pinson.svg"
            alt="Pinson Main Street Location Graphic"
            fill
            sizes="(max-width: 768px) 50vw, 220px"
            className="object-contain"
          />
        </div>
      </div>
    ),
  };
}
