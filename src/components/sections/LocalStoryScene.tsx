"use client";

import React from "react";

export function getLocalStoryScene() {
  const directionsUrl =
    "https://www.google.com/maps/search/?api=1&query=4298+Main+Street,+Pinson,+AL+35126";
  const embedUrl =
    "https://maps.google.com/maps?q=4298+Main+Street,+Pinson,+AL+35126&t=&z=15&ie=UTF8&iwloc=&output=embed";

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
              href="https://www.facebook.com/tealtailsstylingLLC"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-teal-deep underline"
            >
              Facebook: /tealtailsstylingLLC
            </a>
            <span className="text-charcoal/30">•</span>
            <a
              href="https://www.instagram.com/tealtails_styling/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-teal-deep underline"
            >
              Instagram: @tealtails_styling
            </a>
          </div>
        </div>
      </div>
    ),
    rightContent: (
      <div className="relative w-full h-full flex flex-col items-center justify-center py-4">
        {/* Real Interactive Map Canvas Container */}
        <div className="relative z-10 w-full max-w-md lg:max-w-lg h-[300px] sm:h-[400px] lg:h-[460px] rounded-3xl overflow-hidden border border-teal-primary/20 shadow-2xl bg-cream-warm/40 flex flex-col">
          {/* Map Frame */}
          <iframe
            title="Teal Tails Styling LLC Studio Location - 4298 Main Street, Pinson, AL"
            src={embedUrl}
            className="w-full flex-1 border-0 pointer-events-auto"
            loading="lazy"
            allowFullScreen
          />

          {/* Map Footer Bar with Directions Link */}
          <div className="px-5 py-3.5 bg-teal-deep text-cream-paper flex items-center justify-between gap-4 text-xs font-mono border-t border-cream-warm/15">
            <div className="flex items-center gap-2 truncate">
              <span className="w-2 h-2 rounded-full bg-teal-primary shrink-0 animate-pulse" />
              <span className="truncate text-cream-warm/90 font-bold">
                4298 Main Street · Pinson, AL
              </span>
            </div>
            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-1.5 rounded-full bg-cream-warm text-teal-deep font-bold hover:bg-cream-paper transition-all text-[11px] uppercase tracking-wider shrink-0 flex items-center gap-1 shadow-md hover:scale-105"
            >
              Get Directions →
            </a>
          </div>
        </div>
      </div>
    ),
  };
}
