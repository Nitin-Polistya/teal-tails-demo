"use client";

import React from "react";

export function getBookingScene() {
  const moegoUrl =
    "https://booking.moego.pet/go/form?formId=26185c32e77e415ab87660531ae01fd4";

  return {
    id: "booking",
    bgColor: "#064C4B", // Deep Teal
    leftContent: (
      <div className="max-w-xl text-cream-paper flex flex-col justify-center">
        {/* Eyebrow Label */}
        <div className="text-xs font-mono text-teal-primary tracking-widest uppercase mb-4 font-bold">
          05 / APPOINTMENTS & INTAKE
        </div>

        {/* Section Headline */}
        <h2 className="text-5xl sm:text-7xl lg:text-8xl font-black text-cream-paper tracking-tighter leading-none mb-6">
          READY FOR A FRESH LOOK?
        </h2>

        <p className="text-base sm:text-lg text-cream-warm/80 mb-8 leading-relaxed max-w-md">
          Give your pet the gentle 1-on-1 grooming attention they deserve. Book your appointment intake online or call our Pinson studio directly.
        </p>

        {/* Action Pair */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
          <a
            href={moegoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-4 rounded-full bg-cream-warm text-teal-deep font-bold hover:bg-cream-paper transition-all duration-300 text-xs tracking-wider uppercase shadow-xl text-center hover:scale-105"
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
        {/* Asymmetric Borderless Editorial Contact Layout */}
        <div className="w-full max-w-md p-6 text-cream-paper space-y-6 border-l border-cream-warm/20 pl-8">
          <div>
            <span className="text-[10px] font-mono text-teal-primary tracking-widest uppercase font-bold block mb-1">
              STUDIO CONTACT
            </span>
            <h3 className="text-3xl font-black text-cream-paper tracking-tight uppercase">
              TEAL TAILS STYLING LLC
            </h3>
          </div>

          <div className="space-y-4 text-xs sm:text-sm text-cream-warm/90 border-t border-cream-warm/15 pt-4">
            <div>
              <p className="font-bold text-cream-paper uppercase text-xs tracking-wider text-teal-primary">
                STUDIO ADDRESS
              </p>
              <p className="text-sm text-cream-warm/90 mt-0.5">4298 Main Street, Pinson, AL 35126</p>
            </div>

            <div>
              <p className="font-bold text-cream-paper uppercase text-xs tracking-wider text-teal-primary">
                DIRECT PHONE
              </p>
              <p className="text-sm text-cream-warm/90 mt-0.5">(205) 687-5899</p>
            </div>

            <div>
              <p className="font-bold text-cream-paper uppercase text-xs tracking-wider text-teal-primary">
                SOCIAL MEDIA
              </p>
              <p className="text-xs text-cream-warm/80 mt-0.5">
                Facebook:{" "}
                <a
                  href="https://www.facebook.com/tealtailsstylingLLC"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-cream-paper"
                >
                  facebook.com/tealtailsstylingLLC
                </a>
              </p>
              <p className="text-xs text-cream-warm/80">
                Instagram:{" "}
                <a
                  href="https://www.instagram.com/tealtails_styling/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-cream-paper"
                >
                  @tealtails_styling
                </a>
              </p>
            </div>
          </div>

          <div className="pt-4 border-t border-cream-warm/15 text-[11px] font-mono text-cream-warm/60 flex items-center justify-between">
            <a
              href={moegoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-cream-paper transition-colors"
            >
              Intake via MoeGo Pet Intake
            </a>
            <span className="text-teal-primary font-bold">Est. 2026</span>
          </div>
        </div>
      </div>
    ),
  };
}
