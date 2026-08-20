"use client";

import React from "react";

export default function SiteFooter() {
  return (
    <footer className="w-full bg-charcoal text-cream-warm/70 py-8 px-6 md:px-12 border-t border-cream-warm/10 relative z-30">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-mono">
        <div>
          <span className="font-bold text-cream-paper">TEAL TAILS STYLING LLC</span> — 4298 Main Street, Pinson, AL 35126 · (205) 687-5899
        </div>

        <div className="flex items-center gap-6">
          <a
            href="https://www.facebook.com/tealtailsstylingLLC"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-cream-paper transition-colors underline"
          >
            Facebook
          </a>
          <span>·</span>
          <a
            href="https://www.instagram.com/tealtails_styling/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-cream-paper transition-colors underline"
          >
            Instagram: @tealtails_styling
          </a>
        </div>
      </div>
    </footer>
  );
}
