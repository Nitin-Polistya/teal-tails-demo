"use client";

import React from "react";
import Image from "next/image";

export function getTransformationsScene() {
  return {
    id: "transformations",
    bgColor: "#171918", // Charcoal
    leftContent: (
      <div className="max-w-xl text-cream-paper">
        <div className="text-xs font-mono text-teal-primary tracking-widest uppercase mb-4 font-bold">
          02 / TRANSFORMATIONS
        </div>

        <h2 className="text-4xl sm:text-6xl lg:text-7xl font-black text-cream-paper tracking-tighter leading-none mb-6">
          FROM FLOOF → FRESH.
        </h2>

        <p className="text-base sm:text-lg text-cream-warm/80 mb-8 leading-relaxed">
          See the magical difference clean scissoring, deep conditioning, and expressive styling make. Every tail leaves picture-ready and feeling light.
        </p>

        <div className="grid grid-cols-2 gap-4">
          <div className="p-4 rounded-2xl bg-teal-deep/30 border border-teal-primary/30">
            <span className="text-xs font-mono text-cream-warm/60 uppercase block mb-1">
              Before
            </span>
            <p className="text-sm font-bold text-cream-paper">Overgrown & Shaggy</p>
            <p className="text-xs text-cream-warm/70 mt-1">Heavy mats, messy eyes, tired coat.</p>
          </div>
          <div className="p-4 rounded-2xl bg-teal-primary/30 border border-teal-primary/60">
            <span className="text-xs font-mono text-teal-primary uppercase block mb-1 font-bold">
              After
            </span>
            <p className="text-sm font-bold text-cream-paper">Sculpted & Vibrant</p>
            <p className="text-xs text-cream-warm/80 mt-1">Light coat, clear eyes, styled finish.</p>
          </div>
        </div>
      </div>
    ),
    rightContent: (
      <div className="relative w-full h-full flex flex-col items-center justify-center">
        <div className="relative z-10 w-full max-w-lg aspect-[16/10] rounded-3xl overflow-hidden shadow-2xl border border-cream-warm/20">
          <Image
            src="/assets/teal-tails/transformation-before-after.svg"
            alt="Floof to Fresh Transformation Spread"
            fill
            className="object-cover"
          />
        </div>
      </div>
    ),
  };
}
