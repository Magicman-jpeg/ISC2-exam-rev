---
name: bryl-duolingo-design
description: Apply the combined bryl-minimal visual system and Duolingo interaction model to a static site. Use for "restyle", "bryl minimal", "Duolingo style", "design system", "dark mode tokens", "polish the UI".
---

# bryl-duolingo design

Rules: `steering/design-system.md`. Upstream visual skill: `reference/bryl-minimal-SKILL.md` (read it, do not duplicate it). Mid-run changes: `reference/REDESIGN-ADDENDUM.md`.

## Procedure

1. Read `reference/bryl-minimal-SKILL.md` and follow its restyle order for tokens, type, spacing, borders, shadows and motion.
2. Define light, dark and system tokens first. Self-host Geist, Geist Mono, Geist Pixel and Source Serif 4.
3. Restyle surfaces: hairline borders, radii 16/12/8/6, soft negative-spread shadows, fade-up stagger.
4. Add Duolingo interaction: path home, bite-sized lessons, bottom feedback sheet, pressed-lip buttons, streak, XP, hearts, celebration.
5. Resolve conflicts by inverting, not colouring: chunky button becomes ink button with pressed lip. Only answer feedback uses green or red, with icon, text label and AA contrast.
6. Apply restraint caps: number only meaningful things, mono uppercase for metadata only, pills only when meaningful, halftone once per page and never on study surfaces, no gradient backgrounds, no periods in titles.
7. Use native `<dialog>`, `<details>` and popover. No new libraries. Lazy-load, defer scripts.
8. Honour `prefers-reduced-motion`, `prefers-reduced-transparency`, `prefers-color-scheme` and an Effects-off toggle.
9. Run the contrast check and the full `tools/check.sh`. Confirm localStorage keys are unchanged.
10. Out of scope: three.js, WebGL, shaders, liquid glass, Vite, downloaded audio.
