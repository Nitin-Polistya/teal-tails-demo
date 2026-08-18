"use client";

import React from "react";

export function getBookingScene() {
  return {
    id: "booking",
    bgColor: "#064C4B", // Deep Teal
    leftContent: (
      <div className="max-w-xl text-cream-paper">
        <div className="text-xs font-mono text-teal-primary tracking-widest uppercase mb-4 font-bold">
          05 / APPOINTMENTS
        </div>

        <h2 className="text-5xl sm:text-7xl lg:text-8xl font-black text-cream-paper tracking-tighter leading-none mb-6">
          READY FOR A FRESH LOOK?
        </h2>

        <p className="text-base sm:text-lg text-cream-warm/80 mb-8 leading-relaxed">
          Give your pet the gentle 1-on-1 grooming attention they deserve. Book your appointment intake online or call our Pinson studio directly.
        </p>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
          <a
            href="https://facebook.com/tealtailsstylingLLC"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-4 rounded-full bg-cream-warm text-teal-deep font-bold hover:bg-cream-paper transition-all duration-200 text-xs tracking-wider uppercase shadow-xl text-center hover:scale-105"
          >
            Start Appointment Intake
          </a>
          <a
            href="tel:2056875899"
            className="px-8 py-4 rounded-full border border-cream-warm/30 text-cream-paper font-bold hover:bg-cream-warm/10 transition-colors text-xs tracking-wider uppercase text-center"
          >
            Call (205) 687-5899
          </a>
        </div>
      </div>
    ),
    rightContent: (
      <div className="relative w-full h-full flex flex-col items-center justify-center">
        <div className="w-full max-w-md p-8 rounded-3xl bg-teal-deep/80 backdrop-blur-xl border border-cream-warm/20 shadow-2xl text-cream-paper space-y-6">
          <div>
            <h3 className="text-2xl font-black text-cream-paper tracking-tight uppercase mb-1">
              TEAL TAILS STYLING LLC
            </h3>
            <p className="text-xs font-mono text-teal-primary">
              Gentle Grooming & Pet Styling
            </p>
          </div>

          <div className="space-y-4 text-xs sm:text-sm text-cream-warm/90">
            <div className="flex items-start gap-3">
              <span className="text-teal-primary font-bold">📍</span>
              <div>
                <p className="font-bold text-cream-paper">Studio Address</p>
                <p>4298 Main Street, Pinson, AL 35126</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span className="text-teal-primary font-bold">📞</span>
              <div>
                <p className="font-bold text-cream-paper">Direct Phone</p>
                <p>(205) 687-5899</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span className="text-teal-primary font-bold">🌐</span>
              <div>
                <p className="font-bold text-cream-paper">Social Media</p>
                <p>Facebook: facebook.com/tealtailsstylingLLC</p>
                <p>Instagram: @tealtails_styling</p>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-cream-warm/15 text-[11px] font-mono text-cream-warm/60">
            Intake workflow supported via MoeGo Pet Intake.
          </div>
        </div>
      </div>
    ),
  };
}
