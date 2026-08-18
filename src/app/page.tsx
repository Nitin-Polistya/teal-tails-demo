"use client";

import React, { useState } from "react";
import Image from "next/image";
import SplitSceneStage, { SceneData } from "@/components/motion/SplitSceneStage";

export default function Home() {
  const [activeScene, setActiveScene] = useState(0);

  const scenes: SceneData[] = [
    // SCENE 0: HERO
    {
      id: "hero",
      bgColor: "#064C4B", // Deep Teal
      leftContent: (
        <div className="max-w-xl">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-teal-primary/20 border border-teal-primary/40 text-cream-warm text-xs font-bold tracking-widest uppercase mb-6">
            <span className="w-2 h-2 rounded-full bg-teal-primary animate-pulse" />
            Pinson, Alabama · Pet Styling Studio
          </div>

          <h1 className="text-6xl md:text-8xl lg:text-9xl font-black text-cream-paper tracking-tighter leading-none mb-6">
            TEAL
          </h1>

          <p className="text-lg md:text-xl text-cream-warm/90 font-medium leading-relaxed mb-8 max-w-md">
            Gentle personalized grooming. Creative styling. One-on-one calm care for Pinson’s pets.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href="https://facebook.com/tealtailsstylingLLC"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 rounded-full bg-cream-warm text-teal-deep font-bold hover:bg-cream-paper transition-colors duration-200 text-sm tracking-wider uppercase shadow-lg"
            >
              Book a Groom
            </a>
            <span className="text-xs text-cream-warm/60 font-mono">
              Call (205) 687-5899
            </span>
          </div>
        </div>
      ),
      rightContent: (
        <div className="relative w-full h-full flex flex-col items-center justify-center">
          {/* Big Ghost Background Type */}
          <span className="absolute text-[120px] md:text-[200px] font-black text-stroke-cream opacity-20 select-none pointer-events-none tracking-tighter">
            TAILS
          </span>

          {/* Hero Visual Container */}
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
                <p className="text-xs font-mono text-cream-warm/70 uppercase tracking-wider">
                  4298 Main Street
                </p>
                <p className="text-sm font-bold text-cream-paper">
                  Fresh Cuts. Happy Tails.
                </p>
              </div>
            </div>
          </div>
        </div>
      ),
    },

    // SCENE 1: GROOMING EXPERIENCE
    {
      id: "services",
      bgColor: "#F4EEDF", // Warm Cream
      leftContent: (
        <div className="max-w-xl text-charcoal">
          <div className="text-xs font-mono text-teal-primary tracking-widest uppercase mb-4">
            01 / EXPERIENCE
          </div>

          <h2 className="text-4xl md:text-7xl font-black text-teal-deep tracking-tighter leading-none mb-6">
            GROOM WITH PERSONALITY.
          </h2>

          <p className="text-base md:text-lg text-charcoal/80 mb-8 leading-relaxed">
            We don’t do assembly-line grooming. Each pet receives tailored trims, gentle bath rituals, and optional creative color accents in a calm 1-on-1 atmosphere.
          </p>

          <div className="space-y-4">
            {[
              { num: "01", title: "Stylish Trims", desc: "Precision scissorwork tailored to your pet's personality." },
              { num: "02", title: "Creative Color", desc: "Safe, expressive color highlights for extra flare." },
              { num: "03", title: "Gentle Baths & Nails", desc: "Soothing bath rituals & stress-free paw care." },
            ].map((item) => (
              <div
                key={item.num}
                className="p-4 rounded-2xl bg-cream-paper border border-sage-soft flex items-start gap-4 shadow-sm"
              >
                <span className="text-lg font-black text-teal-primary font-mono">
                  {item.num}
                </span>
                <div>
                  <h3 className="font-bold text-teal-deep text-base">{item.title}</h3>
                  <p className="text-xs text-charcoal/70">{item.desc}</p>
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
          </div>
        </div>
      ),
    },
  ];

  return (
    <main className="w-full min-h-screen bg-charcoal text-cream-paper">
      {/* Motion Stage */}
      <SplitSceneStage scenes={scenes} onActiveSceneChange={setActiveScene} />

      {/* Scroll indicator for testing */}
      <div className="fixed bottom-6 right-6 z-50 px-4 py-2 rounded-full bg-charcoal/80 backdrop-blur-md border border-cream-warm/20 text-xs font-mono text-cream-warm">
        SCENE: {activeScene + 1} / {scenes.length} ({scenes[activeScene].id.toUpperCase()})
      </div>
    </main>
  );
}
