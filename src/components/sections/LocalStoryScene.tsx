"use client";

import React from "react";
import Image from "next/image";

export function getLocalStoryScene() {
  return {
    id: "story",
    bgColor: "#FBF7ED", // Paper Cream
    leftContent: (
      <div className="max-w-xl text-charcoal flex flex-col justify-center">
        {/* Eyebrow Label */}
        <div className="text-xs font-mono text-teal-primary tracking-widest uppercase mb-4 font-bold">
          04 / PINSON STUDIO STORY
        </div>

        {/* Section Headline */}
        <h2 className="text-5xl sm:text-6xl lg:text-7xl font-black text-teal-deep tracking-tighter leading-none mb-6">
          A NEW GROOMING SPOT FOR PINSON’S PETS.
        </h2>

        <p className="text-base sm:text-lg text-charcoal/80 mb-8 leading-relaxed">
          Founded in 2026, Teal Tails Styling LLC brings fresh energy, loving care, and high styling standards directly to Main Street in Pinson, Alabama.
        </p>

        {/* Editorial Location & Social Spread (No Framed Poster Card) */}
        <div className="border-t border-sage-soft pt-6 space-y-4">
          <div>
            <span className="text-xs font-mono text-teal-primary uppercase font-bold block mb-1">
              STUDIO LOCATION
            </span>
            <p className="text-xl font-black text-teal-deep tracking-tight">
              4298 Main Street, Pinson, AL 35126
            </p>
          </div>

          <div className="flex flex-wrap gap-4 pt-2 text-xs font-bold font-mono">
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
        <div className="relative z-10 w-full max-w-md aspect-[4/5] flex items-center justify-center">
          <Image
            src="/assets/teal-tails/local-pinson.svg"
            alt="Pinson Studio Storefront & Location"
            fill
            className="object-contain drop-shadow-xl"
          />
        </div>
      </div>
    ),
  };
}
