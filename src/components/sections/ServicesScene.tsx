"use client";

import React from "react";
import Image from "next/image";

export function getServicesScene() {
  return {
    id: "services",
    bgColor: "#F4EEDF", // Warm Cream
    leftContent: (
      <div className="max-w-lg text-charcoal flex flex-col justify-center py-6">
        {/* Eyebrow Label */}
        <div className="text-xs font-mono text-teal-primary tracking-widest uppercase mb-3 font-bold">
          01 / GROOMING EXPERIENCE
        </div>

        {/* Section Headline */}
        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-teal-deep tracking-tighter leading-tight mb-5 max-w-md">
          GROOM WITH PERSONALITY.
        </h2>

        <p className="text-sm sm:text-base text-charcoal/80 mb-6 leading-relaxed max-w-md">
          No loud assembly lines or rushed cages. Every pet enjoys dedicated, gentle grooming sessions styled carefully to fit their fluff and personality.
        </p>

        {/* Editorial Service Spread — Thin Rules */}
        <div className="space-y-4 border-t border-sage-soft/80 pt-5">
          {[
            {
              num: "01",
              title: "STYLISH TRIMS",
              desc: "Tailored trims and precision scissor work for every breed.",
            },
            {
              num: "02",
              title: "CREATIVE COLOR",
              desc: "Expressive pet coat color accents for extra flair.",
            },
            {
              num: "03",
              title: "GENTLE GROOMING",
              desc: "Soothing bath rituals, nail care, and one-on-one attention.",
            },
          ].map((item) => (
            <div
              key={item.num}
              className="group border-b border-sage-soft/80 pb-3 flex items-start gap-4 transition-colors"
            >
              <span className="text-xl font-black text-teal-primary font-mono tracking-tighter">
                {item.num}
              </span>
              <div>
                <h3 className="font-extrabold text-teal-deep text-sm sm:text-base tracking-tight uppercase group-hover:text-teal-primary transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs text-charcoal/70 mt-0.5 leading-normal">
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
        {/* High-Resolution Editorial Grooming Photography */}
        <div className="relative z-10 w-full max-w-sm aspect-[4/5] flex items-center justify-center">
          <Image
            src="/assets/teal-tails/editorial/grooming-trim.png"
            alt="Editorial Pet Grooming Process Photography"
            fill
            sizes="(max-width: 768px) 90vw, 384px"
            className="object-cover rounded-3xl drop-shadow-2xl"
          />
        </div>
      </div>
    ),
  };
}
