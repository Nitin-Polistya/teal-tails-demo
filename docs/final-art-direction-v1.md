# FINAL ART DIRECTION & PREMIUM ASSET PLAN (V1)

## 1. Audit Overview & Confirmed Strengths
- **Technical Architecture**: Pinned full-viewport background layer (Layer A) + transparent split content (Layer B), 1:1 reverse scrubbing, deep-scroll restoration, and FOUC pre-initialization fix are fully verified and stable.
- **Brand System**: Deep Teal (`#064C4B`), Primary Teal (`#0D7F7B`), Warm Cream (`#F4EEDF`), Paper Cream (`#FBF7ED`), Charcoal (`#171918`), and Soft Sage (`#DFE9E4`) are approved.

---

## 2. Weaknesses Addressed in This Pass
- **Template Repetition**: Services, Care, and Pinson Studio previously used identical "headline left + paragraph left + icon right" layouts.
- **Visual Asset Quality**: Replace iconographic vector shapes with distinct, high-resolution editorial pet photography across all scenes.
- **Copy Accuracy**: Remove unverified specific claims (e.g. "hand-scissored breed cuts", "puppy trims", "ears/tail tinting", "stress-free drying", "noise-reduced studio", "anxiety treatments"). Retain strictly verified facts (4298 Main Street, Pinson, AL 35126; (205) 687-5899; Facebook/Instagram links; MoeGo intake workflow; gentle personalized grooming, stylish trims, creative color, one-on-one attention).
- **Transition Ghosting**: Reduce secondary outgoing content persistence (body text, lists, metadata) so that transition midpoints display only one clear primary headline without competing text blocks.
- **Booking Card**: Transition the Booking scene right side from a boxed card to an asymmetric, floating editorial contact layout.

---

## 3. Scene-by-Scene Art Direction Plan

### Hero (Scene 1)
- **Left**: `PINSON, ALABAMA · GENTLE PET STYLING`, `TEAL` title (`text-[130px]`), supporting copy, `BOOK A GROOM` CTA, `(205) 687-5899` phone.
- **Right**: Integrated frameless editorial pet portrait (`hero-dog.jpg` / PNG) overlapping giant stroke typography `TAILS` (`text-[260px]`). Layering: ambient glow -> `TAILS` outline -> editorial pet portrait -> floating location tag.

### Grooming Experience (Scene 2)
- **Left**: `01 / GROOMING EXPERIENCE`, `GROOM WITH PERSONALITY.`, service items (`01 STYLISH TRIMS`, `02 CREATIVE COLOR`, `03 GENTLE GROOMING`) styled as an editorial fashion spread with oversized numbers and thin rules.
- **Right**: High-impact editorial grooming process / coat detail photograph (`grooming-trim.jpg`) spanning visual space without a card frame.

### Transformations (Scene 3)
- **Left**: Charcoal dark environment, `02 / TRANSFORMATIONS`, `FROM FLOOF → FRESH.`, neutral editorial before/after text columns (`PRE-GROOM: Natural coat before styling` vs `AFTER STYLING: Fresh shape, polished finish`).
- **Right**: Paired editorial pet transformation visual (`transformation-before-after.jpg`).

### One-on-One Care (Scene 4)
- **Left**: Soft Sage environment, `03 / ONE-ON-ONE CARE`, `GOOD GROOMING SHOULD FEEL GOOD TOO.`, calm spacious copy, clean typographic checklist (`✓ Individualized 1-on-1 attention`, `✓ Gentle rest breaks when needed`, `✓ Trust-building approach`).
- **Right**: Relaxed, emotional dog portrait (`care-portrait.jpg`) with generous negative space.

### Pinson Studio Story (Scene 5)
- **Left**: Paper Cream environment, `04 / PINSON STUDIO STORY`, `A NEW GROOMING SPOT FOR PINSON’S PETS.`, giant low-opacity `4298` background typography, `4298 Main Street, Pinson, AL 35126` address typography, social links.
- **Right**: Subtle location linework / street-grid geometry (`local-pinson.svg`).

### Booking Finale (Scene 6)
- **Left**: Deep Teal environment, `05 / APPOINTMENTS & INTAKE`, `READY FOR A FRESH LOOK?`, `Start Appointment Intake` CTA, `(205) 687-5899` phone.
- **Right**: Asymmetric, borderless editorial contact layout with thin rules and vertical division line.

---

## 4. Transition Readability Hierarchy
To prevent outgoing text blocks from colliding with incoming text blocks:
- **Headline**: Persists longest during transition.
- **Main Visual**: Medium persistence.
- **Body Copy / Lists / Metadata**: Fades out earliest (`opacity: 0` early in section transition) so outgoing text blocks disappear before incoming text blocks arrive.

---

## 5. Strict Constraints
- `src/components/motion/SplitSceneStage.tsx`: **READ-ONLY**.
- **No new animation libraries or dependencies**.
- **`main` branch and `visual-polish-v1` branch**: **UNTOUCHED**.
