"use client";

import React from "react";
import Image from "next/image";

export function getServicesScene() {
  return {
    id: "services",
    bgColor: "#F4EEDF", // Warm Cream
    leftContent: (
      <div className="max-w-xl text-charcoal">
        <div className="text-xs font-mono text-teal-primary tracking-widest uppercase mb-4 font-bold">
          01 / GROOMING EXPERIENCE
        </div>

        <h2 className="text-4xl sm:text-6xl lg:text-7xl font-black text-teal-deep tracking-tighter leading-none mb-6">
          GROOM WITH PERSONALITY.
        </h2>

        <p className="text-base sm:text-lg text-charcoal/80 mb-8 leading-relaxed">
          No loud assembly lines or rushed cages. Every pet enjoys dedicated, gentle grooming sessions styled carefully to fit their unique fluff, breed, and lifestyle.
        </p>

        <div className="space-y-4">
          {[
            {
              num: "01",
              title: "Stylish Trims & Scissoring",
              desc: "Hand-scissored breed cuts, puppy trims, and personality-driven fluff shaping.",
            },
            {
              num: "02",
              title: "Creative Color Accents",
              desc: "Pet-safe coat highlights, ears/tail tinting, and seasonal photo-ready pops.",
            },
            {
              num: "03",
              title: "Gentle Baths & Paw Care",
              desc: "Soothing bath rituals, nail filing, ear cleaning, and stress-free drying.",
            },
          ].map((item) => (
            <div
              key={item.num}
              className="p-5 rounded-2xl bg-cream-paper border border-sage-soft flex items-start gap-4 shadow-sm hover:border-teal-primary/40 transition-colors"
            >
              <span className="text-xl font-black text-teal-primary font-mono">
                {item.num}
              </span>
              <div>
                <h3 className="font-bold text-teal-deep text-base sm:text-lg">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-charcoal/70 mt-1">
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
        <div className="relative z-10 w-full max-w-md aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl border border-teal-deep/20">
          <Image
            src="/assets/teal-tails/grooming-trim.svg"
            alt="Editorial Grooming Trims"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/40 via-transparent to-transparent" />
          <div className="absolute bottom-6 left-6 right-6 p-4 rounded-xl bg-cream-paper/90 backdrop-blur-md text-charcoal shadow-lg border border-sage-soft">
            <p className="text-xs font-bold text-teal-deep">
              Custom Styling Sessions
            </p>
            <p className="text-[11px] text-charcoal/70">
              One-on-one appointment pacing for a calmer grooming environment.
            </p>
          </div>
        </div>
      </div>
    ),
  };
}
