# VISUAL POLISH V1 AUDIT & REFINEMENT PLAN

## 1. Audit Overview & Objectives
Transition the Teal Tails Styling LLC demo website from a working prototype to a portfolio-grade, cinematic editorial experience while keeping `src/components/motion/SplitSceneStage.tsx` completely READ-ONLY.

---

## 2. Identified Visual Deficiencies & Solutions

### A. Hero & Header (Phase A)
- **Deficiency**: Right-side hero visual currently uses a dashed rectangular container with an illustrative vector dog silhouette, feeling like an embedded app card rather than a integrated editorial portrait.
- **Solution**:
  - Remove dashed rectangular panel framing.
  - Create a large integrated pet cutout / photography composition with organic depth.
  - Layer giant ghost `TAILS` typography behind and around the pet image with depth hierarchy (background lighting -> `TAILS` typography -> pet photograph -> metadata labels).
  - Elevate hero background with subtle radial teal lighting and vignette without neon or SaaS gradients.
  - Refine header with lighter visual weight and scene-aware transparency.

### B. Grooming Experience & Transformations (Phase B)
- **Deficiency**: Services section has a standard card-like stacked container list. Transformations section uses basic vector icons instead of a high-impact editorial before/after spread.
- **Solution**:
  - Convert services into an editorial spread featuring oversized numbering (`01`, `02`, `03`) with thin rules and rich typography instead of boxed card containers.
  - Upgrade Transformations to a dramatic side-by-side editorial composition ("FROM FLOOF → FRESH").

### C. One-on-One Care & Pinson Local Story (Phase C)
- **Deficiency**: Care section feels crowded with badge pills. Local Story uses an oversized location-pin card. Headlines occasionally show visual overlap during transitions.
- **Solution**:
  - Simplify Care section with generous whitespace, a high-quality organic pet portrait, and clean typographic checklist.
  - Editorialized Pinson Studio section with bold address typography and subtle map linework instead of an icon card.
  - Eliminate headline visual echoes by controlling child opacity/layers.

### D. Booking Finale & Global Polish (Phase D)
- **Deficiency**: Booking section right-side contact card is somewhat plain.
- **Solution**:
  - Asymmetric closing assembly with bold typography, refined whitespace, clear appointment intake CTAs, and removal of debug UI indicators.

---

## 3. Strict Safety Constraints
- **Motion Engine (`SplitSceneStage.tsx`)**: 100% READ-ONLY.
- **Brand Palette**: Deep Teal (`#064C4B`), Primary Teal (`#0D7F7B`), Warm Cream (`#F4EEDF`), Paper Cream (`#FBF7ED`), Charcoal (`#171918`), Soft Sage (`#DFE9E4`).
- **Dependencies**: Zero new packages or animation libraries.
- **Facts**: Strict adherence to verified business details (Pinson AL, 4298 Main St, (205) 687-5899, Facebook/Instagram).
