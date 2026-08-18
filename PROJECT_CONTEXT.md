# PROJECT CONTEXT — TEAL TAILS STYLING LLC DEMO

## 1. Project Purpose
Portfolio-grade, personalized, cinematic demo web application for **Teal Tails Styling LLC**, a real local pet-grooming business in Pinson, Alabama.

---

## 2. Business Information
- **Business Name**: Teal Tails Styling LLC
- **Business Type**: Pet Grooming / Styling Studio
- **Address**: 4298 Main Street, Pinson, AL 35126
- **Phone**: (205) 687-5899
- **Facebook**: `facebook.com/tealtailsstylingLLC`
- **Instagram**: `@tealtails_styling`
- **Public Messaging**: Gentle personalized grooming, stylish trims, creative color, themed photo sessions, calm 1-on-1 environment, trust-building.
- **Booking Flow**: MoeGo Pet Intake integration / appointment link.
- **Strict Fact Policy**: No invented prices, reviews, awards, fake customer counts, or fabricated hours.

---

## 3. Approved Visual & Interaction Architecture
- **Design Mood**: Editorial + Playful + Cinematic + Polished + Local.
- **Layer A (Background Environment)**: Full viewport, continuous background transition across scenes. Never splits or moves to corners.
- **Layer B (Foreground Split Content)**: Independent transparent left and right content halves. 
  - On Scroll Down: Outgoing left content exits to upper-left (-25vw, -45vh), right content exits to upper-right (+25vw, -45vh). Incoming left content enters from bottom-left, right content enters from bottom-right.
  - On Scroll Up: Reverse scroll is 100% mathematically scrubbed via scroll progress.
- **Mobile Adaptation**: Reduced translation travel and subtle rotation for touch compatibility.
- **Accessibility**: Standard `prefers-reduced-motion` fallbacks.

---

## 4. Technology Stack
- **Framework**: Next.js (App Router, TypeScript)
- **Styling**: Tailwind CSS + CSS Design Tokens
- **Animation**: GSAP + ScrollTrigger (for pin & scroll choreography)
- **Constraint**: Zero 3D viewers, no Three.js/R3F/Spline, no Lenis/Locomotive scroll hijacking.

---

## 5. Implementation Status
- **Current Phase**: Phase 1 — Project Scaffolding & Documentation
- **Completed Checkpoints**:
  - Directory safely verified & created at `D:\Development\Projects\teal-tails-demo`
  - Git repository initialized on `main` branch
  - Documentation files established (`PROJECT_CONTEXT.md`, `docs/creative-direction.md`, `docs/motion-system.md`, `docs/qa-checklist.md`)
- **Next Task**: Scaffold Next.js app with Tailwind & TypeScript, create design tokens, validate build, and commit Phase 1.
