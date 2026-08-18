# MOTION SYSTEM SPECIFICATION — SPLIT CONTENT SCROLL

## 1. Architectural Principles
1. **Layer A — Viewport Background Environment**:
   - Fills 100% of the viewport fixed/pinned in the background layer.
   - Never splits into halves; never flies off-screen with cards.
   - Interpolates / crossfades smoothly between color environments as scroll progresses.

2. **Layer B — Transparent Split Content**:
   - Contains foreground text, images, tags, CTAs, divided into LEFT and RIGHT motion containers.
   - On Scroll DOWN:
     - Outgoing LEFT content transforms: `x: -25vw`, `y: -45vh`, `scale: 0.85`, `rotate: -2deg`, `opacity: 0`.
     - Outgoing RIGHT content transforms: `x: +25vw`, `y: -45vh`, `scale: 0.85`, `rotate: +2deg`, `opacity: 0`.
     - Incoming LEFT content enters from `x: -15vw`, `y: +45vh` to `(0, 0)`.
     - Incoming RIGHT content enters from `x: +15vw`, `y: +45vh` to `(0, 0)`.
   - On Scroll UP:
     - Scrubbed 1:1 in reverse by scroll trigger progress.

---

## 2. Scene Choreography Variations
- **Hero → Services**: Strong diagonal separation, distinct depth speeds between title and imagery.
- **Services → Transformations**: Reduced travel distance, central image visually expands.
- **Transformations → Care**: Central divider seam lingers briefly before transition; smoother emotional handoff.
- **Care → Booking**: Assembly transition where left and right halves lock together like closing doors.

---

## 3. Mobile & Accessibility Controls
- **Mobile Viewports (< 768px)**:
  - Travel distance reduced to ~10vw / 20vh.
  - Rotation reduced to 0deg to prevent unintended horizontal overflow (`overflow-x: hidden`).
- **`prefers-reduced-motion`**:
  - Replaces 3D spatial translations with subtle opacity fades (`fade in / fade out`).
