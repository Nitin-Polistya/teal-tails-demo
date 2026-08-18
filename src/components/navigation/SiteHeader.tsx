"use client";

import React, { useState } from "react";

interface SiteHeaderProps {
  activeBgColor?: string;
  onNavigateToScene?: (index: number) => void;
}

export default function SiteHeader({
  activeBgColor = "#064C4B",
  onNavigateToScene,
}: SiteHeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Is active background light (e.g. Warm Cream #F4EEDF or Soft Sage #DFE9E4)?
  const isLightBg =
    activeBgColor.toUpperCase() === "#F4EEDF" ||
    activeBgColor.toUpperCase() === "#DFE9E4" ||
    activeBgColor.toUpperCase() === "#FBF7ED";

  const textColor = isLightBg ? "text-charcoal" : "text-cream-paper";
  const borderColor = isLightBg
    ? "border-charcoal/15"
    : "border-cream-warm/15";

  const navItems = [
    { label: "Experience", sceneIdx: 1 },
    { label: "Transformations", sceneIdx: 2 },
    { label: "1-on-1 Care", sceneIdx: 3 },
    { label: "Pinson Studio", sceneIdx: 4 },
  ];

  const handleNavClick = (sceneIdx: number) => {
    setMobileMenuOpen(false);
    if (onNavigateToScene) {
      onNavigateToScene(sceneIdx);
    } else {
      window.scrollTo({
        top: sceneIdx * window.innerHeight,
        behavior: "smooth",
      });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-500 py-5 px-6 md:px-12 flex items-center justify-between border-b ${borderColor} backdrop-blur-xs`}
      >
        {/* Brand identity mark */}
        <button
          onClick={() => handleNavClick(0)}
          className="group text-left focus:outline-hidden"
          aria-label="Teal Tails Styling Home"
        >
          <span className={`text-xl md:text-2xl font-black tracking-tighter uppercase ${textColor} transition-colors duration-300`}>
            TEAL TAILS
          </span>
          <span className="block text-[10px] font-mono tracking-widest text-teal-primary uppercase font-bold">
            Styling LLC · Pinson AL
          </span>
        </button>

        {/* Desktop Links */}
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <button
              key={item.label}
              onClick={() => handleNavClick(item.sceneIdx)}
              className={`text-xs font-bold tracking-wider uppercase ${textColor} hover:text-teal-primary transition-colors duration-200 focus:outline-hidden cursor-pointer`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* CTA & Mobile Toggle */}
        <div className="flex items-center gap-4">
          <button
            onClick={() => handleNavClick(5)}
            className="hidden sm:inline-flex px-5 py-2.5 rounded-full bg-teal-primary text-cream-paper font-bold text-xs tracking-wider uppercase hover:bg-teal-deep transition-all duration-200 shadow-md cursor-pointer"
          >
            Book a Groom
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`md:hidden p-2 rounded-lg ${textColor} focus:outline-hidden`}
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
        <div className="fixed inset-0 z-40 bg-charcoal/95 backdrop-blur-xl flex flex-col justify-center px-8 py-12 md:hidden">
          <div className="flex flex-col gap-6 text-center">
            {navItems.map((item) => (
              <button
                key={item.label}
                onClick={() => handleNavClick(item.sceneIdx)}
                className="text-2xl font-black text-cream-paper hover:text-teal-primary tracking-tight uppercase"
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={() => handleNavClick(5)}
              className="mt-6 py-4 rounded-full bg-teal-primary text-cream-paper font-bold text-sm tracking-wider uppercase shadow-lg"
            >
              Book a Groom
            </button>

            <div className="mt-8 pt-8 border-t border-cream-paper/10 text-xs font-mono text-cream-warm/60">
              <p>4298 Main Street, Pinson, AL 35126</p>
              <p className="mt-1">(205) 687-5899</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
