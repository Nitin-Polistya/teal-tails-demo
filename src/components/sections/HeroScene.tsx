"use client";

import React from "react";
import Image from "next/image";

export function getHeroScene(onBookClick: () => void) {
  return {
    id: "hero",
    bgColor: "#064C4B", // Deep Teal
    leftContent: (
      <div className="max-w-xl">
        <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-teal-primary/25 border border-teal-primary/40 text-cream-warm text-xs font-bold tracking-widest uppercase mb-6 shadow-xs">
          <span className="w-2 h-2 rounded-full bg-teal-primary animate-pulse" />
          Pinson, Alabama · Gentle Pet Styling
        </div>

        <h1 className="text-7xl sm:text-8xl lg:text-[130px] font-black text-cream-paper tracking-tighter leading-none mb-6 drop-shadow-sm">
          TEAL
        </h1>

        <p className="text-lg sm:text-xl text-cream-warm/90 font-medium leading-relaxed mb-8 max-w-md">
          Gentle personalized grooming. Expressive trims & creative color. One-on-one calm attention for Pinson’s dogs.
        </p>

        <div className="flex flex-wrap items-center gap-4">
          <button
            onClick={onBookClick}
            className="px-8 py-4 rounded-full bg-cream-warm text-teal-deep font-bold hover:bg-cream-paper transition-all duration-200 text-xs tracking-wider uppercase shadow-xl hover:scale-105 cursor-pointer"
          >
            Book a Groom
          </button>
          <a
            href="tel:2056875899"
            className="text-xs font-mono tracking-wider text-cream-warm/80 hover:text-cream-paper transition-colors py-3 px-4 rounded-full border border-cream-warm/20"
          >
            (205) 687-5899
          </a>
        </div>
      </div>
    ),
    rightContent: (
      <div className="relative w-full h-full flex flex-col items-center justify-center">
        {/* Big Ghost Background Type */}
        <span className="absolute text-[130px] sm:text-[180px] lg:text-[220px] font-black text-stroke-cream opacity-15 select-none pointer-events-none tracking-tighter">
          TAILS
        </span>

        {/* Hero Visual Card */}
        <div className="relative z-10 w-full max-w-md aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl border border-cream-warm/20 group">
          <Image
            src="/assets/teal-tails/hero-dog.svg"
            alt="Teal Tails Styling Dog Portrait"
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-teal-deep/80 via-transparent to-transparent" />
          <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end">
            <div>
              <p className="text-[10px] font-mono text-cream-warm/70 uppercase tracking-widest">
                4298 Main Street, Pinson AL
              </p>
              <p className="text-sm font-bold text-cream-paper">
                Fresh Cuts. Happy Tails.
              </p>
            </div>
            <span className="text-xs font-mono px-3 py-1 rounded-full bg-teal-primary/60 backdrop-blur-md text-cream-paper font-bold">
              Est. 2026
            </span>
          </div>
        </div>
      </div>
    ),
  };
}
