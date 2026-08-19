"use client";

import React, { useState } from "react";

interface SiteHeaderProps {
  activeIndex?: number;
  activeBgColor?: string;
  onNavigateToScene?: (index: number) => void;
}

export default function SiteHeader({
  activeIndex = 0,
  activeBgColor = "#064C4B",
  onNavigateToScene,
}: SiteHeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Is active background light (e.g. Warm Cream #F4EEDF or Soft Sage #DFE9E4 or Paper Cream #FBF7ED)?
  const isLightBg =
    activeBgColor.toUpperCase() === "#F4EEDF" ||
    activeBgColor.toUpperCase() === "#DFE9E4" ||
    activeBgColor.toUpperCase() === "#FBF7ED";

  const textColor = isLightBg ? "text-charcoal" : "text-cream-paper";
  const borderColor = isLightBg
    ? "border-charcoal/15"
    : "border-cream-warm/15";

  const navItems = [
    { num: "01", label: "Experience", sceneIdx: 1 },
    { num: "02", label: "Transformations", sceneIdx: 2 },
    { num: "03", label: "1-on-1 Care", sceneIdx: 3 },
    { num: "04", label: "Pinson Studio", sceneIdx: 4 },
    { num: "05", label: "Booking", sceneIdx: 5 },
  ];

  const handleNavClick = (sceneIdx: number) => {
    setMobileMenuOpen(false);
    onNavigateToScene?.(sceneIdx);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-500 py-4 px-6 md:px-12 flex items-center justify-between border-b ${borderColor} backdrop-blur-md`}
      >
        {/* Brand Identity Logo — Navigates to Hero (Scene 0) */}
        <button
          onClick={() => handleNavClick(0)}
          className="group text-left focus:outline-hidden cursor-pointer flex items-center gap-3"
          aria-label="Teal Tails Styling Home"
        >
          {activeIndex === 0 && (
            <span className="w-2 h-2 rounded-full bg-teal-primary animate-pulse" />
          )}
          <div>
            <span
              className={`text-lg md:text-xl font-black tracking-tighter uppercase ${textColor} transition-colors duration-300 group-hover:text-teal-primary`}
            >
              TEAL TAILS
            </span>
            <span className="block text-[9px] font-mono tracking-widest text-teal-primary uppercase font-bold">
              Styling LLC · Pinson AL
            </span>
          </div>
        </button>

        {/* Editorial Desktop Navigation — Includes All 5 Core Scenes */}
        <nav className="hidden lg:flex items-center gap-7">
          {navItems.map((item) => {
            const isActive = activeIndex === item.sceneIdx;
            return (
              <button
                key={item.label}
                onClick={() => handleNavClick(item.sceneIdx)}
                className={`group text-xs font-bold tracking-wider uppercase transition-all duration-200 focus:outline-hidden cursor-pointer flex items-center gap-1.5 py-1 ${
                  isActive
                    ? "text-teal-primary font-black"
                    : `${textColor} opacity-80 hover:opacity-100 hover:text-teal-primary`
                }`}
              >
                <span
                  className={`text-[10px] font-mono font-bold transition-opacity ${
                    isActive
                      ? "text-teal-primary opacity-100"
                      : "text-teal-primary/60 opacity-60 group-hover:opacity-100"
                  }`}
                >
                  {item.num}
                </span>
                <span>{item.label}</span>
                {isActive && (
                  <span className="w-1.5 h-1.5 rounded-full bg-teal-primary ml-0.5" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Primary Conversion CTA & Mobile Toggle */}
        <div className="flex items-center gap-4">
          <button
            onClick={() => handleNavClick(5)}
            className={`hidden sm:inline-flex px-5 py-2.5 rounded-full font-bold text-xs tracking-wider uppercase transition-all duration-300 shadow-md cursor-pointer ${
              activeIndex === 5
                ? "bg-cream-warm text-teal-deep hover:bg-cream-paper scale-105"
                : "bg-teal-primary text-cream-paper hover:bg-teal-deep"
            }`}
          >
            Book a Groom
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`lg:hidden p-2 rounded-lg ${textColor} focus:outline-hidden cursor-pointer`}
            aria-label="Toggle navigation menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {mobileMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </header>

      {/* Mobile Drawer Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-charcoal/95 backdrop-blur-xl flex flex-col justify-center px-8 py-12 lg:hidden">
          <div className="flex flex-col gap-5 text-center">
            <button
              onClick={() => handleNavClick(0)}
              className={`text-xl font-black tracking-tight uppercase ${
                activeIndex === 0 ? "text-teal-primary" : "text-cream-paper"
              }`}
            >
              00 Home
            </button>
            {navItems.map((item) => (
              <button
                key={item.label}
                onClick={() => handleNavClick(item.sceneIdx)}
                className={`text-xl font-black tracking-tight uppercase ${
                  activeIndex === item.sceneIdx
                    ? "text-teal-primary"
                    : "text-cream-paper/90"
                }`}
              >
                {item.num} {item.label}
              </button>
            ))}
            <button
              onClick={() => handleNavClick(5)}
              className="mt-4 py-4 rounded-full bg-teal-primary text-cream-paper font-bold text-sm tracking-wider uppercase shadow-lg hover:bg-teal-deep"
            >
              Book a Groom
            </button>

            <div className="mt-6 pt-6 border-t border-cream-paper/10 text-xs font-mono text-cream-warm/60">
              <p>4298 Main Street, Pinson, AL 35126</p>
              <p className="mt-1">(205) 687-5899</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
