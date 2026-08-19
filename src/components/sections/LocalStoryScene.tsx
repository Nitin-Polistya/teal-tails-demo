"use client";

import React from "react";
import Image from "next/image";

export function getLocalStoryScene() {
  return {
    id: "story",
    bgColor: "#FBF7ED", // Paper Cream
    leftContent: (
      <div className="max-w-xl text-charcoal flex flex-col justify-end pb-12 sm:pb-16 pt-6 relative">
        {/* Giant Background Street Number Typography */}
        <div className="absolute top-0 left-0 text-[140px] sm:text-[180px] font-black text-teal-primary/10 select-none pointer-events-none tracking-tighter leading-none -z-10">
          4298
        </div>

        {/* Eyebrow Label */}
        <div className="text-xs font-mono text-teal-primary tracking-widest uppercase mb-3 font-bold">
          04 / PINSON STUDIO STORY
        </div>

        {/* Section Headline */}
        <h2 className="text-5xl sm:text-6xl lg:text-7xl font-black text-teal-deep tracking-tighter leading-none mb-6">
          A NEW GROOMING SPOT FOR PINSON’S PETS.
        </h2>

        <p className="text-sm sm:text-base text-charcoal/80 mb-6 leading-relaxed max-w-md">
          Founded in 2026, Teal Tails Styling LLC brings fresh energy, loving care, and high styling standards directly to Main Street in Pinson, Alabama.
        </p>

        {/* Editorial Address & Social Links */}
        <div className="border-t border-sage-soft pt-5 space-y-3">
          <div>
            <span className="text-[11px] font-mono text-teal-primary uppercase font-bold block mb-0.5">
              STUDIO LOCATION
            </span>
            <p className="text-lg sm:text-xl font-black text-teal-deep tracking-tight">
              4298 Main Street, Pinson, AL 35126
            </p>
          </div>

          <div className="flex flex-wrap gap-3 pt-1 text-xs font-bold font-mono">
            <a
              href="https://facebook.com/tealtailsstylingLLC"
              target="_blank"
              rel="noopener noreferrer"
              className="text-teal-primary hover:text-teal-deep underline"
            >
              Facebook: /tealtailsstylingLLC
            </a>
            <span className="text-charcoal/30">•</span>
            <span className="text-teal-primary">
              Instagram: @tealtails_styling
            </span>
          </div>
        </div>
      </div>
    ),
    rightContent: (
      <div className="relative w-full h-full flex flex-col items-center justify-center">
        {/* Subtle Map Linework Geometry (No Poster Card) */}
        <div className="relative z-10 w-full max-w-sm aspect-[4/5] flex items-center justify-center">
          <Image
            src="/assets/teal-tails/local-pinson.svg"
            alt="Pinson Main Street Location Linework"
            fill
            className="object-contain drop-shadow-md"
          />
        </div>
      </div>
    ),
  };
}
