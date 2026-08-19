"use client";

import React from "react";
import Image from "next/image";

export function getServicesScene() {
  return {
    id: "services",
    bgColor: "#F4EEDF", // Warm Cream
    leftContent: (
      <div className="max-w-xl text-charcoal flex flex-col justify-center">
        {/* Eyebrow Label */}
        <div className="text-xs font-mono text-teal-primary tracking-widest uppercase mb-4 font-bold">
          01 / GROOMING EXPERIENCE
        </div>

        {/* Section Headline */}
        <h2 className="text-5xl sm:text-6xl lg:text-7xl font-black text-teal-deep tracking-tighter leading-none mb-6">
          GROOM WITH PERSONALITY.
        </h2>

        <p className="text-base sm:text-lg text-charcoal/80 mb-8 leading-relaxed">
          No loud assembly lines or rushed cages. Every pet enjoys dedicated, gentle grooming sessions styled carefully to fit their unique fluff, breed, and lifestyle.
        </p>

        {/* Editorial Service Spread — Thin Rules instead of Card Grid */}
        <div className="space-y-6 border-t border-sage-soft/80 pt-6">
          {[
            {
              num: "01",
              title: "STYLISH TRIMS & SCISSORING",
              desc: "Hand-scissored breed cuts, puppy trims, and personality-driven fluff shaping.",
            },
            {
              num: "02",
              title: "CREATIVE COLOR ACCENTS",
              desc: "Pet-safe coat highlights, ears/tail tinting, and seasonal photo-ready pops.",
            },
            {
              num: "03",
              title: "GENTLE BATHS & PAW CARE",
              desc: "Soothing bath rituals, nail filing, ear cleaning, and stress-free drying.",
            },
          ].map((item) => (
            <div
              key={item.num}
              className="group border-b border-sage-soft/80 pb-5 flex items-start gap-6 transition-colors"
            >
              <span className="text-2xl font-black text-teal-primary font-mono tracking-tighter">
                {item.num}
              </span>
              <div>
                <h3 className="font-extrabold text-teal-deep text-base sm:text-lg tracking-tight uppercase group-hover:text-teal-primary transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-charcoal/70 mt-1 leading-normal">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    ),
    rightContent: (
      <div className="relative w-full h-full flex flex-col items-center justify-center">
        {/* Integrated Editorial Visual — Borderless Layer */}
        <div className="relative z-10 w-full max-w-md aspect-[4/5] flex items-center justify-center">
          <div className="relative w-full h-full">
            <Image
              src="/assets/teal-tails/grooming-trim.svg"
              alt="Editorial Grooming Trims"
              fill
              className="object-contain drop-shadow-xl"
            />
          </div>
        </div>
      </div>
    ),
  };
}
