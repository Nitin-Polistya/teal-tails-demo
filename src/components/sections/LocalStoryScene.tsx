"use client";

import React from "react";
import Image from "next/image";

export function getLocalStoryScene() {
  return {
    id: "story",
    bgColor: "#FBF7ED", // Paper Cream
    leftContent: (
      <div className="max-w-xl text-charcoal">
        <div className="text-xs font-mono text-teal-primary tracking-widest uppercase mb-4 font-bold">
          04 / PINSON STUDIO STORY
        </div>

        <h2 className="text-4xl sm:text-6xl lg:text-7xl font-black text-teal-deep tracking-tighter leading-none mb-6">
          A NEW GROOMING SPOT FOR PINSON’S PETS.
        </h2>

        <p className="text-base sm:text-lg text-charcoal/80 mb-6 leading-relaxed">
          Founded in 2026, Teal Tails Styling LLC brings fresh energy, loving care, and high styling standards directly to Main Street in Pinson, Alabama.
        </p>

        <div className="p-6 rounded-2xl bg-cream-warm border border-sage-soft shadow-xs space-y-3">
          <div className="flex items-center gap-3 text-teal-deep font-bold text-sm">
            <span className="w-2.5 h-2.5 rounded-full bg-teal-primary" />
            Studio Location
          </div>
          <p className="text-sm text-charcoal/80 font-mono">
            4298 Main Street, Pinson, AL 35126
          </p>
          <div className="pt-2 flex flex-wrap gap-3">
            <a
              href="https://facebook.com/tealtailsstylingLLC"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-bold text-teal-primary hover:text-teal-deep underline"
            >
              Facebook: /tealtailsstylingLLC
            </a>
            <span className="text-xs text-charcoal/40">•</span>
            <span className="text-xs font-bold text-teal-primary">
              Instagram: @tealtails_styling
            </span>
          </div>
        </div>
      </div>
    ),
    rightContent: (
      <div className="relative w-full h-full flex flex-col items-center justify-center">
        <div className="relative z-10 w-full max-w-md aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl border border-teal-deep/20">
          <Image
            src="/assets/teal-tails/local-pinson.svg"
            alt="Pinson Studio Storefront & Location"
            fill
            className="object-cover"
          />
        </div>
      </div>
    ),
  };
}
