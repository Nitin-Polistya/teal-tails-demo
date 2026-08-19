# VISUAL POLISH V1 AUDIT & REFINEMENT PLAN

## 1. Audit Overview & Objectives
Transition the Teal Tails Styling LLC demo website from a working prototype to a portfolio-grade, cinematic editorial experience while keeping `src/components/motion/SplitSceneStage.tsx` completely READ-ONLY.

---

## 2. Honest Inventory of Visual Placeholders

> [!IMPORTANT]
> The following visual assets in `public/assets/teal-tails/` remain **TEMPORARY ART-DIRECTION PLACEHOLDERS**:
> - `hero-dog.svg` — Stylized vector dog illustration placeholder.
> - `grooming-trim.svg` — Iconographic grooming shears graphic placeholder.
> - `transformation-before-after.svg` — Paired floof-to-fresh diagram placeholder.
> - `care-portrait.svg` — Paw/heart care symbol placeholder.
> - `local-pinson.svg` — Location map marker emblem placeholder.
>
> These placeholders demonstrate art-direction layout and spatial composition, but are NOT final production-quality photography. They will be replaced with real high-resolution Teal Tails customer photography upon final client asset delivery.

---

## 3. Defect Resolutions Log

### A. Issue 1 — Broken Image in Transformations Scene
- **Root Cause**: `public/assets/teal-tails/transformation-before-after.svg` contained a reference to a non-existent `#leftClip` path ID and raw unescaped XML ampersands (`&`), causing browser XML parse failures.
- **Fix**: Escaped XML entities (`&amp;`) and removed invalid clip-path references. Verified asset loads with HTTP 200 and zero browser parse errors.

### B. Issue 2 — Care → Pinson Content Collision
- **Root Cause**: Both scenes shared identical vertical flex centering, headline font size, line wrapping, and body paragraph pixel coordinates on consecutive light backgrounds.
- **Fix**: Refined sub-element typography, headline wrapping (`max-w-sm` top-aligned 3-line wrap in Care vs `max-w-xl` bottom-aligned 2-line wrap in Pinson Story), asymmetric padding, and distinct image aspect ratios.

### C. Issue 5 — Booking Contact Panel
- **Status**: The right contact panel in the Booking scene functions reliably and cleanly. Recorded as a future visual consideration for production polish.

---

## 4. Strict Safety Constraints
- **Motion Engine (`SplitSceneStage.tsx`)**: 100% READ-ONLY.
- **Brand Palette**: Deep Teal (`#064C4B`), Primary Teal (`#0D7F7B`), Warm Cream (`#F4EEDF`), Paper Cream (`#FBF7ED`), Charcoal (`#171918`), Soft Sage (`#DFE9E4`).
- **Dependencies**: Zero new packages or animation libraries.
- **Facts**: Strict adherence to verified business details (Pinson AL, 4298 Main St, (205) 687-5899, Facebook/Instagram).
