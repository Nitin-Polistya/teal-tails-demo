# QA CHECKLIST — TEAL TAILS DEMO

## 1. Target Resolutions & Devices
- **Desktop**: 1366 × 768, 1440 × 900, 1920 × 1080
- **Tablet**: 768 × 1024
- **Mobile**: 390 × 844, 412 × 915, 430 × 932

---

## 2. Mandatory Verification Checklist
- [ ] **No Background Gaps**: Background layer stays 100% viewport wide/high; no black background gaps appear during content splits.
- [ ] **Reverse Scroll Stability**: Continuous upward scrolling smoothly reverses every transition with zero jumps.
- [ ] **Zero Console Errors / Hydration Warnings**: Dev server runs completely clean without hydration mismatches or key warnings.
- [ ] **TypeScript Strictness**: `npx tsc --noEmit` passes with 0 errors.
- [ ] **Build Validation**: `npm run build` succeeds cleanly.
- [ ] **Mobile Navigation**: Menu opens, closes, links navigate, body scroll unblocks cleanly upon closing.
- [ ] **Reduced Motion Support**: Site functions cleanly with `prefers-reduced-motion: reduce`.
- [ ] **Fact Accuracy**: Pinson address (4298 Main Street), phone ((205) 687-5899), social handles verified; zero fake prices/reviews.
